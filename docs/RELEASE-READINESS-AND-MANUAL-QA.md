# Release readiness and manual QA protocol

Last updated: 2026-12-03

## Release boundary

MindQuest is a free, offline-first Android puzzle and trivia game. The release target remains a privately maintained, non-monetised RuStore distribution with GitHub Releases as a supporting channel. No advertising, analytics SDK, accounts, backend, paid API, subscription or mandatory network dependency is in scope.

This document is an execution record and checklist, not a claim that the release is approved. The signed Android release and production deployment remain untouched until a separate explicit release authorization.

## Current product baseline

- 250 stable question IDs: 50 each for India, Russia, United States, Spain and Peru.
- 1,250 localized question records: five question locales per ID (en-IN, en-US, ru-RU, es-ES, es-PE).
- Five interface locales and five regions/question locales are independently selectable.
- 125 interface/region/question-language combinations are covered by automated persistence regression.
- Category quotas per region: Geography 13, History 12, Science 12, Culture 13.
- Difficulty quotas per region: easy 15, medium 20, hard 15.
- Human factual/answer-key review and native-speaker review are marked complete based on project-owner confirmation. This is not independent certification.
- Automated browser and static checks are extensive, but do not replace legal or store review.

## Automated evidence inventory

| Gate | Command / workflow step | What it establishes | What it does not establish |
|---|---|---|---|
| Content structure | `npm run validate:content` | Question schema, locale and core bank structure | Independent factual certification |
| Expansion quotas | `npm run audit:expansion` | Five-region IDs and category/difficulty distribution | Editorial suitability |
| Spanish localization | `npm run validate:spanish` | Spanish locale structure and consistency | Native-speaker certification by itself |
| Staged-region integrity | `npm run validate:staged` | Staged content discovery and guarded activation invariants | Truth of every cited source |
| Runtime security | `npm run audit:security` | Targeted CSP, local-resource and unsafe-runtime-pattern checks | Penetration test or security certification |
| Editorial evidence | `npm run audit:editorial` | Claim-level evidence register coverage and review-gate metadata | Source validity or factual correctness |
| Browser gameplay | `npm run test:browser` | Core browser launch and gameplay smoke | Native Android behaviour |
| Locale persistence | `npm run test:locale-persistence` | 125 independent locale/region/question-language combinations | Human translation review |
| Gameplay integrity | `npm run test:gameplay-integrity` | Answer flow, score, replay and state integrity | Long-duration usage |
| Accessibility | `npm run test:accessibility`, `npm run test:focus-order`, `npm run test:accessible-names` | Browser semantics, keyboard behavior, focus transitions, inactive-view isolation, accessible names and ARIA references; compact 320px large-text/high-contrast/reduced-motion reflow across Home, Settings, Quiz, Results and review | Accessibility compatibility or WCAG conformance |
| Responsive viewports | `npm run test:responsive`, `npm run test:theme-accessibility` | Twelve portrait/landscape profiles; ten themes and three accessibility modes across the same viewport matrix | Untested display environments |
| Storage resilience and score ledger | `npm run test:storage-resilience`, `npm run test:score-scope` | Malformed/blocked/quota-limited storage, strict score-record schema and range validation, valid-record recovery, legacy migration, failed migration-write preservation and independent score partitions | Android OS backup/restore behaviour or arbitrary external data recovery |
| Theme/accessibility matrix | `npm run test:theme-accessibility` | Ten themes across tested responsive viewports | Formal contrast certification beyond measured cases |
| Score scope | `npm run test:score-scope` | Independent best-score partitions | Data recovery from arbitrary external corruption |
| Runtime bank | `npm run test:runtime-bank` | 250 IDs, 50 per region, quotas and all five locales | Independent factual review |
| Offline isolation | `npm run test:offline-isolation` | Startup, settings and gameplay across all 25 region × question-language pairs with cross-origin requests blocked and recorded | Native OS-level network behavior |
| Question cycle | `npm run test:question-cycle` | Exhaustion, no within-round duplicates and cycle restart | Human playability assessment |
| Lifecycle | `npm run test:lifecycle`, `npm run test:fresh-context`, `npm run test:interrupted-context` | Browser reload, fresh-context preference/score restoration and interrupted-round recovery | Native Android runtime behavior |
| Multilingual announcements and review | `npm run test:multilingual-announcements` | 25 interface/question-locale pairs across five regions; 25 rounds / 125 questions; polite atomic announcements, focus, language metadata and review boundaries | Accessibility compatibility or WCAG conformance |
| Android manifest | `npm run audit:android-manifest` | Static manifest security defaults and component/permission policy | Runtime Android security assessment |
| Android build boundary | `npm run audit:feature-ci-boundary` | Routine CI remains web/content-only; final Android validation is manual and gated by feature_scope_complete=true | Does not execute Gradle or assemble an APK |
| Android WebView/lifecycle source | `npm run audit:android-webview` | Static local-only navigation, WebView hardening, API 30+ supported navigation callbacks, lifecycle cleanup, API 33+ back callback pairing, API 35+ insets and pinned toolchain | Kotlin compilation, APK inspection, Android framework execution or runtime behavior |

