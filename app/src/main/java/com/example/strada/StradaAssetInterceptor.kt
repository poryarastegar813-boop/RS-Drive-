package com.example.strada

import android.content.res.AssetFileDescriptor
import android.content.res.AssetManager
import android.net.Uri
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import java.io.ByteArrayInputStream
import java.io.IOException
import java.io.InputStream
import java.util.Locale

class StradaAssetInterceptor(private val assets: AssetManager) {
  companion object {
    const val HOST = "appassets.androidplatform.net"
    const val BASE_URL = "https://$HOST/index.html"
    private const val ASSET_ROOT = "strada"

    internal fun sanitizePath(path: String): String? {
      val clean = path.substringBefore('?').substringBefore('#')
      val parts = clean.split('/').filter { it.isNotEmpty() && it != "." }
      if (parts.any { it == ".." }) return null
      return if (parts.isEmpty()) "index.html" else parts.joinToString("/")
    }

    internal fun mimeTypeFor(path: String): String {
      val ext = path.substringAfterLast('.', "").lowercase(Locale.ROOT)
      return when (ext) {
        "html", "htm" -> "text/html"
        "js", "mjs" -> "text/javascript"
        "css" -> "text/css"
        "json" -> "application/json"
        "webp" -> "image/webp"
        "png" -> "image/png"
        "jpg", "jpeg" -> "image/jpeg"
        "svg" -> "image/svg+xml"
        "mp3" -> "audio/mpeg"
        "wav" -> "audio/wav"
        "woff2" -> "font/woff2"
        "woff" -> "font/woff"
        "ttf" -> "font/ttf"
        "otf" -> "font/otf"
        "bin", "car" -> "application/octet-stream"
        else -> "application/octet-stream"
      }
    }

    internal fun parseByteRange(rangeHeader: String, total: Long): Pair<Long, Long>? {
      if (total <= 0L || !rangeHeader.startsWith("bytes=", ignoreCase = true)) return null
      val spec = rangeHeader.substringAfter("bytes=", "").substringBefore(",").trim()
      val dash = spec.indexOf('-')
      if (dash < 0) return null
      val startPart = spec.substring(0, dash).trim()
      val endPart = spec.substring(dash + 1).trim()
      val start: Long
      val end: Long
      if (startPart.isEmpty()) {
        val suffix = endPart.toLongOrNull() ?: return null
        if (suffix <= 0L) return null
        start = (total - suffix).coerceAtLeast(0L)
        end = total - 1L
      } else {
        start = startPart.toLongOrNull() ?: return null
        end = (endPart.toLongOrNull() ?: (total - 1L)).coerceAtMost(total - 1L)
      }
      if (start < 0L || start > end || start >= total) return null
      return start to end
    }
  }

  fun shouldIntercept(request: WebResourceRequest): WebResourceResponse? {
    val uri = request.url ?: return null
    if (!uri.scheme.equals("https", ignoreCase = true) ||
      !uri.host.equals(HOST, ignoreCase = true)
    ) {
      return null
    }
    return serveUri(uri, request.requestHeaders)
  }

  fun serveUri(uri: Uri, headers: Map<String, String> = emptyMap()): WebResourceResponse {
    val rawPath = uri.path.orEmpty().trimStart('/')
    if (rawPath == "favicon.ico") {
      return WebResourceResponse(
        "image/x-icon",
        null,
        204,
        "No Content",
        corsHeaders(),
        ByteArrayInputStream(ByteArray(0))
      )
    }

    val normalized = sanitizePath(if (rawPath.isEmpty()) "index.html" else rawPath)
      ?: return errorResponse(403, "Forbidden")

    val assetPath = "$ASSET_ROOT/$normalized"
    val mimeType = mimeTypeFor(normalized)
    val encoding = if (isTextMime(mimeType)) "utf-8" else null
    val rangeHeader = headers.entries.firstOrNull {
      it.key.equals("Range", ignoreCase = true)
    }?.value

    if (rangeHeader != null && rangeHeader.startsWith("bytes=", ignoreCase = true)) {
      serveRange(assetPath, mimeType, encoding, rangeHeader)?.let { return it }
    }

    return try {
      val stream = assets.open(assetPath)
      val cacheControl = if (normalized == "index.html") "no-cache" else "public, max-age=31536000, immutable"
      val responseHeaders = corsHeaders().apply {
        put("Accept-Ranges", "bytes")
        put("Cache-Control", cacheControl)
      }
      WebResourceResponse(mimeType, encoding, 200, "OK", responseHeaders, stream)
    } catch (_: IOException) {
      errorResponse(404, "Not Found")
    }
  }

