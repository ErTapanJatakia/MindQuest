# MindQuest — RuStore Submission Requirements

**Reviewed:** 2026-12-03  
**Source:** Current official RuStore developer documentation  
**Purpose:** Pre-submission readiness; not a submission authorization

## 1. App package requirements

RuStore accepts APK and AAB. For an initial APK upload, official guidance requires:
- file size no more than 5 GB;
- a digital certificate signature;
- a unique package name;
- a checked and configured build.

For later versions, package name and signing certificate must match the prior release and version number must increase. Keep one stable signing identity for all versions to avoid update failures.

### Frozen MindQuest V1 candidate — exact identity

- Package: `com.mindquest.app`
- Version code: `1`
- Version name: `0.1.0`
- minSdk: `30` (Android 11)
- targetSdk: `35`
- APK size: `2,490,151` bytes
- APK SHA-256: `edb1140b22141d2b92166faee81585578fd6880eb60f944b56226677f8d89d72`
- Signed candidate workflow: [run #47097984405](https://github.com/ErTapanJatakia/MindQuest/actions/runs/47097984405)
- Candidate source commit: `e70361267319b2237c1c87b1fe4b0f3e1732a7a1`
- Signature: verified; v3 signature scheme; one RSA 3072-bit signer.
- Signing certificate SHA-256: `09ef1ad5d768c0e9550dcbcc6c7e7435c9d1d947cebc2b1452ed83d285180e83`
- Manifest: no declared Android permissions; one exported MAIN/LAUNCHER activity (`.MainActivity`).

The candidate is frozen. Documentation updates do not rebuild or re-sign it. Before upload, independently compare the exact selected APK's digest, package, version and signing certificate with these values. Do not substitute a later debug build or rebuild the frozen candidate for documentation-only changes.

The signed workflow artifact is time-limited and was recorded with an expiry of 17 December 2026. Preserve the original artifact and evidence before expiry.

## 2. Android compatibility and app quality

RuStore's moderation guidance requires a stable, complete user experience and compatibility with current Android versions. MindQuest declares minSdk 30, so the candidate's declared minimum is Android 11. Do not claim tested support for an Android version without corresponding evidence.

MindQuest's bundled, offline-first puzzle/gameplay experience is the intended standalone functionality. Ordinary gameplay does not require a hosted website or remote gameplay service.

## 3. Store listing metadata

- App name: unique, maximum 30 characters.
- Game category and accurate in-game content markings.
- Correct age rating based on the actual question bank and experience.
- Up to five optional search tags.
- Short description: maximum 80 characters.
- Detailed description: maximum 4,000 characters; consider the collapsed 2,000-character view.
- At least one developer contact: email, website, VK community or MAX channel.
- Complete user-data/permission declarations accurately.

The listing should explain the five supported interface locales and five question-bank regions without implying unsupported features, certifications or online services. A Russian-language title/description and Russian-localized listing media are recommended for the RuStore audience; have the language quality reviewed before submission.

## 4. Store media

- Mobile icon: 512 × 512 px, PNG/JPG, maximum 3 MB, fully filled background with no transparent outer edges.
- Phone screenshots are required; at least three for each device type supplied.
- Phone screenshot: PNG/JPG, maximum 3 MB each.
- Tablet screenshot: PNG/JPG, maximum 5 MB each.
- Maximum mobile screenshot resolution: 2160 × 3840 px.
- Maximum TV screenshot resolution: 1920 × 1080 px if TV distribution is selected.
- Recommended screenshot aspect ratio: 16:9.
- Screenshots must show real, current functionality, avoid Android/system UI and unsupported claims, and match app orientation.
- Screenshot text should be Russian or English under the current moderation guidance.

A review of the current `main` repository tree found no PNG/JPG/WebP listing-media files. This does not rule out assets held outside the repository; the final listing media still needs to be assembled and checked against the specifications above.

## 5. Privacy, content and moderation

Declare the actual categories of data and sensitive permissions requested. MindQuest is designed without accounts, ads, analytics SDKs or gameplay network services. The inspected frozen candidate manifest declares no Android permissions; ensure the console disclosures match the exact uploaded binary and privacy policy.

Review the official content restrictions, game content markings and age-rating rules against all five regional question banks. Keep intellectual-property provenance for question text, images, icons and other assets. Do not rely on this short checklist as a complete statement of Russian legal requirements; review the current official moderation rules before submission.

## 6. Exact-candidate security evidence

The following reports are bound to the same frozen candidate SHA-256 listed in Section 1:

- MobSF v4.6.9: 100/100, LOW RISK, Grade A; 0 High, 0 Medium, 0 Info, 2 Secure. The report's exported-activity count is reconciled in [PR #158](https://github.com/ErTapanJatakia/MindQuest/pull/158): the APK manifest explicitly declares the intended exported MAIN/LAUNCHER activity. Do not repeat MobSF's zero-exported count as the actual manifest inventory.
- VirusTotal main Detection tab: all engines that returned a verdict showed Undetected. Two engines timed out and eight could not process the file type. This is not a malware-free certification.
- Hybrid Analysis: Threat Score 0/100, verdict Clean, antivirus detections 0/24; the report contains informational indicators, not confirmed malicious behaviour.
- Zenbox: verdict 1/100, Non Malicious; it explicitly could not instrument or execute the APK, so it provides no dynamic execution clearance.
- APKiD 3.2.0: resource-confusion heuristic assessed as likely benign based on the resource structure; `compiler: unknown` is scanner identification limitation; DEX YARA issue indicates incomplete DEX YARA coverage. These are transparently documented in [PR #157](https://github.com/ErTapanJatakia/MindQuest/pull/157).
- Independent DEX structural validation passed, including checksum and parser/disassembly checks. This is structural validation, not a malware verdict.
- APK-bound CycloneDX SBOM was generated and hash-bound to the candidate.

These are complementary static/reputation/sandbox signals with explicit limitations. They do not establish that the APK is malware-free, and no single scanner score should be represented as a certification.

## 7. Upload and processing

RuStore's documentation states that processed files remain available for 14 days if not submitted for moderation. Uploading and processing are separate stages. After processing, either save a draft or submit the completed version for moderation. Submission and final publication remain owner-controlled release decisions.

## 8. MindQuest release gates

- [ ] Final Russian/English store title, short description and detailed description reviewed.
- [ ] Category, age rating, content markings, search tags and developer contact finalised.
- [ ] Compliant 512 × 512 mobile icon and at least three compliant phone screenshots prepared; tablet screenshots if tablet media is supplied.
- [ ] Store privacy/data-safety declarations reconciled against the exact frozen candidate and privacy policy.
- [ ] Exact uploaded APK digest, package, version and signing certificate independently verified.
- [ ] Live GitHub WebView CodeQL alert disposition and complete Code Scanning/Dependabot inventory verified; connector access to the full alert inventory has not been established.
- [ ] Preserve signed candidate artifact and evidence before its recorded 17 December 2026 expiry.
- [ ] RuStore upload, processing, metadata validation, moderation and publication completed.

The exact-candidate MobSF manifest discrepancy is documented and reconciled. APKiD's DEX YARA limitation remains documented rather than treated as a clean scan. Exact-hash VirusTotal, Hybrid Analysis and Zenbox assessments have been performed, with their coverage and execution limitations stated above.

## Official sources

- RuStore app publication requirements: https://www.rustore.ru/help/en/developers/publishing-and-verifying-apps/app-publication
- RuStore app moderation/quality requirements: https://www.rustore.ru/help/developers/publishing-and-verifying-apps/requirement-apps
- RuStore APK/AAB signing: https://www.rustore.ru/help/en/developers/publishing-and-verifying-apps/apk-signature
- Uploading a new version: https://www.rustore.ru/help/en/developers/publishing-and-verifying-apps/new-version-app
