# MindQuest Source Guide

MindQuest is an offline-first multilingual puzzle and trivia application. The project is proprietary and accepts contributions only with maintainer authorization.

## Source layout
- `app/` — canonical HTML, CSS, JavaScript, localized question content and assets.
- `android/` — Kotlin Android WebView wrapper, manifest, Gradle build and bundled asset configuration.
- `scripts/` — content validators, security audits and browser regression tests.
- `docs/` — architecture, security, governance, QA, OpenSSF internal assessments and release evidence.
- `.github/workflows/` — web validation, security assurance, dependency inventory and gated Android validation.

## Cloud validation
Use GitHub Actions workflows documented in [Build and Test Instructions](docs/BUILD-AND-TEST-INSTRUCTIONS.md). The project owner does not perform local-machine builds.

## Android
The final Android validation workflow is manually dispatched after feature scope completion. It builds a debug candidate for package inspection. Production signing and RuStore distribution are separate approval gates.
