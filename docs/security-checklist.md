# GG Coin — Security and Release Checklist

This checklist applies to the concept website and any future testnet or production release.

## Current concept website

- [x] Verify English, Georgian and Russian language switching in Chromium browser tests.
- [x] Keep the wallet demonstration local-only and clearly labelled.
- [x] Render user-entered recipient labels as text, not HTML.
- [x] Validate demo amounts and available demo balance.
- [x] Limit the amount of locally retained demo history.
- [x] Add automated JavaScript and regression tests.
- [x] Add visible keyboard focus styling.
- [x] Test Chromium desktop and a 390px mobile viewport in automated browser checks.
- [x] Add a restrictive Content Security Policy meta policy to the static site.
- [x] Confirm the GitHub Pages branch/root publishing configuration and published URL.
- [ ] Complete keyboard-only, screen-reader and contrast review.
- [ ] Test current Firefox and Safari, including iOS Safari.
- [ ] Configure and verify additional HTTP security headers if the hosting platform supports them.
- [ ] Review whether any optional Actions deployment workflow should remain disabled.

## Before any EVM testnet contract

- [ ] Complete the issuer-service and token-necessity decision.
- [ ] Obtain Norwegian legal classification/activity review for the proposed test scope.
- [ ] Select the testnet only after documenting the Arbitrum Sepolia / Base Sepolia comparison.
- [ ] Pin compiler, toolchain and dependencies; enable dependency and secret scanning.
- [ ] Use maintained standard contract libraries and minimal permissions.
- [ ] Add unit, fuzz/invariant and static-analysis tests.
- [ ] Verify deployment scripts reject non-approved chain IDs by default.
- [ ] Use disposable test keys; keep secrets out of source control and CI logs.
- [ ] Document testnet-only status and that test assets have no monetary value.
- [ ] Review contract, wallet and RPC failure handling before inviting testers.

## Before any mainnet or real-value feature

- [ ] Independent smart-contract and wallet/signing-flow security audits.
- [ ] Threat model and penetration testing.
- [ ] Written legal and regulatory review in every intended operating jurisdiction.
- [ ] Approved token rights, necessity, supply, allocation, governance and disclosures.
- [ ] Required authorizations, notifications and white-paper obligations confirmed.
- [ ] Privacy, AML/CFT, sanctions and consumer-protection controls reviewed where applicable.
- [ ] Documented custody model; no custom key custody without specialist review.
- [ ] Monitoring, alerting, backups, disaster recovery and incident response rehearsed.
- [ ] Public vulnerability-reporting process.
- [ ] Explicit written go/no-go approval from the project owner and responsible reviewers.

Passing front-end tests or a testnet is not a security audit and does not establish production readiness.
