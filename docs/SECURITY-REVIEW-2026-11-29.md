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
- Current-main Gradle inventory run 46166390238 resolved 316 components, generated 556 SHA-256 candidates and reported zero failed configurations.
- Security Assurance run 46172457948 completed successfully on main commit ba79f7e across eight jobs.
- Scorecard v5.7.0 reported 6.4/10; token permissions, security policy, dangerous workflow, dependency-update tool, vulnerabilities and CI tests scored 10.

## Scanner findings and coverage
- **MobSFscan:** one error-level StrandHogg/task-hijacking heuristic on AndroidManifest.xml. The workflow accepted this source-only result because targetSdk is at least 29 and the only exported component is the MAIN/LAUNCHER Activity. This is not final APK verification; merged manifest and exact APK still require inspection. Six informational notes concerned certificate transparency, screenshot prevention, SSL pinning, SafetyNet, root detection and tapjacking. These are not automatically exploitable defects; assess applicability to this offline-first game.
- **Semgrep:** one finding for the exported Android Activity. The Activity is the required MAIN/LAUNCHER entry point; source manifest shows no other exported component. Verify exact merged APK and ensure no privileged intent/control plane is exposed.
- **DevSkim:** six DS137138 "Insecure URL" warnings point to the standard `http://schemas.android.com` XML namespace URI; these are schema identifiers, not network requests. One DS172411 note asks to review a fixed splash-screen `setTimeout` in `app/src/experience.js`; verify no untrusted data controls the timer.
- **Trivy:** SARIF contained no findings; its log reported zero detected configuration files. Treat as no reported findings within that scan's coverage, not a complete clean bill of health.
- **OSV-Scanner:** the job completed with a notice that no supported package sources or lockfiles were found. No dependency vulnerability conclusion can be drawn from that run. Add/identify supported lockfiles or use a verified resolved-dependency input.
- **CodeQL:** analysis job completed successfully; no separate artifact summary was available in this review. Do not claim zero CodeQL findings without reviewing GitHub code-scanning alerts.
- **Scorecard:** 6.4/10; main branch protection and code review both scored 0, fuzzing 0, pinned dependencies 8, SAST 9, license 9. See OPENSSF-SCORECARD.md.

## Findings and release limitations
1. **Exact-main Android build not evidenced.** Existing candidate APK is from an earlier SHA, not ba79f7e. Exact-main build and package validation remain pending.
2. **Android runtime/device QA pending.** Emulator and physical-device behavior, TalkBack, switch access, lifecycle, IME, insets, offline behavior and storage recovery need candidate-build testing.
3. **Scanner findings require disposition.** Workflow success is not a zero-finding result. Retain the above contextual triage and re-evaluate after code changes.
4. **APK-bound SBOM pending.** Current source SBOM and Gradle inventory are not bound to an exact release APK.
5. **Repository enforcement settings unverified.** Rulesets endpoint returned []; branch protection read failed with 403; MFA and Security-tab settings were not exposed. Scorecard also detected no branch protection.
6. **DCO not enabled.** Repository metadata reports web_commit_signoff_required=false. Policy documentation is not enforcement.
7. **Proprietary licence eligibility.** OSPS-LE-02.01 and LE-02.02 apply at Level 1, 2 and 3 and are unmet. Best Practices Badge is FLOSS-specific; no formal eligibility or badge claim is made.

## Overall conclusion
MindQuest has useful source-level and automated assurance, but it is **not yet RuStore release-ready**. Remaining work: exact-main Android validation, manual/device acceptance, Security-page setting verification, dependency scan coverage, scanner finding triage, APK-bound SBOM/signing evidence and final owner approvals.

## Evidence references
- Security Assurance: https://github.com/ErTapanJatakia/MindQuest/actions/runs/46172457948
- Web Validation latest main run at review time: https://github.com/ErTapanJatakia/MindQuest/actions/runs/46166274398 (earlier SHA 0ebdad2, not current ba79f7e)
- Gradle dependency inventory: https://github.com/ErTapanJatakia/MindQuest/actions/runs/46166390238
- OSPS Baseline v2026.08.28: https://baseline.openssf.org/versions/2026-08-28
