# MindQuest Android Device Acceptance Guide

## Purpose
Manual acceptance of the exact Android candidate before RuStore submission. A previous debug APK is not a substitute for the current candidate.

## Candidate identity
Record source commit, workflow run, APK filename, package ID, versionCode/versionName, APK SHA-256, device model, Android version and WebView version before testing.

## Platform coverage
RuStore's current app-quality guidance specifies testing on Android 8.0 (API 26) or newer. MindQuest currently declares minSdk 23; if that minimum is retained, include API 23–25 compatibility coverage in addition to API 26+ store acceptance, or obtain owner approval to raise the minimum supported API.

## Installation and launch
Install only the identified candidate. Verify launcher icon/name, splash/launch screen, first-run behavior, orientation, back navigation and clean uninstall/reinstall.

## Functional acceptance
Exercise each supported interface locale, question-bank region and question language independently. Test categories, difficulty, 5/10/15 rounds, scoring, explanations, replay, question-cycle protection, streaks and local best-score persistence.

## Accessibility acceptance
Use TalkBack and Switch Access. Verify focus order, accessible names, live announcements, large text, contrast, reduced motion, themes, landscape and tablet behavior. Record actual device and service versions.

## Lifecycle and offline acceptance
Test force-stop/relaunch, background/resume, rotation, process recreation, low-memory recovery, keyboard/IME, Android back gestures, airplane mode and storage failure/recovery.

## Security checks
Confirm no unexpected permission prompt, external browser escape, remote network request or native bridge exposure. Verify exact APK manifest and signature separately.

## Release boundary
A successful device test does not authorize production signing or RuStore submission. Obtain separate owner approval for each distribution action.
