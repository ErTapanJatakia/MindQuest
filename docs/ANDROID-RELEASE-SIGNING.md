# MindQuest Android Release Signing

## Architecture and identity
MindQuest uses a minimal Kotlin Activity and WebView hosting canonical bundled content from `app/`. Application ID: `com.mindquest.app`.

| Property | Current value |
|---|---|
| Min SDK | 23 |
| Target / compile SDK | 35 / 35 |
| Version code / name | 1 / 0.1.0 |
| Java / Kotlin target | 17 |
| Gradle Wrapper | 9.6.0 |
| Android Gradle Plugin | 9.5.0 |
| Kotlin Gradle Plugin | 2.4.21 |

These values were checked against `android/gradle/wrapper/gradle-wrapper.properties`, `android/build.gradle.kts`, and `android/app/build.gradle.kts` on the current mainline after dependency remediation commit `307afb05f7a2a67bd2c683c9ff0971640cb970d4`.

## Current signing state
No production signing or RuStore upload is authorized by this document. The existing `android-release-validation.yml` workflow builds and inspects a **debug APK only**. It does not produce a production-signed artifact and must not be treated as RuStore-ready.

MindQuest-specific production signing credentials have not been verified as configured. Credentials belonging to another application or repository must not be reused.

## Key custody
Never commit signing material or expose it in workflow logs, artifacts, pull requests, or chat. Keep production keys in an owner-controlled, access-restricted environment. Where GitHub Actions is used, store the keystore and passwords only as repository secrets or appropriately scoped environment secrets. Prefer a protected release environment with required reviewers if available.

Suggested secret names for a future signed-release workflow:
- `ANDROID_KEYSTORE_BASE64`: base64-encoded MindQuest upload/signing keystore
- `ANDROID_KEYSTORE_PASSWORD`: keystore password
- `ANDROID_KEY_ALIAS`: key alias
- `ANDROID_KEY_PASSWORD`: key password

Do not create or populate these secrets until the owner has generated and securely backed up the MindQuest-specific keystore. Never paste secret values into an issue, PR, workflow input, or conversation.

## Release boundary
Production signing, publishing, RuStore submission and release require separate explicit approval. Before distribution, verify the exact package identity, version, signing certificate and APK digest; inspect the merged manifest and permissions; reconcile an APK-bound SBOM; complete manual MobSF assessment; and pass platform validation. A successful debug validation is not a substitute for these release gates.
