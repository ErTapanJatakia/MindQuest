# MindQuest Application Test Strategy

## Test layers
1. **Content integrity:** schema, stable IDs, region coverage, locale parity, answer identity, difficulty/category distribution and fail-closed loading.
2. **Browser functional:** first launch, settings, gameplay, filters, rounds, scoring, explanations, replay, question cycle and state transitions.
3. **Persistence:** locale/theme preferences, score scope, interrupted context, fresh context, quota/corrupt storage and recovery.
4. **Accessibility:** keyboard/focus, accessible names, ARIA references, live announcements, contrast, large text, high contrast and reduced motion.
5. **Offline/security:** cross-origin request rejection, CSP, unsafe runtime patterns, WebView navigation allowlist, lifecycle and manifest defaults.
6. **Android runtime:** package installation, lifecycle, back handling, orientation, insets, IME, storage and platform compatibility.
7. **Release integrity:** exact APK identity, permissions, exported components, signing, SHA-256, SBOM, scanner disposition and store disclosures.

## Cloud-executable coverage
Use the repository's Web Validation and Security Assurance workflows. Run them against the final source candidate and record exact commit SHA, jobs, artifacts and findings. The Gradle dependency inventory supplements, but does not replace, APK validation.

## Device-only coverage
assistive technology, assistive input, Android system UI, gesture navigation, target environment WebView behavior, battery/low-memory conditions and RuStore installation/upgrade behavior require a target Android environment or suitable emulator. No result may be marked passed until executed and recorded.

## Exit criteria
All applicable tests pass; unresolved findings have approved dispositions; exact-main APK and package identity are verified; manual platform/accessibility acceptance is recorded; release SBOM and signer are correlated; and the owner separately approves signing and RuStore submission.
