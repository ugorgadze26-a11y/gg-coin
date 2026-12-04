# GG Coin

GG Coin is an early-stage concept for a public Proof-of-Stake blockchain and digital payments ecosystem.

## What is in this repository

- Responsive concept website and project overview.
- Interactive **local-only demo profile** (display name only).
- Fictional GG Main and GG Pay sample balances.
- Local transfer simulation and activity history.
- GitHub Actions workflow for GitHub Pages deployment.
- Automated Node.js regression tests for wallet demo behavior and language switching.
- Planning documents: [technical architecture](docs/architecture.md) and [security/release checklist](docs/security-checklist.md).

## Important status and limitations

This is a front-end prototype, **not a live blockchain, exchange, payment service or investment product**. No real tokens or funds exist in this demo. The profile is not secure account authentication. Demo balances and activity are stored in the current browser only and can be cleared by the user. Transfers do not reach another person or move value.

Do not enter passwords, private keys, recovery phrases, bank details or personal financial information. No wallet connection or real-money functionality is implemented.

## Proposed technical direction

- Cosmos SDK application chain.
- CometBFT consensus engine.
- Proof of Stake validator model.
- Testnet-first development, followed by independent security and legal review.

## Deploy with GitHub Pages

1. Open the repository **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. The workflow at `.github/workflows/deploy.yml` deploys the static site after a push to `main`.
4. Check the **Actions** tab for a successful deployment. GitHub will show the published URL in Settings → Pages.

The first deployment may take a few minutes.