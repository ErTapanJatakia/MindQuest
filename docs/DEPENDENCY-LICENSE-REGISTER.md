# MindQuest Dependency and Licence Register

**Review date:** 2026-11-29 | **Status:** Initial register framework; detailed package-level review pending

## Scope
Track direct/transitive JavaScript packages, browser test tooling, Android Gradle dependencies, Gradle plugins, GitHub Actions, scanners, fonts, icons, images, question-bank content and bundled assets.

## Current toolchain
| Component | Value |
|---|---|
| Gradle Wrapper | 8.14.8 |
| Android Gradle Plugin | 8.11.1 |
| Kotlin Android plugin | 2.2.21 |
| Java | 17 |
| Compile / target SDK | 35 / 35 |
| Min SDK | 23 |

## Inventory evidence
Current-main Gradle inventory run 46166390238, artifact `mindquest-gradle-dependency-inventory.zip`: 316 resolved components, 556 SHA-256 checksum candidates, zero failed dependency configurations. This is resolution evidence, not a reviewed licence register or APK SBOM.

Source SBOM workflow run 46172457948, artifact `mindquest-source-sbom`: source-level evidence only, not a complete release APK SBOM.

## Required fields
Component, version, direct/transitive, ecosystem, licence expression, source URL, copyright/NOTICE obligations, vulnerability status, inclusion scope, reviewer and date.

## Maintenance
Refresh after dependency/asset changes and before release. Investigate unknown, custom, dual, unlicensed or incompatible licences. Do not claim complete inventory until every in-scope dependency and asset is reviewed.
