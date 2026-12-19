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
 * Works in the browser (window.SRP) and in Node (require / import).
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.SRP = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const clamp01 = (v) => Math.min(1, Math.max(0, v));

  /** Lifetime household value. exitRatePct is a percent a year, e.g. 10 for 10%. */
  function lifetimeValue(households, annualBenefit, exitRatePct) {
    if (!(exitRatePct > 0)) throw new RangeError("exit rate must be above 0%");
    return (households * annualBenefit) / (exitRatePct / 100);
  }

  /** Power factor: the geometric mean of the three lever scores. */
  function powerFactor(C, E, D) {
    return Math.cbrt(clamp01(C) * clamp01(E) * clamp01(D));
  }

  /**
   * Everything the calculator shows, from one set of inputs.
   * p = { I, L, H, B, X, A, C, E, D, F }  (H households, B annual benefit,
   * X exit rate %, F federal dependence ratio %)
   */
  function calc(p) {
    if (!(p.I > 0)) throw new RangeError("catalytic investment must be above 0");
    const V = lifetimeValue(p.H, p.B, p.X);
    const P = powerFactor(p.C, p.E, p.D);
    const raw = (p.L + V + p.A) / p.I;
    return { V, P, raw, srp: raw * P, lev: p.L / p.I, fed: p.F };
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

  return { lifetimeValue, powerFactor, calc, weakestLever, reading };
});
