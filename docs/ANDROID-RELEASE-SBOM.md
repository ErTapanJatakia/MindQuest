# MindQuest Android Release SBOM

## Purpose
Provide a machine-readable component inventory for the exact Android package distributed to users.

## Generation boundary
A source-tree SBOM and resolved Gradle inventory do not, by themselves, represent the final APK. Release SBOM must include resolved Android runtime dependencies and be correlated with exact candidate APK.

## Exact APK binding
Record package ID `com.mindquest.app`, versionCode/versionName, source SHA, build run/toolchain, APK filename/size/SHA-256, SBOM format/version/SHA-256, dependency graph/provenance, scanner findings and approved dispositions.

## Current status
Source SBOM workflow completed on ba79f7e in run 46172457948. Current-main Gradle inventory completed in run 46166390238. Neither is an APK-bound release SBOM. Exact-main APK assembly and package-bound SBOM remain pending.

## Limitations
Do not publish an SBOM as complete if relevant build graph is missing. An SBOM is not a vulnerability-free certificate. Retain original artifact and digest as release evidence.