Run the complete web/content CI workflow on the exact candidate commit. Record the run URL, commit SHA, job conclusions and any corrective commits in the release evidence log. A green run on an earlier commit is not evidence for a later candidate.

## Store and release preparation

- [ ] Confirm current RuStore individual-publisher requirements and package format.
- [ ] Prepare app name, short/long descriptions and five-region/five-language feature summary.
- [ ] Prepare original logo, icon, screenshots and any required promotional artwork.
- [ ] Prepare accurate privacy/data-safety disclosures based on the exact release binary.
- [ ] Confirm age rating, content questionnaire and country availability.
- [ ] Confirm package/version code and signing-key custody/recovery plan.
- [ ] Produce signed release package only after explicit release authorization.
- [ ] Verify signature and install/update package integrity.
- [ ] Archive source commit, workflow evidence, APK hash, signing certificate fingerprint and store submission receipt.

## Defect handling

1. Capture exact reproduction steps, browser/OS, app commit and evidence.
2. Classify as application defect, test defect, environment/tooling issue or documentation mismatch.
3. Fix the root cause and add a regression test where feasible.
4. Never delete or weaken a test merely to obtain a green workflow.
5. After three consecutive failures of the same strategy, stop and change the approach.
6. Re-run the complete required CI on the final candidate commit.
7. Keep unverified runtime gaps explicitly open until supporting evidence is available.

## Release decision

Release readiness requires all automated gates green on the candidate commit, remaining platform and accessibility evidence complete, security/privacy review complete, store assets and disclosures prepared, and explicit owner authorization. Until then, the project remains in pre-release validation; no signed release or store submission is implied.

## Gate 1 completion record — 2026-11-21

Gate 1 is complete: PR [#62](https://github.com/ErTapanJatakia/MindQuest/pull/62) merged to `main` as `39dd889404064e0151efac65449e28eea8705f09` after exact-head workflow [#44820209501](https://github.com/ErTapanJatakia/MindQuest/actions/runs/44820209501) passed all 38 substantive validation steps. The candidate included multilingual announcement/review regression across 25 interface/question-locale pairs and five regions, and synchronized project documentation. No open PRs remained at closeout.

This closes feature-development and automated QA/documentation Gate 1 only. The following remain mandatory before a stable Android release candidate: remaining platform and accessibility validation; native Android lifecycle, offline and storage recovery evidence; final manually triggered Android validation after `feature_scope_complete=true`; candidate APK inspection and security/privacy review. Browser/static tests do not establish these outcomes and do not establish WCAG 2.2 AA conformance.

No APK/Gradle build, signing, production deployment or RuStore submission was performed as part of Gate 1. Signing and store submission remain separate actions requiring explicit authorization.

## Gate 2 execution entry — 2026-11-21

Gate 1 closeout is complete. Gate 2 is active and its execution evidence, three status tables and platform validation sequence are maintained in [Gate 2 execution log](GATE-2-EXECUTION-LOG.md). The latest exact-head PR #63 workflow and post-merge main workflow both passed; see the execution log for run links and the current scope.

The Android WebView, manifest and lifecycle checks currently available are static source/configuration audits only. They do not establish Kotlin compilation, runtime WebView behavior, process-death recovery, native offline behavior, accessibility usability or display compatibility. The final Android workflow remains manually dispatched and explicitly gated. The Gate 2 preparation batch adds package identity/version, permission, offline-asset and SHA-256 checks after the debug build. It does not sign or release the package.

Remaining platform and accessibility validation remains open until evidence is available. No production signing, deployment or RuStore submission is authorized.

## Gate 2 Android validation record — 2026-11-30

The manually dispatched [MindQuest Android Release Validation run #9](https://github.com/ErTapanJatakia/MindQuest/actions/runs/46345816351) completed successfully on `main` at source commit `7b0000f97f54fee831f09978bb52da84d02d8314`. The run built a **debug-only** APK and verified package `com.mindquest.app`, versionCode `1`, versionName `0.1.0`, minSdk `23`, targetSdk `35`, no declared Android permissions, one exported MAIN/LAUNCHER component, and the required bundled offline assets. The APK SHA-256 recorded by the workflow is `fd2e3ef94a91a57fef88826e287f26ac9a39579cd6167094735eb4b6a777a923`.

This closes the automated debug-package validation activity only. It does **not** produce a production-signed APK, verify production signing-key custody, establish full platform or accessibility acceptance, provide an APK-bound SBOM, or authorize RuStore submission. The artifact is retained by GitHub Actions for 14 days; downloading it is optional for the owner.

Next release activities remain: successful Web Validation on the exact release candidate commit; owner-controlled generation and backup of a MindQuest-specific signing keystore; secure configuration of the four documented repository secrets; signed candidate build and certificate/digest verification; APK-bound SBOM reconciliation and manual MobSF assessment; platform and accessibility validation; and RuStore metadata/disclosure preparation. No production signing or store submission is authorized by this record.
