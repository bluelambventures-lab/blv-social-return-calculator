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

With a horizon cap *T* or a discount rate *r*, V sums year by year: H × B × Σₜ (1 − x)ᵗ⁻¹ ÷ (1 + r)ᵗ. With no cap and r = 0, that sum equals H × B ÷ x, the report's formula, because a household that stays with probability 1 − x each year is housed for 1 ÷ x years on average.

**Open the calculator:** `docs/index.html`. Open the file directly or run `npm run serve`. To host it, turn on GitHub Pages from `/docs`. On a private repository, Pages needs a paid GitHub plan.

> *Illustrative tool by Blue Lamb Ventures. Example programs are [SYNTHETIC / ILLUSTRATIVE DATA]; data aggregated/anonymized to protect client privacy.*

---

## Privacy shield

- **Nothing leaves the browser.** The page makes no network calls with what you type. A scenario is shared through the link's `#` fragment, which browsers do not send to servers.
- **Synthetic examples.** The four example programs are composites built for illustration. They are not real organizations, funds or deals. The first one reproduces the report's own worked example: $1M catalytic, $4M leveraged, C 0.9, E 0.8, D 0.7, which gives 5.6×.
- **Totals only.** To score a real program, keep household-level records inside your own systems and enter only the totals.
- **Gitignored by default.** `.env` files and any `data/client/` or `data/private/` folder are ignored.

## What it shows

The page reads top to bottom, and both parts share the same inputs.

**Plain-language calculator (top)**
- Four example programs to start from.
- Three steps in everyday words: *The money*, *The people* and *How it's run*. The three levers are picked from described levels (for example "Consulted", "Paid advisors", "Shared decisions" or "Community-owned"), not set with bare 0–1 sliders.
- Every number can be typed: dollars, households, exit rate and the federal dependence share. The federal share runs a live stress test (how much of the money would stop in a federal pause, with a low / moderate / high risk label); like the report, it sits beside the SRP and does not change it.
- Steps 1 and 2 show live readouts under their inputs: other money per $1, and the families' stability and public-cost value per $1 with the arithmetic behind it. Picking a card in step 3 updates a live readout right there (for example "80% of the value is kept"), and a floating bar shows the current answer while you work through the steps.
- The answer as a sentence: "Every $1 of catalytic money creates about $5.57 of lasting value." The sentence also explains what the $1 adds up to before the adjustment, which area is weakest, and what a standard leverage report would say.
- A before/after bar that keeps *other money brought in* separate from value created, plus the single change that would lift the result most.
- A comparison of every example program against the $3 venture benchmark.

**For analysts (below)**
- The formula and every term with its current value.
- Assumptions the report leaves implicit: **years of benefit counted** (no cap by default), a **discount rate** (0% by default) and a switch to **leave leveraged capital out** of the return. The defaults reproduce the report's method exactly. Results show these assumptions beside the report method.
- Exact lever scores, dragged or typed, for fine-tuning the picks above.
- **Which inputs matter most:** a sensitivity chart (dollars and households ±20%, lever scores ±0.1).
- A table of all the examples.

## Repository layout

```
blv-social-return-calculator/
├── docs/                ← the published site (GitHub Pages from /docs)
│   ├── index.html       ← the calculator (no build step, no dependencies)
│   ├── srp.js           ← the formula, shared by the page and the tests
│   └── assets/          ← Blue Lamb Ventures logos
├── test/srp.test.js     ← checks the formula against the report's worked example, plus horizon, discount and sensitivity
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
