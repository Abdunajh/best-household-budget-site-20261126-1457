# Hearth & Ledger — Household Budget Site

[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/abdunajh/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/abdunajh/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

An original, working household budget site that runs entirely offline in a
browser, on desktop and on a phone. No network requests, no framework, no
build step — plain HTML, CSS and JavaScript under `app/`.

## What it does

- **Dashboard** — income, spending, balance and budget left for November 2026, a spending donut, budget bars and the latest transactions.
- **Transactions** — every dollar in and out, with a working add form (type, category, date, amount, note) and delete on each row.
- **Budgets** — a monthly limit per category with progress bars and over-budget warnings; limits are editable in place.
- **Reports** — spending by category (donut + table), spending by week, and the biggest category at a glance.
- **Goals** — savings goals with progress bars; add money to a goal and watch it move.

All figures are saved in the browser's local storage, so edits survive a
reload and nothing is sent anywhere. The first visit opens with a realistic
sample month for one household.

## Run it

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

Or open `app/index.html` directly in a browser. To build the hand-in:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` into the output directory and
writes `dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts`.

## Layout

- `app/index.html` — page shell, navigation, footer
- `app/style.css` — design system and responsive layout
- `app/data.js` — sample month, categories, budgets, goals
- `app/store.js` — state, local storage, totals and budget status
- `app/format.js` — money and date formatting
- `app/charts.js` — SVG donut and weekly bars
- `app/views.js` — one renderer per page
- `app/router.js` — hash routing
- `app/main.js` — bootstrap and control wiring
- `main.ts` — entrypoint program
- `serve.ts` — local static server (testing only)

## License

MIT
