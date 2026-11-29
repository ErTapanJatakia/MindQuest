# MindQuest Coding Standards

## General
Preserve offline-first operation, privacy-conscious local persistence, proprietary rights, accessibility and multilingual correctness. Avoid paid APIs, advertising, analytics, mandatory network services and unnecessary dependencies.

## JavaScript/web
Validate untrusted input and fail closed for invalid question-bank data. Keep CSP restrictive; avoid inline script/style allowances without review. Avoid remote content, unsafe HTML insertion and unnecessary browser permissions. Keep interface language, question-bank region and question language independent. Preserve keyboard access, accessible names, focus order and reduced-motion behavior.

## Android/Kotlin
Preserve package identity `com.mindquest.app`. Keep Java/Kotlin targets at 17 unless tested compatibility change is approved. Preserve pinned Gradle/AGP/Kotlin compatibility. Restrict WebView navigation to bundled entry document; do not add JS/native bridge without threat-model review. Keep permissions, file/content access and cleartext traffic disabled unless justified.

## Tests and review
Add regression tests for behavior changes. Never delete or weaken tests to pass CI. Document security, privacy, accessibility and localization impact.
