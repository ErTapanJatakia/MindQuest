# MindQuest Pre-RuStore Release QA Checklist

**Purpose:** Acceptance of the exact Android candidate before any store upload.  
**Status:** Planning baseline; items must be checked against an identified build and device.

## 1. Build and identity
- [ ] Exact-main Android validation completed for the intended commit.
- [ ] APK package is `com.mindquest.app`; versionCode/versionName match release metadata.
- [ ] minSdk 23 and targetSdk 35 verified from the packaged APK.
- [ ] APK digest recorded; artifact is not confused with an earlier candidate.
- [ ] Production signature verified only after separate signing approval.

## 2. Functional gameplay
- [ ] First launch, onboarding and language selection.
- [ ] Interface language, question-bank region and question language change independently.
- [ ] All five regions and five locales load correct content.
- [ ] Category, difficulty and round-length filters.
- [ ] 5/10/15-question rounds, scoring, feedback, explanations and replay.
- [ ] Question-cycle protection prevents duplicates within a round.
- [ ] Streaks, best scores and pool-scoped records behave correctly.
- [ ] Empty/invalid content fails closed without corrupting state.

## 3. Persistence and lifecycle
- [ ] Preferences survive force-stop and relaunch.
- [ ] Scores survive normal app restart.
- [ ] Interrupted round resumes or resets according to documented behavior.
- [ ] Storage unavailable/corrupt/quota scenarios recover safely.
- [ ] Rotation, background/foreground, process recreation and low-memory behavior.
- [ ] Back navigation and predictive back across supported Android versions.

## 4. Accessibility and presentation
- [ ] TalkBack labels, reading order, announcements and focus.
- [ ] Switch Access and keyboard navigation.
- [ ] Text scaling, large text, high contrast and all ten themes.
- [ ] Reduced motion, focus visibility and contrast.
- [ ] Portrait/landscape, compact phone and tablet layouts.
- [ ] Display cutout, edge-to-edge and IME/keyboard behavior.
- [ ] WCAG 2.2 AA evaluation by the owner; automated tests alone are insufficient.

## 5. Security and privacy
- [ ] No unexpected manifest permissions or exported components.
- [ ] WebView navigation stays within bundled entry document.
- [ ] No JS/native bridge; WebView debugging disabled.
- [ ] No remote scripts, fonts, APIs, telemetry, ads or gameplay network dependency.
- [ ] Offline gameplay verified with airplane mode and network capture.
- [ ] Local preferences and score records behave as disclosed.
- [ ] Scanner findings triaged with evidence; no unexplained critical/high issue.
- [ ] Dependency/licence register and third-party notices reviewed.

## 6. Distribution readiness
- [ ] Privacy Policy and Accessibility Statement match candidate behavior.
- [ ] Store description, age/content rating, screenshots, icon and language claims reviewed.
- [ ] APK, SBOM, source SHA, signer identity and checksum correlated.
- [ ] RuStore technical requirements checked against current submission portal.
- [ ] Owner separately approves production signing, upload and publication.

## Evidence record
For every test, record build SHA, APK digest, device model, Android version, WebView version, test date, result, tester, defect reference and retest result. A checklist without an identified candidate and recorded outcomes is not a pass.
