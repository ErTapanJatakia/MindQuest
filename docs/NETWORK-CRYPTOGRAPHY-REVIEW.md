# MindQuest Network Transport and Cryptography Review

## Scope and current architecture
MindQuest is designed for offline gameplay. The Android package hosts bundled local HTML/CSS/JavaScript and question content. No mandatory gameplay API, account service, analytics SDK or remote content service is intended.

## Review requirements
- Keep cleartext traffic disabled in Android manifest.
- Do not add remote scripts, fonts, content or API calls without architecture and privacy review.
- If network communication is introduced, require TLS 1.2 or later, certificate validation, secure endpoint configuration and documented data flows.
- Never transmit local scores, preferences or identifiers without an approved purpose and updated privacy disclosures.

## Cryptography
The application currently does not define an application-level cryptographic protocol. Android platform transport and cryptography requirements apply if future integrations are introduced. Do not invent or add custom cryptography for local game state.

## Current boundary
Source configuration shows `usesCleartextTraffic=false` and no declared Android permissions. Runtime network behavior must still be checked on the exact candidate APK. This is not a TLS penetration test.
