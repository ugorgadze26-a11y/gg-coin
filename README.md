# GG Coin

GG Coin is an early-stage concept for a public Proof-of-Stake blockchain and digital payments ecosystem.

## What is in this repository

- Responsive concept website and project overview.
- Interactive **local-only demo profile** (display name only).
- Fictional GG Main and GG Pay sample balances.
- Local transfer simulation and activity history.
- GitHub Actions workflow for GitHub Pages deployment.
- Automated Node.js regression tests for wallet demo behavior and language switching.
- Planning documents: [technical architecture](docs/architecture.md), [owner decisions](docs/owner-decisions.md), [testnet readiness plan](docs/testnet-readiness-plan.md) and [security/release checklist](docs/security-checklist.md).

## Important status and limitations

This is a front-end prototype, **not a live blockchain, exchange, payment service or investment product**. No real tokens or funds exist in this demo. The profile is not secure account authentication. Demo balances and activity are stored in the current browser only and can be cleared by the user. Transfers do not reach another person or move value.

Do not enter passwords, private keys, recovery phrases, bank details or personal financial information. No wallet connection or real-money functionality is implemented.

## Proposed technical direction

- Cosmos SDK application chain.
- CometBFT consensus engine.
- Proof of Stake validator model.
- Testnet-first development, followed by independent security and legal review.

## Public deployment

The project owner has enabled GitHub Pages from the `main` branch and repository root. The public website is a concept preview only. Do not publish secrets, credentials, private keys, recovery phrases or personal financial information in this repository.

The repository also contains an optional GitHub Actions Pages workflow. It is gated by the repository variable `ENABLE_GITHUB_PAGES=true`; do not switch the Pages publishing source to GitHub Actions unless that variable and workflow permissions have been reviewed.

The published site does not provide a live blockchain, token, wallet custody or payment service.