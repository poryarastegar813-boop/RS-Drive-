package com.example

import com.example.strada.StradaAssetInterceptor
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Test

class StradaAssetInterceptorTest {
  @Test
  fun `sanitizePath normalizes root and blocks traversal`() {
    assertEquals("index.html", StradaAssetInterceptor.sanitizePath(""))
    assertEquals("models/pass.bin", StradaAssetInterceptor.sanitizePath("./models/pass.bin?v=1"))
    assertNull(StradaAssetInterceptor.sanitizePath("../AndroidManifest.xml"))
    assertNull(StradaAssetInterceptor.sanitizePath("models/../../secret"))
  }

  @Test
  fun `mimeTypeFor resolves webgl module, media, and binary types`() {
    assertEquals("text/html", StradaAssetInterceptor.mimeTypeFor("index.html"))
    assertEquals("text/javascript", StradaAssetInterceptor.mimeTypeFor("assets/index-123.js"))
    assertEquals("text/css", StradaAssetInterceptor.mimeTypeFor("assets/index-123.css"))
    assertEquals("image/webp", StradaAssetInterceptor.mimeTypeFor("plates/2.webp"))
    assertEquals("audio/mpeg", StradaAssetInterceptor.mimeTypeFor("sound/track.mp3"))
    assertEquals("font/woff2", StradaAssetInterceptor.mimeTypeFor("fonts/vazirmatn-arabic.woff2"))
    assertEquals("font/ttf", StradaAssetInterceptor.mimeTypeFor("fonts/vazirmatn.ttf"))
    assertEquals("application/octet-stream", StradaAssetInterceptor.mimeTypeFor("models/0.car"))
    assertEquals("application/octet-stream", StradaAssetInterceptor.mimeTypeFor("models/pass.bin"))
  }

  @Test
  fun `parseByteRange handles open-ended, bounded, suffix, and invalid ranges`() {
    assertEquals(0L to 999L, StradaAssetInterceptor.parseByteRange("bytes=0-", 1000L))
    assertEquals(100L to 199L, StradaAssetInterceptor.parseByteRange("bytes=100-199", 1000L))
    assertEquals(900L to 999L, StradaAssetInterceptor.parseByteRange("bytes=-100", 1000L))
    assertNull(StradaAssetInterceptor.parseByteRange("bytes=1200-1300", 1000L))
    assertNull(StradaAssetInterceptor.parseByteRange("bytes=500-100", 1000L))
  }
}
