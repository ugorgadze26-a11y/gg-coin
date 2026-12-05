# GG Coin — Security and Release Checklist

This checklist applies to the concept website and any future testnet or production release.

## Current concept website

- [x] Verify English, Georgian and Russian language switching in Chromium browser tests.
- [x] Keep the wallet demonstration local-only and clearly labelled.
- [x] Render user-entered recipient labels as text, not HTML.
- [x] Validate demo amounts and available demo balance.
- [x] Limit the amount of locally retained demo history.
- [x] Add automated JavaScript and regression tests.
- [x] Add visible keyboard focus styling.\n- [ ] Complete keyboard-only, screen-reader and contrast review.
- [x] Test Chromium desktop and a 390px mobile viewport in automated browser checks.\n- [ ] Test current Firefox and Safari, including iOS Safari.
- [x] Add a restrictive Content Security Policy meta policy to the static site.\n- [ ] Configure and verify additional HTTP security headers if the hosting platform supports them.
- [x] Confirm the GitHub Pages branch/root publishing configuration and published URL.\n- [ ] Keep the optional Actions deployment workflow disabled unless deliberately configured.

## Before testnet

- [ ] Review chain architecture and protocol parameters.
- [ ] Pin and audit dependencies; enable dependency and secret scanning.
- [ ] Reproducibly build node binaries and genesis files.
- [ ] Document validator operations, key handling, backups and incident response.
- [ ] Test upgrades, chain halts, validator outages and recovery procedures.
- [ ] Publish testnet-only warnings and faucet limits.

## Before any mainnet or real-value feature

- [ ] Independent protocol and application security audit.
- [ ] Independent wallet and signing-flow security audit.
- [ ] Threat model and penetration testing.
- [ ] Legal and regulatory review in every intended operating jurisdiction.
- [ ] Approved token economics, allocations, disclosures and governance rules.
- [ ] Documented custody model; no custom key custody without specialist review.
- [ ] Monitoring, alerting, backups, disaster recovery and incident response rehearsed.
- [ ] Public bug-bounty or vulnerability-reporting process.
- [ ] Explicit written go/no-go approval from the project owner and responsible reviewers.

Passing the current front-end tests is not a security audit and does not establish production readiness.
