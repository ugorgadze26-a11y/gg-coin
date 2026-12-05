# GG Coin — Technical Architecture

**Status:** revised planning baseline, not authorization to issue tokens or operate a financial service.

## Owner-approved direction

- **Network strategy:** start on an existing public blockchain; do not create a sovereign chain in the first release.
- **GG Pay:** intended as a utility asset, not a stablecoin or redeemable e-money token by default.
- **First target jurisdiction:** Norway.
- **Technical candidate for evaluation:** an Ethereum-compatible Layer 2. Arbitrum One is the leading candidate; Arbitrum Sepolia is the proposed test network. This is a recommendation, not a final network selection or deployment.

## Why an existing EVM Layer 2

An existing network avoids the cost and operational burden of launching a new validator set and maintaining a separate consensus system. An EVM-compatible network also provides established wallet support, Solidity tooling, explorers, RPC infrastructure and smart-contract testing workflows.

Arbitrum is the first candidate because its official documentation describes Arbitrum One as an Ethereum rollup, publishes Arbitrum Sepolia as its testnet, and provides public chain parameters and developer tooling. Before selecting it conclusively, compare at least one other established EVM L2 against fees, uptime, bridge risk, decentralization, upgrade governance, ecosystem fit and provider redundancy.

References:
- [Arbitrum chain information](https://docs.arbitrum.io/chain-info)
- [Arbitrum chains overview](https://developer.arbitrum.io/arbitrum-essentials/public-chains)
- [Arbitrum introduction](https://docs.arbitrum.io/get-started/arbitrum-introduction)

## Proposed product architecture

1. **Website:** static information and a clearly labelled local demo. No financial onboarding or key collection.
2. **GG Pay contract:** if legal and product review confirms that an on-chain token is needed, a narrowly scoped ERC-20-style utility token on the selected L2. No rebasing, algorithmic peg, reserve claim, redemption promise, yield or transfer tax in the initial design.
3. **Utility service:** the actual product or service for which the token provides access must be defined before token design. A token cannot be called a utility token merely because the project labels it that way.
4. **Wallet:** connect through established wallet providers; signing remains with the user's wallet. The project website must never collect seed phrases or private keys.
5. **Read-only infrastructure:** independent RPC providers, block explorer and optional indexer. No signing keys on RPC/indexer servers.
6. **GG Main:** deferred. It is not required for the first existing-chain testnet MVP. Do not promise staking or native gas utility for a token that does not exist.

## Network selection gate

Compare Arbitrum One, Base and another suitable EVM L2 using a documented scorecard:
- Ethereum settlement and data availability model.
- Sequencer decentralization, outage behavior and upgrade/admin controls.
- Published chain status, incident history and public RPC reliability.
- Wallet and developer-tool compatibility.
- Transaction fees under realistic use.
- Bridge design, withdrawal process and bridge risks.
- Availability of independent RPC, indexing and monitoring providers.
- Norwegian/EU compliance and supported service providers.

Do not deploy to mainnet until the scorecard is approved and the testnet gate is passed.

## Norway-first compliance boundary

Norway's Crypto Assets Act implementing MiCA has applied since 1 July 2025. Before any public offer, admission to trading or crypto-asset service, obtain a written Norwegian legal classification and determine whether a white paper, notification, CASP authorization or other financial-services permission is required.

A utility token under MiCA is narrowly defined by its function: its sole purpose must be to provide access to a good or service supplied by its issuer. Calling GG Pay a utility token does not settle its legal classification. If it is designed or marketed as a means of payment, promises redemption or references an official currency, a different analysis may apply.

Do not provide custody, exchange, execution, transfer services on behalf of clients, brokerage, advice or portfolio management unless the responsible entity has the required authorization or a clearly applicable exemption. Do not solicit Norwegian users or accept funds for a token before legal review.

Official starting points:
- [Finanstilsynet — MiCA / Crypto Assets Act](https://www.finanstilsynet.no/tema/kryptoeiendeler-mica/)
- [Finanstilsynet — CASP authorization](https://www.finanstilsynet.no/tema/kryptoeiendeler-mica/kryptoeiendelstjenesteytere-casp/)

## Delivery phases

### Phase 1 — Product and legal definition
- Define the real service GG Pay would unlock.
- Document why a token is necessary rather than ordinary account credits or direct payment.
- Obtain Norwegian counsel's classification of the proposed token and business activities.
- Decide whether a Norwegian legal entity is appropriate; do not assume that incorporation alone grants authorization.
- Approve token rights, transferability, supply, distribution and consumer disclosures.

### Phase 2 — Testnet-only proof of concept
- Use Arbitrum Sepolia only after confirming current chain parameters from official docs.
- Implement one minimal token contract only if Phase 1 approves a token.
- Use a standard audited token library; do not write custom token primitives.
- Add role separation, multisig-controlled administration and a documented pause/emergency policy only where justified.
- No sale, deposits, exchange listing, yield or real-value claims.
- Publish source, tests, deployment transaction and contract verification for the testnet prototype.

### Phase 3 — Wallet and service integration
- Connect an external wallet; never custody keys.
- Show the exact network, contract, token, recipient, amount and estimated fee before signing.
- Test wrong-network, malicious-token, insufficient-gas, RPC outage and failed-transaction paths.
- Build the issuer's actual utility service and verify token-gated access without promising monetary value.

### Phase 4 — Independent review
- Independent smart-contract audit and remediation.
- Front-end and wallet threat-model review.
- Norwegian legal and regulatory opinion.
- Privacy, AML/CFT and sanctions analysis where applicable.
- Incident response, monitoring and support readiness.
- Written owner go/no-go decision.

### Phase 5 — Separate launch decision
Mainnet deployment, public distribution, exchange listing, custody, payment processing and any real-money features each require their own approved scope and legal/technical gate. None is authorized by this document.

## Current non-goals

No custom L1, no Cosmos SDK chain in the initial release, no stablecoin, no fiat peg, no reserve or redemption claim, no public token sale, no exchange, no custodial wallet and no real-money payment processing.
