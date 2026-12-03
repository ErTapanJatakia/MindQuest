# MindQuest V1 binary SBOM and DEX triage — 2026-12-03

## Artifact identity

- Signed candidate workflow run: [46992361466](https://github.com/ErTapanJatakia/MindQuest/actions/runs/46992361466)
- APK SHA-256: `d01118095a98f0088969a8e634e526c346b893d1dfb54b47c66bf62c84df481b`
- Binary SBOM workflow run: [47004758127](https://github.com/ErTapanJatakia/MindQuest/actions/runs/47004758127)
- SBOM artifact: `mindquest-v1-apk-bound-sbom` (artifact ID `15671456011`)
- Generator: OWASP blint 4.0.1, checksum-verified standalone release
- SBOM format: CycloneDX 1.7
- SBOM SHA-256: `67b711a58493969ac46acbea64a0d1b8bd3f99e0edc3c065f4599c50e4e2f93b`
- DEX callgraph SHA-256: `494c4d2f53c102b4d70495428107bd55fe44bd878ca7040e2426fab8471c8b3d`

The workflow downloaded the original signed release artifact and verified its APK SHA-256 before scanning. The SBOM root application component carries the same SHA-256 and the original candidate workflow run ID. No APK rebuild or re-signing occurred.

## Binary inventory coverage

- CycloneDX root application: `pkg:android/com.mindquest.app@0.1.0`
- One binary-derived component was identified: `classes.dex`.
- DEX identity evidence confidence: 0.2, based on binary analysis.
- Deep DEX analysis produced a callgraph with 12,626 nodes and 32,377 edges.

This is useful post-build evidence, but it is not a complete third-party dependency inventory. Android binaries may have stripped library metadata and merged libraries into DEX. Keep this binary-derived SBOM alongside the source/Gradle dependency inventory; do not interpret the single DEX component as proof that the APK has no third-party code.

## Blint behavioural indicators

### `ANDROID_WEBVIEW_UNSAFE`

- Blint classification: medium.
- Reported call: `android.webkit.WebSettings.setJavaScriptEnabled`.
- Callgraph caller: `com.mindquest.app.MainActivity.onCreate`.

**Disposition: intentional application behaviour with documented compensating controls; retain as a security consideration.** JavaScript is required for the bundled offline game UI. Existing source review documents the relevant boundaries: remote navigation is blocked, file and content access are disabled, no JavaScript/native bridge is exposed, popups and multiple windows are disabled, mixed content is blocked, and WebView debugging is disabled. The CodeQL JavaScript-enabled WebView result remains visible and must not be silently treated as a closed GitHub alert.

### `ANDROID_REFLECTION`

- Blint classification: medium.
- Reported call: `java.lang.Class.forName`.
- Callgraph callers include Kotlin runtime classes such as `kotlin.internal.jdk7.JDK7PlatformImplementations$ReflectSdkVersion`, `kotlin.internal.jdk8.JDK8PlatformImplementations$ReflectSdkVersion`, and Kotlin JVM reflection/intrinsics helpers.

**Disposition: Kotlin runtime compatibility/reflection paths, not an app-specific dynamic class-loading feature identified in this review.** This is a static indicator, not proof of malicious behaviour. Preserve the result in the evidence record.

### HTTP service reference

Blint catalogued an `HttpURLConnection` service reference. The DEX callgraph exposes Kotlin standard-library URL helper methods (`kotlin.io.TextStreamsKt.readBytes(URL)` and `readText(URL, Charset)`) leading to `URL.openStream()`; no app-origin caller to those helpers was identified in the exported callgraph. The signed APK manifest has no declared permissions, including no `INTERNET` permission, and the separate browser offline-network regression passed.

**Disposition: library API capability/reference, not evidence of an active app network request.** Keep the service record visible; do not claim network behaviour is impossible solely from this static result.

## Overall disposition and remaining work

| Area | Result |
|---|---|
| Exact APK hash binding | Verified |
| CycloneDX structure | Valid CycloneDX 1.7 |
| Deep DEX callgraph | Generated |
| WebView JavaScript indicator | Expected behaviour; compensating controls documented; alert disposition remains separate |
| Kotlin reflection indicator | Attributed to Kotlin runtime paths |
| HTTP service reference | Kotlin standard-library capability; no app-origin caller identified |
| Third-party dependency completeness | Not established by binary SBOM alone |
| Malware reputation / sandbox analysis | Still required |

This report is limited to the exact APK SHA-256 above. It is not a malware-free verdict, independent certification, or RuStore acceptance statement.
