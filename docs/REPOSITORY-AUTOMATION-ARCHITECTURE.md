# MindQuest Repository Automation Architecture

## System boundary
MindQuest source and automation are hosted in GitHub. Actions runs browser validation, source audits, security analysis, dependency inventory and manually gated Android package validation.

## Components
- Web Validation: content, localization, gameplay, persistence, accessibility, responsive, offline and Android source checks.
- Security Assurance: CodeQL, Semgrep, MobSFscan, DevSkim, Trivy, OSV, Scorecard and CycloneDX source SBOM.
- Current-main Gradle inventory: resolves Android configurations and creates checksum candidates.
- Android Release Validation: manual-only candidate build and package inspection.

## Trust boundaries
GitHub source/workflow definitions; hosted runners; pinned external actions/tools; dependency registries; Android SDK/toolchain; generated artifacts; owner-controlled signing material; RuStore distribution.

## Workflow security
Use least-privilege permissions, pin external actions to reviewed commit SHAs, avoid secrets in untrusted PR contexts, retain scan artifacts and avoid unnecessary triggers.

## Current limitation
Android release workflow is manual-only. The available integration cannot dispatch it. Do not alter the trigger to evade the release gate.
