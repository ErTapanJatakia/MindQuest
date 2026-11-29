# OpenSSF Scorecard — MindQuest

## Purpose
Scorecard performs automated checks on public source repositories to identify common supply-chain and repository risks. MindQuest runs it in Security Assurance.

## Latest execution
- Run: https://github.com/ErTapanJatakia/MindQuest/actions/runs/46172457948
- Commit: `ba79f7e77bd5a88da435731501bb9e06d9d71881`
- Scorecard: v5.7.0
- Execution date: 2026-11-28
- Overall score: **6.4 / 10**

## Check-level results

| Check | Score | Result / interpretation |
|---|---:|---|
| Maintained | 0 | Repository was created within 90 days at scan time |
| Dependency-Update-Tool | 10 | Dependabot detected |
| Code-Review | 0 | No approved changesets detected; branch review enforcement absent/unverified |
| Security-Policy | 10 | SECURITY.md detected and recognized |
| Dangerous-Workflow | 10 | No dangerous workflow patterns detected |
| Packaging | -1 | No supported package-publishing workflow detected; Scorecard may not recognize APK distribution |
| Token-Permissions | 10 | Least-privilege workflow permissions detected |
| Pinned-Dependencies | 8 | GitHub Actions pinned; npm/pip command dependencies not hash-pinned |
| Vulnerabilities | 10 | Scorecard found 0 existing repository vulnerabilities |
| CII-Best-Practices | 2 | In-progress badge signal detected; not a formal badge |
| Signed-Releases | -1 | No releases found |
| Binary-Artifacts | 9 | Gradle wrapper JAR detected; wrapper distribution checksum is pinned |
| Branch-Protection | 0 | Main branch protection not enabled/detected |
| Fuzzing | 0 | No fuzzer integration detected |
| License | 9 | Licence file detected but it is not OSI/FSF-approved |
| SAST | 9 | SAST detected; 24 of 29 recent commits checked |
| Contributors | 3 | One contributing organization detected |
| CI-Tests | 10 | 29 of 29 checked merged PRs had CI tests |

A score of -1 means the check did not produce a scored result for the current repository state; it is not a perfect score.

## Priority remediation
1. Branch protection and required non-author review (Code-Review 0; Branch-Protection 0).
2. Review the proprietary licence eligibility limitation (License 9 is not an open-source licence pass).
3. Improve dependency pinning for npm/pip command installs where practical.
4. Evaluate fuzzing applicability for JavaScript content/runtime and Android wrapper.
5. Increase SAST coverage on every relevant change.
6. Record release signing only when a genuine signed release exists; do not manufacture releases to improve a score.

## Interpretation
A successful Scorecard job is not a perfect score, security certification, penetration test, OSPS attestation or Best Practices Badge. A zero can reflect project age or missing repository settings; assess the specific check. Scorecard's vulnerability score is not a substitute for a full dependency inventory or APK scan.

MindQuest remains proprietary. Scorecard is used for internal repository risk reduction; it does not create formal eligibility for FLOSS-specific OpenSSF programmes.
