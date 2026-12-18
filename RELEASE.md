# RS Driver — Passo Sera (Android Edition)

- **App Name:** RS Driver
- **Package Name:** `com.rsdrive.app`
- **Version:** `1.0` (`versionCode: 1`)
- **Supported Android Versions:** Android 7.0+ (minSdk 24, targetSdk 36)
- **Languages:** Persian (فارسی) & English

## About the Game
**RS Driver** is a 3D alpine and coastal mountain-pass driving game featuring a 24 km route across six distinct regions (*Lago di Sera*, *Bosco Verde*, *San Luca*, *Val di Rocca*, *Passo delle Aquile*, and *Costa d'Oro*), three customizable Verona sports cars (*Corsa 6S*, *Falco R*, and *Strale 82*), dynamic weather and lighting, real-time audio synthesis, road racing, time trials with ghost/pace rivals, and Photo Mode.

## Offline Gameplay
All 3D models, road and terrain surfaces, textures, fonts, sound effects, music tracks, and shaders are bundled inside the APK and served locally via `StradaAssetInterceptor` (`https://appassets.androidplatform.net/`). No internet connection is required to play.

## Installation Instructions
1. Download the signed release APK (`RS-Driver-Android-v1.0-release.apk`).
2. On your Android device, open the downloaded `.apk` file.
3. If prompted, enable **Install unknown apps** for your browser or file manager.
4. Tap **Install** and launch **RS Driver**.

## Known Limitations
- **Private Drive Online Multiplayer:** Unavailable in this standalone offline Android edition. Solo Free Drive, Road Race (6-car AI race), Time Trial, Garage/Design, Route Map, and Photo Mode all work offline.
- **Photo Mode Exports:** Saved as PNG files into `Pictures/RS Driver` (Android 10+) or app-specific external Pictures storage (Android 7–9).
