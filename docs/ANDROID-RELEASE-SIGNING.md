# MindQuest Android Release Signing

## Architecture and identity
MindQuest uses a minimal Kotlin Activity and WebView hosting canonical bundled content from `app/`. Application ID: `com.mindquest.app`.

| Property | Current value |
|---|---|
| Min SDK | 23 |
| Target / compile SDK | 35 / 35 |
| Version code / name | 1 / 0.1.0 |
| Java / Kotlin target | 17 |
| Gradle Wrapper | 8.14.8 |
| Android Gradle Plugin | 8.11.1 |
| Kotlin plugin | 2.2.21 |

## Current signing state
No production signing or RuStore upload is authorized by this document. The previously inspected candidate was a debug APK from an earlier candidate branch SHA, not current main. It is not a production release artifact and must not be submitted to RuStore.

## Key custody
Never commit signing material. Keep production keys in an owner-controlled, access-restricted environment. Separate upload credentials from app signing credentials where supported. Maintain recovery and rotation procedures without placing private keys in artifacts.

## Release boundary
Production signing, publishing, RuStore submission and release require separate explicit approval. Verify exact package identity, certificate, digest, SBOM correlation, manifest, permissions, offline behavior and store disclosures before distribution.
