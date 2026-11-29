# MindQuest Content and Localization QA

## Content model
The current runtime bank contains 250 stable question IDs: 50 each for India, Russia, United States, Spain and Peru. Each question has five localized variants, totaling 1,250 localized records across en-IN, en-US, ru-RU, es-ES and es-PE.

## Structural checks
Validate unique stable IDs, complete locale variants, matching answer identity, category/difficulty distribution, non-empty explanations, supported Unicode, safe text rendering and valid region/locale mappings.

## Editorial checks
Automated structure does not prove factual accuracy, answer-key correctness, cultural appropriateness or native-speaker quality. Maintain owner/editorial review evidence for each content batch. Record source provenance and rights for third-party material.

## Runtime checks
Verify each locale and region independently, including mixed combinations, fallback behavior, language switching during settings and content activation only after all structural invariants pass.

## Release gate
Run content validators and browser tests on the final commit. Review all new or modified question records and translations. Do not silently drop questions or relax validator rules to obtain a pass.
