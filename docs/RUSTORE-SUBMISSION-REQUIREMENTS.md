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

For later versions, package name and signing certificate must match the prior release and version number must increase. AAB signing material is uploaded separately. Keep one stable signing identity for all versions to avoid update failures.

### Frozen MindQuest V1 candidate

The exact signed candidate already produced and inspected is:
- Package: `com.mindquest.app`
- Version code: `1`
- Version name: `0.1.0`
- minSdk: `30` (Android 11)
- targetSdk: `35`
- APK size: 2,490,151 bytes
- APK SHA-256: `d01118095a98f0088969a8e634e526c346b893d1dfb54b47c66bf62c84df481b`
- Candidate workflow: [signed release candidate run 46992361466](https://github.com/ErTapanJatakia/MindQuest/actions/runs/46992361466)
- Candidate source commit: `83e2b390cd51fd5d3d684a650da966c6c04bfbd7`
- Signature verification: successful; v3 signature scheme; RSA 3072-bit signer.
- Manifest inventory: no declared Android permissions; one exported MAIN/LAUNCHER Activity (`.MainActivity`).

The candidate is frozen. Documentation updates do not rebuild or re-sign it. The recorded APK digest, package identity and signing identity must be checked again against the exact file uploaded to RuStore.

## 2. Android compatibility and app quality

RuStore's moderation guidance requires a stable, complete user experience and compatibility with current Android versions. MindQuest declares minSdk 30, so the candidate's declared minimum is Android 11. Do not claim tested support for an Android version without corresponding evidence.

A WebView wrapper is acceptable only when it provides meaningful standalone functionality beyond a mobile website. MindQuest's bundled, offline-first puzzle/gameplay experience is the intended differentiator; verify that no hosted website or remote gameplay dependency is required.

## 3. Store listing metadata

- App name: unique, maximum 30 characters.
- Game category and accurate in-game content markings.
- Correct age rating based on the actual question bank and experience.
- Up to five optional search tags.
- Short description: maximum 80 characters.
- Detailed description: maximum 4,000 characters; consider the collapsed 2,000-character view.
- At least one developer contact: email, website, VK community or MAX channel.
- Complete user-data/permission declarations accurately.

The listing should explain the five supported interface locales and question-bank regions without implying unsupported features, certifications or online services. A Russian-language title/description and Russian-localized listing media are recommended for the RuStore audience; have the language quality reviewed before submission.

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

Declare the actual categories of data and sensitive permissions requested. MindQuest is designed without accounts, ads, analytics SDKs or gameplay network services and the inspected candidate manifest declares no Android permissions; ensure the console disclosures match the exact uploaded binary and privacy policy.

Review the official content restrictions, game content markings and age-rating rules against all five regional question banks. Keep intellectual-property provenance for question text, images, icons and other assets. Do not rely on this short checklist as a complete statement of Russian legal requirements; review the current official moderation rules before submission.

## 6. Upload and processing

RuStore's documentation states that processed files remain available for 14 days if not submitted for moderation. Uploading and processing are separate stages. After processing, either save a draft or submit the completed version for moderation. Submission and final publication remain owner-controlled release decisions.

## 7. MindQuest release blockers

- Final Russian/English store title, short description and detailed description need owner review.
- Category, age rating, content markings, search tags and developer contact need finalisation.
- A compliant 512 × 512 mobile icon and at least three compliant phone screenshots need to be prepared; tablet screenshots are needed if tablet media is supplied.
- Confirm all store privacy/data-safety declarations against the exact frozen candidate.
- Verify the exact uploaded APK digest, package, version and signing certificate.
- Live GitHub WebView CodeQL alert disposition and full Code Scanning/Dependabot inventory remain unverified.
- External exact-hash malware reputation and sandbox assessment remain outstanding; absence of indexed results is not a clean verdict.
- MobSF's exported-component summary discrepancy remains unexplained, although the manifest inventory is reconciled from source/release evidence.
- APKiD DEX YARA coverage remains a documented scanner limitation.
- RuStore upload, processing, moderation and publication remain outstanding.

## Official sources

- RuStore app publication requirements: https://www.rustore.ru/help/en/developers/publishing-and-verifying-apps/app-publication
- RuStore app moderation/quality requirements: https://www.rustore.ru/help/developers/publishing-and-verifying-apps/requirement-apps
- RuStore APK/AAB signing: https://www.rustore.ru/help/en/developers/publishing-and-verifying-apps/app-publication/apk-signature
- Uploading a new version: https://www.rustore.ru/help/en/developers/publishing-and-verifying-apps/app-publication/new-version-app
