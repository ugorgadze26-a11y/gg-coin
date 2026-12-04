# GG Coin — Technical Architecture (Proposal)

**Status:** planning document only. This is not an implementation specification or authorization to issue assets.

## Current repository state

The repository contains a static concept website and a browser-local wallet demonstration. The demo has fictional balances, stores its state in the visitor's browser, and does not connect to a blockchain, another wallet, an exchange, or a payment provider.

The proposed direction currently described by the project is a Cosmos SDK application chain using CometBFT consensus and Proof of Stake. This direction still requires a technical design review before implementation.

## Proposed high-level components

1. **Public website** — static project information, documentation, status and links to official network resources.
2. **Blockchain application** — a Cosmos SDK chain, if the architecture review confirms this choice.
3. **Consensus and validator layer** — CometBFT and a documented Proof-of-Stake validator model.
4. **GG Main** — proposed native chain asset for fees and staking. Supply, denomination, decimals, issuance, inflation and distribution are undecided.
5. **GG Pay** — proposed payment asset. Its purpose, transfer rules, supply model, backing (if any), redemption rights (if any), and legal classification are undecided.
6. **Wallet** — a separate client that connects to a selected network, displays chain identity, previews transactions and requests local signing.
7. **Read-only services** — optional public RPC, REST and indexing services. These must not hold user signing keys.

## Decisions required before building a live chain

The project owner and qualified technical, security and legal reviewers must approve:

- Whether GG Coin should operate its own chain or use an existing chain.
- Chain ID, address prefix, native denomination and decimal precision.
- GG Main supply, issuance, staking rewards, validator requirements and slashing rules.
- GG Pay supply and whether it is intended to be fixed, algorithmic, redeemable or backed. No backing or price stability is implied by the current concept.
- Transaction fees, governance powers, upgrade policy and treasury controls.
- Token distribution, vesting, allocations and any sale or public distribution.
- Geographic availability, legal entity, consumer disclosures and applicable regulatory obligations.
- Validator decentralization targets, RPC availability, monitoring, backups and incident response.

These are explicit blockers, not values to guess in code.

## Wallet security principles

- Never request seed phrases, private keys, exchange credentials or bank details on the concept website.
- Never store signing keys or recovery phrases in localStorage, sessionStorage, analytics, logs or a server.
- Use established, reviewed wallet/key-management libraries and signing standards rather than custom cryptography.
- Show the network name and chain ID before signing; protect users against wrong-network and malicious-transaction prompts.
- Display recipient, asset, amount and fee clearly before a user approves a transaction.
- Keep the first network integration testnet-only and use test assets with no monetary value.
- Add independent security review before any real-value use.

## Delivery phases

### Phase 0 — Concept and local demo
Complete the static site, language switching, responsive behavior, local demo safeguards and automated tests. Clearly label all balances and transfers as fictional.

### Phase 1 — Protocol specification
Write and review the chain and asset specification. No live token issuance in this phase.

### Phase 2 — Private development network
Build reproducible local development tooling, genesis configuration, validator setup and automated protocol tests. Use test assets only.

### Phase 3 — Public testnet
Publish chain parameters, explorer/RPC endpoints, faucet rules, validator instructions, monitoring and incident contacts. Run adversarial testing.

### Phase 4 — Wallet testnet integration
Connect a wallet to the testnet only. Verify network identity, signing, fee estimation, transaction simulation, error handling and recovery UX.

### Phase 5 — Independent review and launch decision
Complete external security review, legal review, operational readiness and a documented go/no-go decision. Mainnet and real-value functionality remain disabled until all gates are approved.

## Current non-goals

The current repository must not be presented as a live cryptocurrency, investment, exchange, bank, stablecoin, payment service or production wallet. Do not add real-money deposits, withdrawals, swaps, custody or token-sale flows to the local demo.
