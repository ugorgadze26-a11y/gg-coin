# GG Coin — Testnet Readiness Plan

**Status:** planning only. No live chain or public testnet is deployed by this document.

## Goal

Create a reproducible, public test network with valueless test assets so developers can exercise consensus, transactions, wallet integration, monitoring and recovery without exposing users to real financial risk.

## Gate 0 — Approve the protocol specification

Required before chain implementation:
- Owner decisions in [owner-decisions.md](owner-decisions.md).
- Reviewed chain model and chain ID naming convention.
- Account/address prefix and denomination conventions.
- GG Main and GG Pay roles, supply and issuance rules for testnet.
- Governance, validator eligibility, staking, rewards and slashing parameters.
- Upgrade and emergency halt policy.
- Legal review of the testnet communications and any public participation.

Do not copy placeholder tokenomics into a live genesis file.

## Gate 1 — Reproducible local development network

- Pin a mutually compatible Cosmos SDK and CometBFT release after reviewing their official compatibility and security advisories.
- Keep dependencies pinned and use a reproducible build process.
- Build a minimal application with only the reviewed modules required for the testnet.
- Generate deterministic local genesis fixtures and test accounts.
- Run multiple local validators and automated transaction/consensus tests.
- Test restart, state recovery, upgrade, invalid transaction and validator outage scenarios.
- Use test-only keys and valueless assets.

Acceptance: a clean checkout can build and run the local network using documented commands; tests pass from a clean environment; no production credentials or real funds are involved.

## Gate 2 — Public testnet operations

Before public access:
- Publish chain ID, genesis file, binary checksums, source commit and software versions.
- Publish validator setup and key-management guidance.
- Operate separate RPC, REST and indexing endpoints; keep signing keys off public services.
- Use a rate-limited faucet for valueless test assets only.
- Configure uptime, consensus, peer, disk, memory and RPC monitoring.
- Document backups, restore drills, incident contacts, upgrade windows and chain halt/restart procedures.
- Publish a clear warning that testnet tokens have no monetary value and must not be sold.

Acceptance: multiple independently operated validators remain healthy through planned fault tests; new users can obtain test assets and complete transactions; operators can recover from documented failures.

## Gate 3 — Testnet wallet integration

- Connect only to an explicitly selected testnet.
- Display chain ID and network name before signing.
- Preview recipient, asset, amount and fee before approval.
- Use reviewed wallet/key libraries; never transmit recovery phrases or private keys to a web server.
- Test wrong-network, malformed transaction, replay, insufficient fee, RPC outage and rejected signature cases.
- Make the testnet-only status visible in the wallet.

Acceptance: independent testers complete the documented test scenarios without real-value assets or custody.

## Gate 4 — Independent review

- Protocol and application security audit.
- Wallet and signing-flow review.
- Threat model and penetration testing.
- Legal/regulatory review for each intended jurisdiction.
- Operational readiness and incident-response exercise.
- Written go/no-go decision from the project owner and responsible reviewers.

Passing a testnet is not permission to launch a mainnet or issue real-value assets.

## Not included

This plan does not create a token sale, exchange, stablecoin, reserve, redemption promise, custody service, real-money payment processor or mainnet. Those require separate approved specifications and specialist review.