  private fun serveRange(
    assetPath: String,
    mimeType: String,
    encoding: String?,
    rangeHeader: String,
  ): WebResourceResponse? {
    var afd: AssetFileDescriptor? = null
    return try {
      afd = assets.openFd(assetPath)
      val total = afd.length
      if (total <= 0) {
        afd.close()
        return null
      }
      val range = parseByteRange(rangeHeader, total)
        ?: return run { afd.close(); errorResponse(416, "Range Not Satisfiable") }
      val (start, end) = range

      val length = end - start + 1L
      val rawStream = afd.createInputStream()
      skipFully(rawStream, start)
      val bounded = BoundedInputStream(rawStream, length) {
        try {
          afd.close()
        } catch (_: IOException) {
        }
      }
      val headers = corsHeaders().apply {
        put("Accept-Ranges", "bytes")
        put("Content-Range", "bytes $start-$end/$total")
        put("Content-Length", length.toString())
        put("Cache-Control", "no-cache")
      }
      WebResourceResponse(mimeType, encoding, 206, "Partial Content", headers, bounded)
    } catch (_: Exception) {
      try {
        afd?.close()
      } catch (_: IOException) {
      }
      null
    }
  }

  private fun skipFully(stream: InputStream, bytesToSkip: Long) {
    var remaining = bytesToSkip
    val scratch = ByteArray(4096)
    while (remaining > 0) {
      val skipped = stream.skip(remaining)
      if (skipped > 0) {
        remaining -= skipped
      } else {
        val read = stream.read(scratch, 0, minOf(scratch.size.toLong(), remaining).toInt())
        if (read <= 0) break
        remaining -= read
      }
    }
  }

  internal fun sanitizePath(path: String): String? = Companion.sanitizePath(path)

  internal fun mimeTypeFor(path: String): String = Companion.mimeTypeFor(path)

  private fun isTextMime(mimeType: String): Boolean =
    mimeType.startsWith("text/") || mimeType == "application/json" || mimeType == "image/svg+xml"

  private fun corsHeaders(): MutableMap<String, String> =
    mutableMapOf("Access-Control-Allow-Origin" to "*")

  private fun errorResponse(code: Int, reason: String): WebResourceResponse =
    WebResourceResponse(
      "text/plain",
      "utf-8",
      code,
      reason,
      corsHeaders(),
      ByteArrayInputStream(reason.toByteArray(Charsets.UTF_8))
    )

  private class BoundedInputStream(
    private val delegate: InputStream,
    private var remaining: Long,
    private val onClose: () -> Unit,
  ) : InputStream() {
    override fun read(): Int {
      if (remaining <= 0) return -1
      val value = delegate.read()
      if (value >= 0) remaining--
      return value
    }

    override fun read(b: ByteArray, off: Int, len: Int): Int {
      if (remaining <= 0) return -1
      val maxRead = minOf(len.toLong(), remaining).toInt()
      val count = delegate.read(b, off, maxRead)
      if (count > 0) remaining -= count
      return count
    }

    override fun close() {
      try {
        delegate.close()
      } finally {
        onClose()
      }
    }
  }
}
