# GG Coin — EVM Layer 2 Network Selection Scorecard

**Status:** candidate shortlist only. No chain has been finally selected and no contract has been deployed.

## Shortlist

| Criterion | Arbitrum One | Base | Decision method |
|---|---|---|---|
| EVM compatibility | Documented | Verify against current official docs | Must support standard Solidity tooling and established wallets |
| Ethereum settlement / data availability | Arbitrum documents One as a Rollup settling to Ethereum | Verify current Base architecture documentation | Prefer transparent settlement and data availability guarantees |
| Test environment | Arbitrum Sepolia documented | Base Sepolia candidate; verify official parameters | Must have stable public testnet and faucet access |
| RPC redundancy | Multiple public and third-party providers documented | Verify providers and limits | Require at least two independent providers |
| Sequencer and upgrade controls | Review current governance/admin model | Review current governance/admin model | Document outage, censorship, upgrade and emergency risks |
| Bridge risk | Review canonical bridge and withdrawal process | Review canonical bridge and withdrawal process | No bridge in first prototype; document before any use |
| Fees and UX | Measure with a repeatable test workload | Measure with same workload | Compare median and tail fees, not marketing claims |
| Ecosystem and maintenance | Verify supported libraries and audit tooling | Verify supported libraries and audit tooling | Require active maintenance and independent tooling |
| Norway service compatibility | Depends on GG Coin legal model and service providers | Same | Legal review; chain choice does not remove MiCA duties |

## Preliminary recommendation

Use **Arbitrum Sepolia** as the first candidate test environment because its official documentation publishes the testnet chain parameters and ecosystem tooling. Keep **Base Sepolia** as the comparison candidate. Select the production chain only after the same contract and wallet test suite has been run on both and the security, governance, RPC, fee and bridge comparison has been documented.

Official Arbitrum references:
- https://docs.arbitrum.io/chain-info
- https://developer.arbitrum.io/arbitrum-essentials/public-chains

## Required experiment

1. Deploy a harmless test contract to each testnet using disposable test keys.
2. Run identical transfer and read-call workloads.
3. Measure transaction inclusion time, fee distribution, RPC reliability and failure handling over a defined observation window.
4. Test wallet connection, chain switching and wrong-network rejection.
5. Document the sequencer outage and bridge/withdrawal assumptions.
6. Do not use real funds, bridge real assets or publish a production token.

## Approval gate

The owner and technical reviewer must approve the scorecard before choosing the production chain. Norwegian legal counsel must separately review the business model; network selection does not determine whether GG Pay is a utility token or whether the project needs authorization.
