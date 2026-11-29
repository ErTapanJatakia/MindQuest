# MindQuest — RuStore Submission Requirements

**Reviewed:** 2026-11-29  
**Source:** Current official RuStore developer documentation  
**Purpose:** Pre-submission readiness; not a submission authorization

## 1. App package requirements
RuStore accepts APK and AAB. For an initial APK upload, official guidance requires:
- file size no more than 5 GB;
- a digital certificate signature;
- a unique package name;
- a checked and configured build.

For later versions, package name and signing certificate must match the prior release and version number must increase. AAB signing material is uploaded separately. Keep one stable signing identity for all versions to avoid update failures.

MindQuest identity currently declared in source: `com.mindquest.app`, versionCode 1, versionName 0.1.0, minSdk 23, targetSdk 35. These values must be confirmed from the final merged APK, not just Gradle source.

## 2. Android compatibility and app quality
RuStore's current moderation guidance says apps must be tested on current Android versions, with Android 8.0 as the minimum supported version for that quality requirement. MindQuest declares minSdk 23 (Android 6.0). If that minimum remains, test the declared API 23–25 compatibility as well as API 26+; do not claim tested support for a version that has not been exercised.

The app must provide a stable, complete user experience, execute its declared functions and avoid layout defects. A WebView wrapper is acceptable only when it provides meaningful standalone functionality beyond a mobile website. MindQuest's bundled, offline-first puzzle/gameplay experience is the intended differentiator; verify that no hosted website or remote gameplay dependency is required.

## 3. Store listing metadata
- App name: unique, maximum 30 characters.
- Game category and accurate in-game content markings.
- Correct age rating based on the actual question bank and experience.
- Up to five optional search tags.
- Short description: maximum 80 characters.
- Detailed description: maximum 4,000 characters; consider the collapsed 2,000-character view.
- At least one developer contact: email, website, VK community or MAX channel.
- Complete user-data/permission declarations accurately.

## 4. Store media
- Mobile icon: 512 × 512 px, PNG/JPG, maximum 3 MB, fully filled background with no transparent outer edges.
- Phone screenshots are required; at least three for each device type supplied.
- Phone screenshot: PNG/JPG, maximum 3 MB each.
- Tablet screenshot: PNG/JPG, maximum 5 MB each.
- Maximum mobile screenshot resolution: 2160 × 3840 px.
- Maximum TV screenshot resolution: 1920 × 1080 px if TV distribution is selected.
- Screenshots must show real, current functionality, avoid Android/system UI and unsupported claims, and match app orientation.
- Screenshot text should be Russian or English under the current moderation guidance.

## 5. Privacy, content and moderation
Declare the actual categories of data and sensitive permissions requested. MindQuest is designed without accounts, ads, analytics SDKs or gameplay network services and currently declares no manifest permissions; verify the exact APK and ensure the console disclosures match the final build and privacy policy.

Review the official content restrictions, game content markings and age-rating rules against all five regional question banks. Keep intellectual-property provenance for question text, images, icons and other assets. Do not rely on this short checklist as a complete statement of Russian legal requirements; review the current official moderation rules before submission.

## 6. Upload and processing
RuStore's documentation states that processed files remain available for 14 days if not submitted for moderation. Uploading and processing are separate stages. Do not upload a candidate until the owner has approved signing and submission.

## 7. MindQuest release blockers
- Exact-main Android APK has not yet been built/verified.
- Production signing identity has not been approved or recorded.
- API 26+ physical-device acceptance is pending; API 23–25 coverage is also required if minSdk 23 is retained.
- Final icon/screenshots and store metadata need review.
- Final package, signer, checksum, SBOM and QA evidence must be correlated.
- RuStore upload and submission require separate explicit owner approval.

## Official sources
- RuStore app publication requirements: https://www.rustore.ru/help/en/developers/publishing-and-verifying-apps/app-publication
- RuStore app moderation/quality requirements: https://www.rustore.ru/help/developers/publishing-and-verifying-apps/requirement-apps
- RuStore APK/AAB signing: https://www.rustore.ru/help/en/developers/publishing-and-verifying-apps/app-publication/apk-signature
- Uploading a new version: https://www.rustore.ru/help/en/developers/publishing-and-verifying-apps/app-publication/new-version-app
