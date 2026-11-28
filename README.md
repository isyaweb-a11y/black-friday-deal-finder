[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/isyaweb-a11y/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/isyaweb-a11y/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

# Bargain Beacon — Black Friday deals, checked

A static Black Friday deal finder for [black-friday-deal-finder-01](https://make.fun/bounty/black-friday-deal-finder-01): **34 real deals** from 9 stores, each with its product, store, store link, sale price, usual price, discount, check time and source — plus an honest verdict on whether it is really a deal.

## What makes it a finder, not a list

- **Search and filters that work**: live search, category chips, store filter, minimum-discount filter, sort (best deals first / biggest discount / lowest price / highest price), and a "new lows only" toggle.
- **An honest verdict on every deal**: NEW LOW (the lowest price the sources have tracked), STRONG DEAL, SOLID DEAL, or ROUTINE SALE — each with the evidence behind it. Two deals on this board are routine sales, and the site says so.
- **Same product, other stores**: deal pages compare the verified price of the same product across stores (AirPods Pro 3: Amazon $149 vs Best Buy $179.99; Switch 2 bundle: the same $499.99 everywhere).
- **Checked, not copied**: every price was read on 28 November 2026 in a deals source that names the store (Tom's Guide live blogs, Best Buy's Black Friday release, Walmart's Top Brands page, 9to5Toys, The Verge, Wirecutter, TechRadar, DealNews, Hunt4Freebies). The check time and source sit on every card and every detail page.
- **Phone layout**: single-column grid, stacked filters, readable type.
- **Fast**: static files, no framework, no network requests at all — the whole first load is a few small local files.

## Run it

```sh
# serve app/ with any static server, e.g.
python3 -m http.server 8080 --directory app
# then open http://localhost:8080
```

## Hand it in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json` with the kit's `vendor/makefun-frontend.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `app/index.html` — the shell
- `app/style.css` — Bargain Beacon's own look
- `app/deals.js` — the 34 checked deals
- `app/format.js` — money, discount and time formatting
- `app/cards.js` — the deal grid
- `app/detail.js` — the deal detail page and cross-store comparison
- `app/filters.js` — search, filter and sort state
- `app/main.js` — the router and control wiring
- `main.ts` — the hand-in program
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged
