/*
 * Blue Lamb Ventures · Social Return on Power (SRP)
 * Technology • Capital • Community
 *
 * The proposed metric from the California Housing Ecosystem Report 2026, chapter 5:
 *
 *   SRP = (L + V + A) / I × P
 *   V   = households stably housed × annual benefit per household ÷ unplanned exit rate
 *   P   = ∛(C × E × D)            (geometric mean of the three levers, each 0 to 1)
 *
 *   I  catalytic investment (public and philanthropic dollars put in)
 *   L  capital leveraged (private, public and bank capital it brings in)
 *   A  avoided public costs (shelter, emergency room, justice system, displacement)
 *   C  flexible capital score     E  community engagement score     D  sectoral data score
 *
 * Analyst options (all default to the report's method):
 *   horizon        years of benefit counted; 0 = no cap (the report's ÷ exit rate)
 *   discount       annual discount rate, %; 0 = undiscounted (the report's method)
 *   countLeverage  include L in the return; true in the report
 *
 * With no cap and no discount, the year-by-year sum below equals B × H ÷ exit rate
 * exactly, because a household that stays with probability (1 − x) each year is
 * housed for 1 ÷ x years on average.
 *
 * Works in the browser (window.SRP) and in Node (require).
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.SRP = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const clamp01 = (v) => Math.min(1, Math.max(0, v));
  const DEFAULTS = { horizon: 0, discount: 0, countLeverage: true };

  /**
   * Lifetime household value. exitRatePct and discountPct are percents a year.
   * Year t (1-based) counts the households still housed, (1 − x)^(t−1), discounted by (1 + r)^t.
   * The report's undiscounted formula treats benefits as arriving without delay, so with
   * r = 0 the timing convention does not matter.
   */
  function lifetimeValue(households, annualBenefit, exitRatePct, horizon = 0, discountPct = 0) {
    if (!(exitRatePct > 0)) throw new RangeError("exit rate must be above 0%");
    const x = exitRatePct / 100, r = discountPct / 100, yearly = households * annualBenefit;
    const stay = 1 - x, q = stay / (1 + r);          // ratio between successive years
    const first = r === 0 ? 1 : 1 / (1 + r);         // year-1 factor
    if (!(horizon > 0)) return yearly * first / (1 - q);            // infinite geometric sum
    return yearly * first * (q === 1 ? horizon : (1 - Math.pow(q, horizon)) / (1 - q));
  }

  /** Power factor: the geometric mean of the three lever scores. */
  function powerFactor(C, E, D) {
    return Math.cbrt(clamp01(C) * clamp01(E) * clamp01(D));
  }

  /**
   * Everything the calculator shows, from one set of inputs.
   * p = { I, L, H, B, X, A, C, E, D, F }  (H households, B annual benefit,
   * X exit rate %, F federal dependence ratio %); opts as in DEFAULTS.
   */
  function calc(p, opts = {}) {
    const o = { ...DEFAULTS, ...opts };
    if (!(p.I > 0)) throw new RangeError("catalytic investment must be above 0");
    const V = lifetimeValue(p.H, p.B, p.X, o.horizon, o.discount);
    const P = powerFactor(p.C, p.E, p.D);
    const Lc = o.countLeverage ? p.L : 0;
    const raw = (Lc + V + p.A) / p.I;
    return {
      V, P, raw, srp: raw * P, lev: p.L / p.I, fed: p.F,
      perDollar: { L: Lc / p.I, V: V / p.I, A: p.A / p.I },
      avgStay: 100 / p.X,
    };
  }

  /** The lowest-scoring lever, which is the one that lifts P most when raised. */
  function weakestLever(p) {
    return [["C", p.C], ["E", p.E], ["D", p.D]].sort((a, b) => a[1] - b[1])[0];
  }

  /** How to read the pair of numbers, following the report's guidance. */
  function reading(r) {
    if (r.P < 0.5 && r.raw >= 4) return "capital-without-power";
    if (r.P >= 0.75) return "durable";
    return "partial";
  }

  /**
   * One-at-a-time sensitivity: SRP when each input moves down and up.
   * Dollar and household inputs move ±20%, lever scores ±0.1, the exit rate ±20%.
   * Returns rows sorted by swing, largest first.
   */
  function sensitivity(p, opts = {}) {
    const base = calc(p, opts).srp;
    const specs = [
      ["I", "Catalytic investment", 0.2, "pct"], ["L", "Other capital brought in", 0.2, "pct"],
      ["H", "Households housed", 0.2, "pct"], ["B", "Yearly benefit per household", 0.2, "pct"],
      ["X", "Unplanned exit rate", 0.2, "pct"], ["A", "Public costs avoided", 0.2, "pct"],
      ["C", "Flexible capital score", 0.1, "abs"], ["E", "Community engagement score", 0.1, "abs"],
      ["D", "Sectoral data score", 0.1, "abs"],
    ];
    return specs.map(([k, name, d, kind]) => {
      const move = (s) => {
        const q = { ...p };
        q[k] = kind === "pct" ? p[k] * (1 + s * d) : clamp01(p[k] + s * d);
        if (k === "X") q[k] = Math.max(q[k], 0.5);
        if (k === "I") q[k] = Math.max(q[k], 1);
        return calc(q, opts).srp;
      };
      const lo = move(-1), hi = move(1);
      return { key: k, name, step: kind === "pct" ? "±20%" : "±0.1", lo, hi, swing: Math.abs(hi - lo), base };
    }).sort((a, b) => b.swing - a.swing);
  }

  return { DEFAULTS, lifetimeValue, powerFactor, calc, weakestLever, reading, sensitivity };
});
