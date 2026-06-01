# quaid-scanner Report: /Users/karstenwade/Projects/AINative-Studio/src/cody-sdk-typescript

**Score:** 🔴 1.1/10 — CRITICAL risk
**Maturity:** sandbox | **Depth:** standard | **Duration:** 0.3s
**Scanned:** 2026-06-01T21:07:58.687Z

## Pillar Scores

| Pillar | Score | Weight | Findings |
|--------|-------|--------|----------|
| Security | 0.0 | 25% | 0C 26W 1I |
| Governance | 1.5 | 20% | 0C 2W 11I |
| Community | 0.0 | 15% | 0C 4W 10I |
| AI Readiness | 3.5 | 15% | 0C 4W 1I |
| Inclusive Language | 0.0 | 15% | 0C 5W 6I |
| Technical Rigor | 3.0 | 10% | 1C 2W 2I |

## Critical Findings

### semver-validation-1
**Pillar:** Technical Rigor | **Category:** semver

Only 17% of tags follow SemVer (43/253)

_(source: local file check)_

**Suggestion:** Adopt SemVer for all releases — consumers depend on predictable versioning

**Reference:** https://semver.org/

## Warnings

- **[TIMEOUT-binary-artifacts]** Scanner "binary-artifacts" timed out after undefinedms *(Increase scannerTimeout in configuration or check network connectivity)*
- **[TIMEOUT-dep-pinning-docker]** Scanner "dep-pinning-docker" timed out after undefinedms *(Increase scannerTimeout in configuration or check network connectivity)*
- **[dep-pinning-packages-1]** Loosely pinned dependency "json-schema-to-ts": "^3.1.1" uses ^ prefix in dependencies *(Consider pinning "json-schema-to-ts" to an exact version for reproducible builds)*
- **[dep-pinning-packages-2]** Loosely pinned dependency "@arethetypeswrong/cli": "^0.17.0" uses ^ prefix in devDependencies *(Consider pinning "@arethetypeswrong/cli" to an exact version for reproducible builds)*
- **[dep-pinning-packages-3]** Loosely pinned dependency "@modelcontextprotocol/sdk": "^1.24.2" uses ^ prefix in devDependencies *(Consider pinning "@modelcontextprotocol/sdk" to an exact version for reproducible builds)*
- **[dep-pinning-packages-4]** Loosely pinned dependency "@swc/core": "^1.3.102" uses ^ prefix in devDependencies *(Consider pinning "@swc/core" to an exact version for reproducible builds)*
- **[dep-pinning-packages-5]** Loosely pinned dependency "@swc/jest": "^0.2.29" uses ^ prefix in devDependencies *(Consider pinning "@swc/jest" to an exact version for reproducible builds)*
- **[dep-pinning-packages-6]** Loosely pinned dependency "@types/jest": "^29.4.0" uses ^ prefix in devDependencies *(Consider pinning "@types/jest" to an exact version for reproducible builds)*
- **[dep-pinning-packages-7]** Loosely pinned dependency "@types/node": "^20.17.6" uses ^ prefix in devDependencies *(Consider pinning "@types/node" to an exact version for reproducible builds)*
- **[dep-pinning-packages-8]** Loosely pinned dependency "deep-object-diff": "^1.1.9" uses ^ prefix in devDependencies *(Consider pinning "deep-object-diff" to an exact version for reproducible builds)*
- **[dep-pinning-packages-9]** Loosely pinned dependency "eslint": "^9.39.1" uses ^ prefix in devDependencies *(Consider pinning "eslint" to an exact version for reproducible builds)*
- **[dep-pinning-packages-10]** Loosely pinned dependency "eslint-plugin-prettier": "^5.4.1" uses ^ prefix in devDependencies *(Consider pinning "eslint-plugin-prettier" to an exact version for reproducible builds)*
- **[dep-pinning-packages-11]** Loosely pinned dependency "eslint-plugin-unused-imports": "^4.1.4" uses ^ prefix in devDependencies *(Consider pinning "eslint-plugin-unused-imports" to an exact version for reproducible builds)*
- **[dep-pinning-packages-12]** Loosely pinned dependency "iconv-lite": "^0.6.3" uses ^ prefix in devDependencies *(Consider pinning "iconv-lite" to an exact version for reproducible builds)*
- **[dep-pinning-packages-13]** Loosely pinned dependency "jest": "^29.4.0" uses ^ prefix in devDependencies *(Consider pinning "jest" to an exact version for reproducible builds)*
- **[dep-pinning-packages-14]** Loosely pinned dependency "nock": "^14.0.10" uses ^ prefix in devDependencies *(Consider pinning "nock" to an exact version for reproducible builds)*
- **[dep-pinning-packages-15]** Loosely pinned dependency "prettier": "^3.0.0" uses ^ prefix in devDependencies *(Consider pinning "prettier" to an exact version for reproducible builds)*
- **[dep-pinning-packages-16]** Loosely pinned dependency "publint": "^0.2.12" uses ^ prefix in devDependencies *(Consider pinning "publint" to an exact version for reproducible builds)*
- **[dep-pinning-packages-17]** Loosely pinned dependency "ts-jest": "^29.1.0" uses ^ prefix in devDependencies *(Consider pinning "ts-jest" to an exact version for reproducible builds)*
- **[dep-pinning-packages-18]** Loosely pinned dependency "ts-node": "^10.5.0" uses ^ prefix in devDependencies *(Consider pinning "ts-node" to an exact version for reproducible builds)*
- **[dep-pinning-packages-19]** Loosely pinned dependency "tsconfig-paths": "^4.0.0" uses ^ prefix in devDependencies *(Consider pinning "tsconfig-paths" to an exact version for reproducible builds)*
- **[dep-pinning-packages-20]** Loosely pinned dependency "tslib": "^2.8.1" uses ^ prefix in devDependencies *(Consider pinning "tslib" to an exact version for reproducible builds)*
- **[dep-pinning-packages-21]** Loosely pinned dependency "zod": "^3.25.0 || ^4.0.0" uses ^ prefix in devDependencies *(Consider pinning "zod" to an exact version for reproducible builds)*
- **[TIMEOUT-openssf-local-checks]** Scanner "openssf-local-checks" timed out after undefinedms *(Increase scannerTimeout in configuration or check network connectivity)*
- **[TIMEOUT-openssf-scorecard]** Scanner "openssf-scorecard" timed out after undefinedms *(Increase scannerTimeout in configuration or check network connectivity)*
- **[TIMEOUT-token-permissions]** Scanner "token-permissions" timed out after undefinedms *(Increase scannerTimeout in configuration or check network connectivity)*
- **[TIMEOUT-clearly-defined]** Scanner "clearly-defined" timed out after undefinedms *(Increase scannerTimeout in configuration or check network connectivity)*
- **[TIMEOUT-license-header-scanner]** Scanner "license-header-scanner" timed out after undefinedms *(Increase scannerTimeout in configuration or check network connectivity)*
- **[contributor-funnel-2]** Conversion rates: casual→regular 9%, regular→core 50% *(Low casual-to-regular conversion suggests contributor onboarding friction)*
- **[contributor-funnel-3]** Contributor revolving door: 88% of contributors are casual (1-5 commits) *(High casual ratio suggests retention issues — improve contributor onboarding and mentorship)*
- **[psych-safety-1]** No Code of Conduct found *(Add a CODE_OF_CONDUCT.md — see https://www.contributor-covenant.org/)*
- **[support-channels-1]** No SUPPORT.md or .github/SUPPORT.md found *(Add a SUPPORT.md documenting how users can get help)*
- **[TIMEOUT-ai-repo-detection]** Scanner "ai-repo-detection" timed out after undefinedms *(Increase scannerTimeout in configuration or check network connectivity)*
- **[TIMEOUT-dataset-provenance]** Scanner "dataset-provenance" timed out after undefinedms *(Increase scannerTimeout in configuration or check network connectivity)*
- **[TIMEOUT-model-card-detection]** Scanner "model-card-detection" timed out after undefinedms *(Increase scannerTimeout in configuration or check network connectivity)*
- **[TIMEOUT-model-card-scoring]** Scanner "model-card-scoring" timed out after undefinedms *(Increase scannerTimeout in configuration or check network connectivity)*
- **[AK-PREREQ-MISSING-README.md]** README.md contains tool commands but no Prerequisites or Requirements section *(Consider adding a Prerequisites section listing required tools and versions)*
- **[TIMEOUT-diminishing-language-scanner]** Scanner "diminishing-language-scanner" timed out after undefinedms *(Increase scannerTimeout in configuration or check network connectivity)*
- **[TIMEOUT-inclusive-code-scanner]** Scanner "inclusive-code-scanner" failed: Cannot read properties of undefined (reading 'termListUrl') *(Check scanner implementation for errors)*
- **[TIMEOUT-inclusive-doc-scanner]** Scanner "inclusive-doc-scanner" failed: Cannot read properties of undefined (reading 'termListUrl') *(Check scanner implementation for errors)*
- **[TIMEOUT-inclusive-naming-scanner]** Scanner "inclusive-naming-scanner" failed: Cannot read properties of undefined (reading 'termListUrl') *(Check scanner implementation for errors)*
- **[interaction-templates-1]** No issue templates configured *(Add .github/ISSUE_TEMPLATE/ with bug report and feature request templates)*
- **[release-cadence-1]** SemVer compliance: 43/253 tags follow semantic versioning (17%) *(Use semantic version tags (e.g., v1.2.3) for consistent release communication)*

## Info

- **[branch-protection-1]** GitHub token not provided. Cannot check branch protection settings.
- **[asset-protection-1]** No trademark policy found (optional)
- **[asset-protection-2]** No export control documentation found (optional)
- **[asset-protection-3]** No CLA or DCO requirement detected
- **[asset-protection-4]** Contributor friction level: Low
- **[bus-factor-1]** Bus factor: 1, Elephant factor: 63% (25 contributors, 247 commits in last 12 months)
- **[dep-license-scanning-1]** package.json found but node_modules not installed — cannot scan dependency licenses
- **[governance-classification-1]** No governance model detected — governance files exist but no recognizable model pattern found
- **[governance-detection-1]** No governance documentation found
- **[license-compatibility-1]** Cannot check license compatibility — project license not identified
- **[vendor-neutrality-domain-count]** Found 9 unique email domain(s) across 247 commits
- **[vendor-neutrality-no-succession]** No succession planning documentation found
- **[burnout-detection-1]** Burnout detection requires a GitHub token
- **[contributor-data-2]** Contributor emails span 9 domains
- **[contributor-funnel-1]** Contributor funnel: 1 core, 2 regular, 22 casual (25 total)
- **[funding-1]** No funding infrastructure detected
- **[issue-closure-1]** Issue closure analysis requires a GitHub token
- **[response-classification-1]** Response classification requires a GitHub token
- **[response-time-1]** Response time analysis requires a GitHub token
- **[stale-bot-1]** No stale bot configured
- **[support-channels-2]** README contains a support/help section
- **[support-channels-3]** Support channels detected: discord
- **[agentic-rules-1]** No AI agent configuration files detected
- **[AK-TOOL-NPM-README.md:10]** Assumed knowledge: "npm" command used without Node.js listed as prerequisite
- **[AK-ACRONYM-TXT-README.md:91]** Undefined acronym "TXT" may confuse newcomers
- **[AK-GIT-CLONE-CONTRIBUTING.md:56]** Assumed knowledge: "clone" operation used without explanation
- **[AK-TOOL-NPM-CONTRIBUTING.md:32]** Assumed knowledge: "npm" command used without Node.js listed as prerequisite
- **[AK-TOOL-NPM-CONTRIBUTING.md:49]** Assumed knowledge: "npm" command used without Node.js listed as prerequisite
- **[AK-TOOL-MAKE-CONTRIBUTING.md:102]** Assumed knowledge: "make" command used without build tools listed as prerequisite
- **[test-coverage-2]** Coverage configuration found: jest.config.ts
- **[test-coverage-3]** No coverage badge found in README

## Recommendations

- **[HIGH impact / medium effort]** Adopt SemVer for all releases — consumers depend on predictable versioning
  - https://semver.org/
- **[MEDIUM impact / low effort]** Increase scannerTimeout in configuration or check network connectivity
- **[MEDIUM impact / low effort]** Consider pinning "json-schema-to-ts" to an exact version for reproducible builds
- **[MEDIUM impact / low effort]** Increase scannerTimeout in configuration or check network connectivity
- **[MEDIUM impact / low effort]** Low casual-to-regular conversion suggests contributor onboarding friction
- **[MEDIUM impact / low effort]** Add a CODE_OF_CONDUCT.md — see https://www.contributor-covenant.org/
- **[MEDIUM impact / low effort]** Add a SUPPORT.md documenting how users can get help
- **[MEDIUM impact / low effort]** Increase scannerTimeout in configuration or check network connectivity
- **[MEDIUM impact / low effort]** Consider adding a Prerequisites section listing required tools and versions
- **[MEDIUM impact / low effort]** Increase scannerTimeout in configuration or check network connectivity
- **[MEDIUM impact / low effort]** Check scanner implementation for errors
- **[MEDIUM impact / low effort]** Add .github/ISSUE_TEMPLATE/ with bug report and feature request templates
- **[MEDIUM impact / low effort]** Use semantic version tags (e.g., v1.2.3) for consistent release communication

## Score Rationale

Overall score is a weighted sum of six pillar scores (each scored 0–10).

| Pillar | Weight | Raw Score | Contribution |
|--------|--------|-----------|-------------|
| Security | 25% | 0.0 | 0.00 |
| Governance | 20% | 1.5 | 0.30 |
| Community | 15% | 0.0 | 0.00 |
| AI Readiness | 15% | 3.5 | 0.53 |
| Inclusive Language | 15% | 0.0 | 0.00 |
| Technical Rigor | 10% | 3.0 | 0.30 |
| **Overall** | **100%** | | **1.10** |

---
*quaid-scanner v0.1.2 | 2026-06-01T21:07:58.687Z*
*Commit: 0ac9dd9206a12133e84bed755c6e9557ec5df5ad*