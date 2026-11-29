# MindQuest Multi-Repository and Subproject Security Policy

## Current structure
The current project is maintained in the single repository `ErTapanJatakia/MindQuest`. The web application, Android wrapper, scripts, documentation and workflows are separate directories within this repository, not independent source repositories.

## If subprojects or repositories are introduced
Any additional repository, module or independently released component must:
- be listed in DOCUMENTATION.md and this policy;
- maintain a security contact and vulnerability disclosure route;
- use security controls at least as strict as the primary repository;
- document ownership, access, build/release boundaries and dependencies;
- run applicable SAST/SCA and automated tests;
- provide SBOM and provenance for compiled release assets;
- preserve proprietary rights and third-party licence notices;
- receive security review before release.

## Applicability
OSPS- QA-04.01 and QA-04.02 are currently N/A because there is one repository and no separate released subprojects. Reassess if the repository structure changes.
