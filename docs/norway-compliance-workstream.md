# GG Coin — Norway-first Legal and Compliance Workstream

**Status:** issue-spotting and project planning only; not legal advice and not a determination that GG Pay is lawful or exempt.

## Confirmed project assumptions

- First intended market: Norway.
- Network approach: existing public network, likely an EVM Layer 2.
- GG Pay concept: utility asset.
- No stablecoin, fiat peg, reserve or redemption promise is intended at this stage.
- No CASP services, custody, exchange or payment processing are approved.

## Regulatory starting point

Finanstilsynet states that Norway's Crypto Assets Act implementing MiCA applies from 1 July 2025. MiCA governs crypto-asset issuance, public offers, admission to trading and crypto-asset services.

A CASP generally needs authorization under MiCA Article 63, or a qualifying financial institution may use the notification route under Article 60. Services such as custody, exchange, execution, transfer services on behalf of clients, advice and portfolio management can trigger the CASP regime.

MiCA's utility-token concept is narrow: the sole purpose must be to provide access to a good or service supplied by the issuer. A token that is mainly designed as a payment instrument, or whose terms create redemption or value-stability claims, needs separate classification analysis. A label in marketing or code does not decide the legal result.

Official references:
- [Finanstilsynet — Crypto Assets Act / MiCA](https://www.finanstilsynet.no/tema/kryptoeiendeler-mica/)
- [Finanstilsynet — CASP authorization and services](https://www.finanstilsynet.no/tema/kryptoeiendeler-mica/kryptoeiendelstjenesteytere-casp/)
- [Finanstilsynet — MiCA classification guidelines](https://www.finanstilsynet.no/nyhetsarkiv/nyheter/2025/retningslinjer-fra-esma-om-kryptoeiendeler-mica/)

## Questions for Norwegian counsel

1. What exact right or service does GG Pay provide access to?
2. Is the token genuinely a utility token under MiCA, or does its design/marketing make it another crypto-asset, an EMT, an ART or a financial instrument?
3. Does making the token transferable, tradable or available to the public change the white-paper, notification or other issuer obligations?
4. Which planned activities constitute a crypto-asset service, and which entity would perform them?
5. Would a wallet integration, token transfer interface, hosted wallet, fiat on/off-ramp, exchange or order-routing feature trigger CASP authorization?
6. What AML/CFT, sanctions, travel-rule, consumer-protection, privacy and record-keeping obligations apply to the chosen operating model?
7. Which Norwegian entity, governance, capital, management and operational requirements apply?
8. Are any restrictions needed for users outside Norway?

## Safe product boundary before legal sign-off

Allowed project work:
- Static concept website and local fictional-balance demo.
- Non-custodial wallet UX prototypes without real funds.
- Local contract development and testnet testing with valueless test assets.
- Technical documentation and private legal review.

Do not:
- Sell or distribute tokens to the public.
- Promise a price, profit, stable value, redemption or guaranteed liquidity.
- Hold user funds, keys or recovery phrases.
- Operate an exchange, broker, payment processor or transfer service on behalf of users.
- Market the product as approved, licensed or regulator-endorsed.
- Onboard Norwegian customers to regulated crypto services before required permissions are in place.

## Launch gates

- [ ] Written Norwegian legal opinion on token classification and issuer obligations.
- [ ] Written activity map identifying whether any CASP authorization or other permission is required.
- [ ] Entity and management structure approved.
- [ ] White paper / notification / disclosure obligations resolved.
- [ ] AML/CFT, sanctions, privacy and consumer-protection requirements mapped.
- [ ] Smart-contract and wallet security review completed.
- [ ] Project owner approves the exact launch scope in writing.
