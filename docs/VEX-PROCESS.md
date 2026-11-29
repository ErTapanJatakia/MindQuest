# MindQuest Vulnerability Exploitability eXchange (VEX) Process

## Purpose
Record whether a known vulnerability in an identified component affects a specific MindQuest version and why.

## Applicability
Use VEX when a vulnerability identifier is associated with a dependency/component in an SBOM or scanner report. VEX does not replace patching or vulnerability triage.

## Status semantics
- **Affected:** vulnerability impacts the component/product.
- **Not affected:** evidence demonstrates the product is not affected.
- **Fixed:** a corrected version/build contains the fix.
- **Under investigation:** evidence is insufficient; time-bound follow-up required.

Use only status values supported by the selected VEX format and include justification.

## Required evidence
Component identifier/version, vulnerability ID, affected product version, analysis scope, exploitability rationale, reachability/configuration evidence, remediation, reviewer and date.

## Approval and lifecycle
Security owner reviews material dispositions. Reassess when dependency version, application code, build configuration or exploit information changes. Do not mark a finding Not affected solely because a scanner reports it in a test-only configuration.
