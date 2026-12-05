# GG Coin — Existing-Chain Testnet Implementation Backlog

**Target:** prove the product on an existing EVM network without real-value assets. Arbitrum Sepolia is the proposed first test environment, subject to a final network comparison and current official parameter verification.

## Milestone A — Repository foundation

- [ ] Add a dedicated contracts workspace (Foundry or Hardhat; choose one after a reproducibility check).
- [ ] Pin compiler, dependencies and package versions.
- [ ] Add formatting, static analysis and unit-test CI.
- [ ] Add a deployment script that refuses non-testnet chain IDs by default.
- [ ] Keep deployment keys out of repository and CI logs; use disposable test keys only.
- [ ] Add a threat model and dependency inventory.

## Milestone B — Token necessity and specification

Blocked until the real issuer service and Norwegian legal classification are documented:
- [ ] Describe the issuer's good/service that the token unlocks.
- [ ] Explain why a token is necessary instead of ordinary account entitlements.
- [ ] Define token rights and limitations in plain language.
- [ ] Define supply and allocation only after the product/legal review.
- [ ] Confirm transferability and whether transfers are needed for the service.
- [ ] Do not add staking, yield, burn, mint, tax, blacklist or upgrade features by default.

## Milestone C — Minimal testnet contract

Only after Milestone B approval:
- [ ] Use a maintained, audited standard implementation/library.
- [ ] Keep permissions minimal and explicit.
- [ ] Test zero address, unauthorized mint, supply bounds, transfer behavior, decimals and event emission.
- [ ] Add invariant/fuzz tests for supply conservation and access rules.
- [ ] Test deployment, verification and recovery from a clean checkout.
- [ ] Publish testnet contract address with a clear no-value warning.

## Milestone D — Wallet integration

- [ ] Use external wallet signing; no seed phrase/private key input in GG Coin website.
- [ ] Confirm chain ID and contract address before any transaction.
- [ ] Display recipient, asset, amount and fee before signing.
- [ ] Test rejected signatures, wrong network, RPC failures and insufficient gas.
- [ ] Do not use real deposits, bridges, swaps or fiat ramps in the prototype.

## Milestone E — Release gate

- [ ] Independent contract audit and remediation.
- [ ] Norwegian legal opinion and regulatory permissions confirmed.
- [ ] Privacy/security review and incident-response runbook.
- [ ] Project owner approves release scope.
- [ ] Mainnet remains disabled until all applicable gates are complete.
