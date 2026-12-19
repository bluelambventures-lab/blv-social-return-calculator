<p align="center">
  <img src="docs/assets/blv-lamb-256.png" alt="Blue Lamb Ventures" width="120">
</p>

<h1 align="center">Blue Lamb Ventures · Social Return on Power Calculator</h1>
<p align="center"><b>Technology • Capital • Community</b></p>

This is an interactive calculator for the **Social Return on Power (SRP)**, the hybrid impact metric proposed in the **California Housing Ecosystem Report 2026** (chapter 5, Pillar III · Sectoral data).

Community lenders usually report *leverage*: every $1 invested brings in $4 of other capital. That counts dollars, not whether households stay housed or communities gain power. SRP adds lifetime household value and avoided public costs to the leverage. It then discounts the total by a **power factor** that falls sharply when flexible capital, community engagement or sectoral data is missing.

```
SRP = (L + V + A) ÷ I × P
V   = households stably housed × annual benefit per household ÷ unplanned exit rate
P   = ∛(C × E × D)
```

| Term | Meaning |
|---|---|
| I | Catalytic investment: public and philanthropic dollars put in |
| L | Capital leveraged: private, public and bank capital that investment brings in |
| V | Lifetime household value |
| A | Avoided public costs: shelter, emergency room, justice system and displacement |
| C, E, D | Lever scores from 0 to 1 for flexible capital, community engagement and sectoral data |
| F | Federal dependence ratio: the share of capital that would stop if federal funds paused (reported beside SRP) |

**Open the calculator:** `docs/index.html`. Open the file directly or run `npm run serve`. To host it, turn on GitHub Pages from `/docs`. On a private repository, Pages needs a paid GitHub plan.

> *Illustrative tool by Blue Lamb Ventures. Example programs are [SYNTHETIC / ILLUSTRATIVE DATA]; data aggregated/anonymized to protect client privacy.*

---

## Privacy shield

- **Nothing leaves the browser.** The page makes no network calls with what you type. A scenario is shared through the link's `#` fragment, which browsers do not send to servers.
- **Synthetic examples.** The four example programs are composites built for illustration. They are not real organizations, funds or deals. The first one reproduces the report's own worked example: $1M catalytic, $4M leveraged, C 0.9, E 0.8, D 0.7, which gives 5.6×.
- **Totals only.** To score a real program, keep household-level records inside your own systems and enter only the totals.
- **Gitignored by default.** `.env` files and any `data/client/` or `data/private/` folder are ignored.

## What it shows

- Headline tiles for SRP, the raw return, the power factor, the leverage lens and federal dependence.
- A plain-language reading that follows the report's guidance. A high raw return with a low P means capital is moving without community or data, and a high P means durable, community-owned impact. The reading also names the weakest lever and shows how far raising it would lift SRP.
- **Where the return comes from:** a stacked bar of V, L and A per $1, with the SRP marked after the power factor.
- **Same dollars, different power:** the raw return against SRP for every example program and yours, with the 3× venture benchmark. A table view is included.

## Repository layout

```
blv-social-return-calculator/
├── docs/                ← the published site (GitHub Pages from /docs)
│   ├── index.html       ← the calculator (no build step, no dependencies)
│   ├── srp.js           ← the formula, shared by the page and the tests
│   └── assets/          ← Blue Lamb Ventures logos
├── test/srp.test.js     ← checks the formula against the report's worked example
└── package.json         ← npm test, npm run serve
```

## Tests

```bash
npm test     # Node 18+, no installs needed
```

## Status

SRP is a **proposed metric, still being tested, not a finished standard**. Over the next year Blue Lamb Ventures will score California initiatives on each lever and compare their results. The lever rubrics in the calculator are working definitions and will be refined from that work.

## Branding

Chart colors come from the Blue Lamb Ventures palette, adjusted until they passed a colorblind-safety and contrast check on both the light and dark surfaces:

| Series | Light | Dark |
|---|---|---|
| V · Lifetime household value | `#2a5fa0` | `#709EDA` |
| L · Capital leveraged | `#6D8C2E` | `#8aab3c` |
| A · Avoided public costs | `#2490b0` | `#2f9fc0` |

---

<p align="center"><sub>Powered by Blue Lamb Ventures | Technology • Capital • Community</sub></p>
