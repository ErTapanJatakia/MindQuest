# MindQuest External Software Interfaces

## Scope
Inventory interfaces used by the app and engineering pipeline. This is not a list of app-facing APIs.

## Interface inventory

| Interface | Purpose | Data boundary |
|---|---|---|
| Android OS | Activity lifecycle, window/insets, storage, WebView | Device-local platform APIs |
| Android System WebView | Render bundled game UI | Local asset origin; no native JS bridge |
| GitHub repository | Source control and issue/PR collaboration | Source, docs and review metadata |
| GitHub Actions | CI validation and security analysis | Source and generated evidence artifacts |
| Dependency registries | Resolve npm/Gradle/tool dependencies during CI | Build-time dependency metadata |
| RuStore | Intended distribution channel | Store-side account/download processing; no gameplay API integration |

## Network and data boundaries
Ordinary gameplay is designed not to require network access. GitHub Actions and store access are development/distribution processes, not runtime app dependencies.

## Interface change review
Any new runtime interface requires threat-model update, data-flow description, dependency/licence review, privacy-policy update, security test and owner approval.
