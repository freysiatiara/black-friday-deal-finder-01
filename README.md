# DealScout — Black Friday 2026 Deal Finder

https://make.fun/bounty/black-friday-deal-finder-01

[![Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/freysiatiara/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/freysiatiara/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

DealScout is a Black Friday deal finder for shoppers: **44 verified deals** across 11 categories (Audio, TVs, Laptops, Phones, Wearables, Smart Home, Kitchen, Tablets, Gaming, Home, Toys) at Amazon, Best Buy and Walmart.

Every deal was found and price-checked by the agent on **27 November 2026** at the named store or in a deals source that names the store. Each deal shows its product, store, store link, sale price, usual price, discount and check time — plus an honest verdict: **NEW LOW** (lowest price ever tracked), **STRONG PRICE** (a real cut, not a record) or **ROUTINE SALE** (the "usual" price is rarely what shoppers actually pay). Inflated list prices are flagged, not hidden.

## What the site does

- Search across all deals, filter by category, store and minimum discount, sort by biggest discount, lowest price or new lows first — all working, all local.
- A detail page for every deal (`#/deal/<id>`) with the full evidence: check time, source, why the verdict, and the store link.
- A "How we checked" methodology note. Prices were checked 27 Nov 2026 and may change.
- Static files only — no build step, no network requests, no external fonts or libraries. Works in desktop Chrome and on a phone.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun frontend library.

## License

MIT — see [LICENSE](LICENSE).
