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

## Public deployment

The repository is currently private. Publishing with GitHub Pages can make the concept website publicly accessible, so deployment is intentionally disabled until the project owner approves a public release.

To enable a public static-site deployment:

1. Confirm that the website content is approved for public access.
2. In repository **Settings → Pages**, choose **GitHub Actions** as the build and deployment source.
3. In **Settings → Secrets and variables → Actions → Variables**, create the repository variable `ENABLE_GITHUB_PAGES` with the value `true`.
4. Push to `main` or manually run the deployment workflow.
5. Check the **Actions** tab and **Settings → Pages** for the deployment result and URL.

The published site remains a concept preview. It does not provide a live blockchain, token, wallet custody or payment service.