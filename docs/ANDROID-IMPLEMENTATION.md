# MindQuest Android Implementation

## Architecture
MindQuest packages a local HTML/CSS/JavaScript game in a minimal Kotlin Android wrapper. The canonical app source is in `app/`; Android assets are sourced from that tree. WebView is a local rendering shell, not a hosted-site dependency.

## Application identity
- Application ID / namespace: `com.mindquest.app`
- minSdk 23; targetSdk 35; compileSdk 35
- versionCode 1; versionName 0.1.0
- Java 17 / Kotlin JVM_17
- Gradle Wrapper 8.14.8; AGP 8.11.1; Kotlin plugin 2.2.21

## Security and privacy boundaries
- Only bundled `file:///android_asset/index.html` is intended as the top-level document.
- No JavaScript/native bridge is exposed.
- WebView debugging is disabled.
- Content access and cleartext traffic are disabled.
- Backup is disabled; manifest currently declares no runtime permissions.
- Only launcher Activity is intended to be exported.
- Lifecycle cleanup stops, pauses, detaches and destroys WebView.
- API-specific platform APIs are isolated to avoid loading unsupported classes on older Android releases.

## Validation boundary
Static audits check source/configuration only. They do not compile Kotlin, assemble APKs, invoke Android framework callbacks, verify runtime navigation or replace emulator/physical-device testing. Exact-main Android validation and device acceptance remain release gates.
