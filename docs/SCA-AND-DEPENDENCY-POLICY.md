# MindQuest Software Composition Analysis and Dependency Policy

## Scope
JavaScript/browser test dependencies, Android Gradle Plugin, Kotlin Gradle Plugin, Gradle Wrapper, Android SDK/build tools, GitHub Actions and scanner tooling.

## Selection and maintenance
Prefer maintained dependencies with clear purpose and compatible licence. Pin build tools and high-impact workflow actions. Review changes for compatibility, advisories and licence impact. Do not accept version bumps solely because Dependabot proposes them; resolve toolchain compatibility and regression evidence first. Maintain machine-readable dependency manifests/lockfiles where supported.

## Vulnerability handling
Run OSV-Scanner and Trivy as configured. Review output, validate affected versions and reachable paths, prioritize severity/exploitability, and record remediation or justified VEX disposition. Workflow exit code alone is not complete triage.

## Remediation thresholds
- Critical vulnerability or confirmed malicious dependency: block release and stop merge until fixed or a documented owner-approved exception is recorded.
- High severity: remediate before release; any exception requires exploitability analysis, compensating controls, owner approval and an expiry/review date.
- Medium severity: target remediation within 30 calendar days or the next planned release, whichever comes first.
- Low severity: track in the backlog and review at the next dependency cycle.
- Unknown, prohibited or incompatible licence: do not distribute the affected component until rights and obligations are resolved.

These are documented policy thresholds. Automated enforcement is not yet complete; the OSV workflow currently reports no supported package sources/lockfiles on the latest reviewed mainline run, and branch-protection enforcement is not verified.

## SBOM
Maintain source dependency inventory. For release, generate CycloneDX from resolved Android release dependencies and bind it to exact APK using package version, commit SHA and SHA-256 digest. Distinguish source SBOM, Gradle inventory and APK-bound SBOM.

## Licensing
Track direct/transitive packages, source assets, fonts, icons and content. Do not infer rights from package names. Preserve upstream notices where required. Proprietary project licence does not override third-party licences.
