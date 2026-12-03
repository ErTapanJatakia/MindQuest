# MindQuest Security Assurance Case

**Review date:** 2026-11-29 | **Scope:** Application source, Android wrapper, GitHub workflows, dependencies and release process

## Top-level claim G0
MindQuest has a documented, risk-based security engineering process appropriate to its current pre-release state. This is not a claim that the application is vulnerability-free, independently certified or ready for distribution.

## Context and assumptions
MindQuest is proprietary and offline-first. Game content/assets are bundled locally. The Android wrapper hosts the bundled entry document in WebView. No backend, account, analytics SDK or mandatory gameplay network service is intended.

## Claim decomposition

| Claim | Argument / evidence | Limitation |
|---|---|---|
| G1 Runtime boundaries constrained | Manifest and WebView source audits; local asset model; no JS bridge | Exact APK/device verification pending |
| G2 Code changes receive automated checks | Web Validation and Security Assurance workflows | Applies only to exact SHA and configured tests |
| G3 Dependencies inventoried/scanned | Gradle inventory; OSV, Trivy and source SBOM | Source SBOM is not APK-bound |
| G4 Vulnerabilities can be reported | SECURITY.md private contact | Response SLA/private reporting feature need verification |
| G5 Releases are controlled | Manual-only Android validation; signing/release require separate approval | Exact-main build, signing and RuStore checks pending |
| G6 Privacy/accessibility risks addressed | Privacy Policy, Accessibility Statement and regression tests | Android platform/assistive technology checks pending |

## Verification plan
Run Web Validation on final candidate; review each scanner's findings; inspect dependency inventory/SBOM; build exact-main APK; inspect identity, permissions, exported components, assets and signing; perform emulator/physical tests including offline/accessibility; complete store disclosure review.

## Explicit limitations
Internal review only. No independent penetration test, third-party certification, production signature or RuStore acceptance is claimed. A successful scanner workflow does not establish zero findings.
