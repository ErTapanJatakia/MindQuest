# Internal Security Review — 2026-11-29

**Review type:** Internal source/workflow/evidence review  
**Scope:** MindQuest repository, Android source configuration, dependencies and release evidence  
**Limit:** Not an independent penetration test or certification

## Positive evidence
- Offline-first architecture and bundled content.
- Android manifest source declares no runtime permissions, disables backup and cleartext traffic, and exposes only the launcher Activity.
- WebView source audit constrains navigation to bundled entry document; debugging disabled; no JavaScript/native bridge.
- CSP hardening removed `style-src 'unsafe-inline'`.
- Web Validation and Security Assurance workflows are active.
- Current-main Gradle dependency inventory run 46166390238 resolved 316 components, generated 556 SHA-256 candidates and reported zero failed configurations.
- Security Assurance run 46172457948 completed successfully on main commit ba79f7e across eight jobs.

## Findings and limitations
1. **Exact-main Android build not evidenced.** Existing candidate APK is from an earlier SHA, not ba79f7e. Exact-main build and package validation remain pending.
2. **Android runtime/device QA pending.** Emulator and physical-device behavior, TalkBack, switch access, lifecycle, IME, insets, offline behavior and storage recovery need candidate-build testing.
3. **Scanner findings require review.** Job success is not zero findings. Inspect SARIF and annotations before disposition; prior known DevSkim/MobSFscan/Semgrep results include contextual notes and launcher-activity heuristics.
4. **APK-bound SBOM pending.** Current source SBOM and Gradle inventory are not bound to an exact release APK.
5. **Repository enforcement settings unverified.** Rulesets endpoint returned []; branch protection read failed with 403; MFA and Security-tab settings were not exposed.
6. **DCO not enabled.** Repository metadata reports web_commit_signoff_required=false. Policy documentation is not enforcement.
7. **Proprietary licence eligibility.** MindQuest is not formally eligible for FLOSS-specific OpenSSF Best Practices Badge claims and fails applicable open-source licence criteria in the Baseline.

## Overall conclusion
MindQuest has useful source-level and automated assurance, but it is **not yet RuStore release-ready**. The remaining work is exact-main Android validation, manual/device acceptance, scan finding triage, release SBOM/signing evidence, Security-page setting verification and final owner approvals.

## Evidence references
- Security Assurance run: https://github.com/ErTapanJatakia/MindQuest/actions/runs/46172457948
- Web Validation latest main run at time of review: https://github.com/ErTapanJatakia/MindQuest/actions/runs/46166274398 (on earlier SHA 0ebdad2, not current ba79f7e)
- Gradle dependency inventory: https://github.com/ErTapanJatakia/MindQuest/actions/runs/46166390238
- Android validation remains manual-only and cannot currently be dispatched through the available integration.
