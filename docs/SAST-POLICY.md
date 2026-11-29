# MindQuest Static Application Security Testing Policy

## Objective
Identify common source-code, Android, workflow and dependency risks before release.

## Current controls
Security Assurance includes CodeQL JavaScript/TypeScript, Semgrep Community, MobSFscan for Android/Kotlin/XML/hybrid source, Microsoft DevSkim, Trivy filesystem scan, OSV-Scanner, OpenSSF Scorecard and CycloneDX source SBOM generation.

## Operating requirements
Pin scanner versions/actions where practical, retain SARIF or equivalent output, review findings, assign dispositions and rerun after remediation. Do not silently suppress findings or call a scan clean without examining its report.

## Limitations
Static analysis can produce false positives and cannot prove absence of vulnerabilities. A completed workflow can contain findings. Static scans do not replace dynamic testing of the exact Android APK or physical-device acceptance.
