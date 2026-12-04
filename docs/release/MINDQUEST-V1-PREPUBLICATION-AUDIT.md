# MindQuest V1 — Pre-publication Readiness Audit

**Audit date:** 4 December 2026  
**Baseline:** `main` at `27717147298f08a6957c173abf95c479299b621b`  
**Frozen candidate:** `com.mindquest.app` versionCode 1 / versionName 0.1.0  
**Candidate APK SHA-256:** `edb1140b22141d2b92166faee81585578fd6880eb60f944b56226677f8d89d72`

This record tracks six publication workstreams. It is an engineering evidence record, not a store submission or owner declaration. No application source, signed APK, signing material, dependencies or build configuration are changed by this document.

## 1. English listing finalisation

**Status: editorially prepared; owner sign-off remains required.**

The existing English description accurately describes the inspected V1 feature set: five regions, five locales, four categories, three difficulty levels, 5/10/15-question rounds, ten themes, local best scores and offline play. It does not claim accounts, cloud sync, online gameplay, ads or purchases.

Proposed English short description:

> A free offline trivia challenge across five regions and five languages.

The current long description remains a suitable owner-review draft. Before console entry, validate the exact final character count and formatting in the live RuStore form. Keep claims limited to the frozen V1 candidate.

## 2. Russian editorial review

**Status: prepared draft; independent native-speaker review outstanding.**

The Russian title, short description and long description are present in `docs/RUSTORE-LISTING-DRAFT.md`. No evidence of a native-speaker review is recorded. The copy must not be described as professionally reviewed until such review occurs. Review terminology, naturalness, punctuation, store-market suitability and consistency with the shipped interface.

## 3. Age rating and in-game content declarations

**Status: content inventory initiated; final classification deliberately not assigned.**

RuStore's current developer guidance lists age ratings 0+, 6+, 12+, 16+ and 18+, and requires game content labels where applicable. Its label categories include Violence, Fear, Sex, Bad language, Drinking and smoking, Drugs and In-game purchases. See:
- [RuStore age ratings](https://www.rustore.ru/help/en/developers/publishing-and-verifying-apps/app-publication/new-version-app/age-restrictions)
- [RuStore game content labels](https://www.rustore.ru/help/en/developers/publishing-and-verifying-apps/app-publication/new-version-app/content-warnings)
- [RuStore publication requirements](https://www.rustore.ru/help/en/developers/publishing-and-verifying-apps/requirement-apps)

A lexical screen was run across the five source question-bank files (`questions.js` and the four staged regional-bank bundles), covering the 250-question bank and its localized content. It recorded 86 matches for historical-conflict vocabulary (including war, battle, revolution and military-history references). The six matches for sex/dating vocabulary were contextual false positives for classification purposes: references to voting rights based on sex and the phrase “dating to” in an archaeological explanation. Two matches for fear-related vocabulary were references to disease in a medical-history question. The screen found no matches for the searched alcohol, tobacco, drug, gambling or profanity terms. This is a lexical triage, not a full content moderation review; it cannot rule out contextual or translation-specific issues. Historical-conflict descriptions still need semantic review against RuStore's Violence label definition. A complete semantic review of all question prompts, answer choices and explanations in every supported language is required before the developer assigns the age rating and content labels. The current policy's broad-audience wording is not a substitute for that review.

The console classification must be based on the strictest applicable content in the complete product, not merely the app's educational purpose or difficulty.

## 4. Privacy and data-safety reconciliation

**Status: source-level reconciliation substantially completed; console declaration remains owner-controlled.**

Evidence reviewed:
- `PRIVACY-POLICY.md` and the in-app privacy statement describe local preferences and best-score records, with no account, advertising identifier, analytics SDK, telemetry service, cloud profile or gameplay backend.
- `android/app/src/main/AndroidManifest.xml` declares no Android permissions.
- `android/app/src/main/java/com/mindquest/app/MainActivity.kt` loads the bundled `file:///android_asset/index.html`, disables file/content access and remote WebView navigation, disables WebView debugging, and exposes no JavaScript/native bridge.
- The frozen candidate's prior binary inspection found no app-level network API use in the examined application code and a restrictive Content Security Policy with `connect-src 'none'`.

The privacy policy's local-storage description is consistent with the inspected implementation. Store data-safety answers must still be completed in the RuStore console against the exact uploaded APK and must distinguish application behaviour from independent store-platform processing. Do not claim that the distribution platform itself collects no data.

## 5. Accessibility documentation reconciliation

**Status: blocked on evidence reconciliation; no claims or logo placements changed.**

The owner has stated that the accessibility audit is complete and that the in-app Accessibility Statement contains the supporting details. The current repository documents do not yet reflect that statement consistently:
- `app/index.html` still describes the conformance assessment and remaining evaluation as pending.
- `ACCESSIBILITY.md` describes WCAG 2.2 AA as a target and says a target is not verified conformance.
- `docs/ACCESSIBILITY-REVIEW.md` records owner-led evaluation as pending.

The existing WCAG mark and its current placements are intentional and must remain unchanged. The listing must not describe the mark as W3C certification, endorsement or independent third-party certification. Do not edit the conformance declaration or claim an audit scope/result until the recorded audit evidence and the exact evaluated scope can be reconciled. This documentation-only issue is not a reason to rebuild the frozen APK.

## 6. GitHub security-alert inventory

**Status: partial evidence reviewed; complete alert inventory not available through the connected GitHub actions.**

Known evidence includes:
- Exact-candidate MobSF, VirusTotal, Hybrid Analysis, Zenbox and APKiD reports, each with documented limitations.
- Independent DEX structural validation and an APK-bound CycloneDX SBOM.
- Mainline Web Validation #568 completed successfully with 38 substantive steps.
- Existing recorded CodeQL WebView JavaScript finding is a deliberate requirement of the bundled offline game UI; remote navigation is blocked, file/content access is disabled and no JS/native bridge is exposed.
- Prior repository notes identify pinned-dependency and manifest findings with remediation evidence; their current alert-closure states require live verification.

The connected GitHub action set does not expose dedicated Code Scanning, Dependabot or Secret Scanning alert-list operations. An attempted direct Dependabot-alert endpoint was rejected as unsupported by the connector. Do not interpret that limitation as zero open alerts. Complete inventory and current dispositions remain unverified and require a supported GitHub Security tab/API view.

## 7. Binary preservation and scope control

The frozen signed V1 candidate remains unchanged:
- APK SHA-256: `edb1140b22141d2b92166faee81585578fd6880eb60f944b56226677f8d89d72`
- Package: `com.mindquest.app`
- Version: `0.1.0` / versionCode `1`
- Signing certificate SHA-256: `09ef1ad5d768c0e9550dcbcc6c7e7435c9d1d947cebc2b1452ed83d285180e83`

This audit record changes documentation only. Any actual application defect discovered later must be assessed separately against the frozen-candidate policy.

## 8. Release decision register

| Workstream | Current disposition | Remaining action |
|---|---|---|
| English listing | Prepared draft | Owner review and final console character/field validation |
| Russian listing | Draft exists | Native-speaker editorial review |
| Age rating/content labels | Not assigned | Semantic review of all question content and owner declaration |
| Privacy/data safety | Source-level evidence aligned | Complete console questionnaire against exact APK |
| Accessibility | Documentation conflict identified | Reconcile audit evidence and statement without altering mark or overstating certification |
| GitHub security alerts | Partial evidence | Obtain complete live alert inventory through supported GitHub security interface |

**Publication status: NOT READY.** No age rating, content label, independent language review, complete alert inventory or final owner declaration is fabricated by this record.
