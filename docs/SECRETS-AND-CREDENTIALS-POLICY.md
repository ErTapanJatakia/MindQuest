# MindQuest Secrets and Credentials Policy

## Protected material
Android keystores, signing passwords, upload keys, GitHub tokens, release credentials, store credentials and future service credentials are protected.

## Requirements
- Never commit credentials, private keys, keystores or tokens.
- Use Actions secrets only when a workflow genuinely needs them.
- Scope credentials to the smallest repository, environment and permission set.
- Never echo secrets into logs, artifacts, issues or documentation.
- Rotate credentials after suspected exposure, personnel changes or loss of control.
- Keep production signing keys separate from public distribution systems and ordinary developer workspaces.
- Do not introduce paid APIs, billing or infrastructure without explicit approval.

## Incident response
Stop using an exposed secret, revoke/rotate it, preserve audit evidence, assess affected builds/services, document impact and notify affected parties where required. Never paste the secret into an incident report.

## Verification boundary
This review did not have access to repository secret values or the full Security settings surface. No claim is made that secret scanning or push protection is enabled unless confirmed in GitHub Settings.
