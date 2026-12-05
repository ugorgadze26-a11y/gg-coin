# GG Coin

GG Coin is an early-stage concept for a digital utility ecosystem.

## What is in this repository

- Responsive concept website and project overview.
- Interactive local-only demo profile and fictional GG Main / GG Pay balances.
- Local transfer simulation and activity history.
- Automated Node.js and browser regression tests.
- Planning documents:
  - [Technical architecture](docs/architecture.md)
  - [Owner decisions](docs/owner-decisions.md)
  - [Norway-first compliance workstream](docs/norway-compliance-workstream.md)
  - [Existing-chain testnet implementation backlog](docs/existing-chain-testnet-backlog.md)
  - [EVM L2 network selection scorecard](docs/network-selection-scorecard.md)
  - [Product definition and token-necessity gate](docs/product-definition-gate.md)
  - [Testnet readiness plan](docs/testnet-readiness-plan.md)
  - [Security/release checklist](docs/security-checklist.md)

## Confirmed project direction

- Start on an existing public blockchain, not a new Layer 1.
- GG Pay is an unapproved utility-token concept; its actual service and legal classification still need to be defined. The recommended next step is to validate a real service with ordinary account entitlements before deciding whether a token is needed.
- Norway is the first target market.
- Arbitrum One / Arbitrum Sepolia are candidate networks for evaluation, not a final selection or deployment decision.

## Important status and limitations

This is a front-end prototype, **not a live blockchain, exchange, payment service or investment product**. No real tokens or funds exist in this demo. The profile is not secure account authentication. Demo balances and activity are stored in the current browser only and can be cleared by the user. Transfers do not reach another person or move value.

Do not enter passwords, private keys, recovery phrases, bank details or personal financial information. No wallet connection or real-money functionality is implemented.

## Norway-first legal boundary

Norway's Crypto Assets Act implementing MiCA applies from 1 July 2025. Before a public offer, admission to trading or crypto-asset service, the project needs a written legal assessment of token classification, issuer duties and whether any CASP or other authorization is required. A token's label does not determine its legal classification.

Official information: https://www.finanstilsynet.no/tema/kryptoeiendeler-mica/

## Public deployment

The project owner has enabled GitHub Pages from the `main` branch and repository root. The public website is a concept preview only. Do not publish secrets, credentials, private keys, recovery phrases or personal financial information in this repository.

The published site does not provide a live blockchain, token, wallet custody or payment service.
