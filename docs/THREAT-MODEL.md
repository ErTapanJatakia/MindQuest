# MindQuest Application and Repository Threat Model

**Assessment date:** 2026-11-29 | **Scope:** Android WebView application, bundled web content, local persistence, repository and release pipeline

## Security objectives
Protect players from malicious content execution, unintended network communication, unauthorized native access, data loss, tampered distribution artifacts, compromised repository and release credentials, and unauthorized reuse of proprietary materials.

## Assets
Application source, question bank, translations, graphics, branding; local preferences and scores; Android package identity and signing key; GitHub source history, Actions workflows, secrets and artifacts; proprietary intellectual property and contributor rights records.

## Actors and trust boundaries
Player/device owner and Android OS; bundled HTML/CSS/JS and question-bank data; Android WebView and Kotlin Activity; GitHub repository, runners and third-party scanners; dependency registries; RuStore distribution; maintainer and authorized contributors.

## Threat scenarios and safeguards

| Threat | Safeguard | Residual verification |
|---|---|---|
| Remote script/content injection | Bundled local content, restrictive CSP, offline regression | Inspect exact APK assets and runtime network behavior |
| WebView navigation escape | Allowlist bundled entry document | Android runtime test API 23+ |
| Web-to-native escalation | No JS/native bridge | Inspect exact APK and runtime |
| Permission exposure | Manifest declares no runtime permissions | Verify merged manifest/package permissions |
| Cleartext transport | usesCleartextTraffic=false | Verify final manifest/network behavior |
| Local score/preference corruption | Storage resilience tests | platform persistence/recovery |
| Malicious dependency | Pinned toolchain, inventory, OSV/Trivy | Review actual findings and lockfile graph |
| Workflow supply-chain compromise | Pinned action SHAs and least-privilege permissions | Recheck workflows/actions |
| Signing-key theft | No signing material in repository | Verify actual secret/access configuration |
| Tampered APK | Planned digest/signature verification | Production signing and RuStore artifact verification |
| Accessibility regression | Browser accessibility suite | assistive technology/assistive input in the target environment |

## Secure design requirements
Preserve offline-first operation, least privilege, input validation, restrictive WebView navigation, minimal permissions, safe local persistence, dependency review and release provenance.

## Verification limitations
Static source audits do not prove native runtime behavior. Browser tests do not prove Android framework behavior. Scanner workflow success does not mean zero findings. Exact-main APK, dynamic APK testing, platform acceptance and production signing remain separate gates.


## WebView JavaScript risk disposition (2026-11-30)

The bundled offline game requires JavaScript. The native wrapper permits only the packaged `file:///android_asset/index.html` entry point, blocks external navigation, disables file/content-provider access and JavaScript windows, exposes no JavaScript/native bridge, disables WebView debugging, and blocks mixed content. The narrow CodeQL source suppression and its revalidation conditions are recorded in [Security Scanner Finding Dispositions](SECURITY-SCANNER-FINDING-DISPOSITIONS-2026-11-30.md). This disposition is invalid if remote or untrusted content, a JS bridge, or broader WebView access is introduced. Final APK/runtime validation remains mandatory.
