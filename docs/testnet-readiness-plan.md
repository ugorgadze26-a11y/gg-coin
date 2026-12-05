# GG Coin — Existing EVM Testnet Readiness Plan

**Status:** planning only. No contract is deployed and no live chain integration is enabled.

## Goal

Build a reproducible, testnet-only proof of concept on an existing EVM network. The purpose is to validate contract behavior and wallet interaction with valueless test assets, not to launch a token or financial service.

## Current direction

- Use an existing public EVM-compatible network; do not build a new Layer 1.
- Arbitrum Sepolia is the leading testnet candidate.
- Base Sepolia remains a comparison candidate.
- No production network has been finally selected.
- GG Pay's actual issuer service and legal classification are unresolved.
- A token may prove unnecessary; ordinary account entitlements or non-transferable credits must be compared first.
- GG Main remains deferred.

## Gate 0 — Product and legal approval

Required before writing a token contract:
- Define the actual good or service supplied by the issuer.
- Explain why an on-chain transferable token is necessary instead of ordinary account access or credits.
- Define the intended token rights, transferability and user journey in plain language.
- Obtain a written Norwegian legal assessment of token classification, issuer obligations and the proposed activities.
- Decide whether a token is needed at all.

**Stop condition:** if there is no real issuer service or the legal assessment is incomplete, do not implement or deploy a token contract. Continue only with the website and local demo.

## Gate 1 — Reproducible EVM development workspace

Only after Gate 0:
- Choose Foundry or Hardhat after a clean-checkout reproducibility comparison.
- Pin Solidity compiler, toolchain and dependency versions.
- Use a maintained standard token implementation; do not write custom token primitives.
- Add formatting, static analysis, unit tests and CI.
- Add a threat model, dependency inventory and secret-scanning checks.
- Ensure deployment scripts reject every chain ID except explicitly approved testnet IDs by default.
- Use disposable test keys only; never store private keys or recovery phrases in the repository or CI logs.

Acceptance: a clean checkout installs pinned dependencies, compiles and runs all tests with documented commands.

## Gate 2 — Network comparison and testnet deployment

Before deployment:
- Verify current chain IDs, RPC endpoints and explorer URLs from each network's official documentation.
- Compare Arbitrum Sepolia and Base Sepolia using the same contract and workload.
- Check RPC redundancy, wallet support, transaction inclusion, fee behavior, sequencer/outage assumptions and explorer verification.
- Use testnet faucets only for valueless test assets.
- Publish the selected testnet, contract source, source commit and verified address only after tests pass.
- Clearly label all test tokens as having no monetary value.

Acceptance: the same test suite passes on the selected testnet and a second reviewer can reproduce deployment from a clean checkout.

## Gate 3 — Contract and wallet behavior

If a contract is approved:
- Keep contract scope minimal and permissions explicit.
- Test zero-address handling, unauthorized actions, supply bounds, decimals, transfer behavior and event emission.
- Add invariant/fuzz tests for supply conservation and any token-gated access rule.
- Use external wallet signing; never collect seed phrases or private keys.
- Display network, contract, recipient, asset, amount and estimated fee before wallet approval.
- Test rejected signatures, wrong network, insufficient gas, RPC outage and failed transactions.
- Do not implement real deposits, withdrawals, swaps, bridges or fiat ramps.

Acceptance: independent testers can reproduce the documented test scenarios without real-value assets or custody.

## Gate 4 — Independent review

Before any public testnet program or real-user trial:
- Independent smart-contract review and remediation.
- Front-end and wallet threat-model review.
- Norwegian legal review of the actual business model and communications.
- Privacy, AML/CFT, sanctions and consumer-protection analysis where applicable.
- Incident response, monitoring and support readiness.
- Written approval of the precise test scope.

## Gate 5 — Separate production decision

A mainnet deployment, public token offer, exchange listing, custody, payment processing or other real-value feature requires its own approved scope, legal assessment, security review and explicit owner go/no-go decision. Passing a testnet is not permission to launch.

## Explicitly out of scope

No custom L1, Cosmos SDK/CometBFT chain, stablecoin, fiat peg, reserve or redemption promise, yield, public token sale, exchange, custodial wallet, real-money payment processing or mainnet deployment is included in this plan.
