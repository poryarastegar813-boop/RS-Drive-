package com.example.ui.theme

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.runtime.Composable

private val StradaDarkColorScheme =
  darkColorScheme(
    primary = StradaAmber,
    onPrimary = StradaObsidian,
    secondary = StradaGold,
    onSecondary = StradaObsidian,
    background = StradaObsidian,
    onBackground = StradaIvory,
    surface = StradaSlate,
    onSurface = StradaIvory,
  )

@Composable
fun StradaTheme(content: @Composable () -> Unit) {
  MaterialTheme(
    colorScheme = StradaDarkColorScheme,
    typography = Typography,
    content = content,
  )
}
