// Run with: npm test   (Node 18+, no dependencies)
const test = require("node:test");
const assert = require("node:assert/strict");
const SRP = require("../docs/srp.js");

const close = (a, b, eps = 0.01) => assert.ok(Math.abs(a - b) < eps, `${a} ≉ ${b}`);
const REPORT = { I: 1e6, L: 4e6, H: 40, B: 5000, X: 10, A: 1e6, C: 0.9, E: 0.8, D: 0.7, F: 30 };

test("reproduces the report's worked example (chapter 5)", () => {
  // $1M in, $4M leveraged, $2M household value, $1M avoided costs; C .9, E .8, D .7
  const r = SRP.calc(REPORT);
  close(r.V, 2e6, 1e-3);
  close(r.raw, 7);
  close(r.P, 0.796);   // "P is about 0.80"
  close(r.srp, 5.57);  // "an SRP of about 5.6x"
  close(r.lev, 4);     // "a traditional leverage lens would report 4x"
  close(r.avgStay, 10);
});

test("lifetime value falls as the exit rate rises", () => {
  assert.ok(SRP.lifetimeValue(10, 1000, 5) > SRP.lifetimeValue(10, 1000, 20));
  assert.throws(() => SRP.lifetimeValue(10, 1000, 0), RangeError);
});

test("no cap and no discount equals households × benefit ÷ exit rate", () => {
  close(SRP.lifetimeValue(40, 5000, 10), 2e6, 1e-3);
  close(SRP.lifetimeValue(7, 1234, 3.5), (7 * 1234) / 0.035, 1e-3);
});

test("a horizon cap and a discount rate both lower lifetime value", () => {
  const base = SRP.lifetimeValue(40, 5000, 10);
  const capped = SRP.lifetimeValue(40, 5000, 10, 10);
  const disc = SRP.lifetimeValue(40, 5000, 10, 0, 3);
  assert.ok(capped < base && disc < base);
  // 10 years at 10% exits, undiscounted: 200k × (1 − 0.9^10) / 0.1
  close(capped, 200000 * (1 - Math.pow(0.9, 10)) / 0.1, 1e-3);
  // a 1-year horizon counts exactly one year
  close(SRP.lifetimeValue(40, 5000, 10, 1), 200000, 1e-3);
  // discounting at r with infinite horizon: yearly / (1 + r) / (1 − (1 − x)/(1 + r)) = yearly / (x + r)
  close(disc, 200000 / (0.1 + 0.03), 1e-3);
});

test("leaving out leveraged capital lowers the return by L ÷ I", () => {
  const a = SRP.calc(REPORT), b = SRP.calc(REPORT, { countLeverage: false });
  close(a.raw - b.raw, 4);
  assert.equal(b.perDollar.L, 0);
});

test("power factor collapses when any one lever is missing", () => {
  assert.equal(SRP.powerFactor(1, 1, 0), 0);
  close(SRP.powerFactor(1, 1, 1), 1);
  close(SRP.powerFactor(0.5, 0.5, 0.5), 0.5);
  assert.equal(SRP.powerFactor(2, 1, 1), 1, "scores are clamped to 0..1");
});

test("readings follow the report's guidance", () => {
  assert.equal(SRP.reading({ raw: 8, P: 0.3 }), "capital-without-power");
  assert.equal(SRP.reading({ raw: 3, P: 0.85 }), "durable");
  assert.equal(SRP.reading({ raw: 5, P: 0.6 }), "partial");
});

test("weakest lever", () => {
  assert.deepEqual(SRP.weakestLever({ C: 0.9, E: 0.2, D: 0.5 }), ["E", 0.2]);
});

test("sensitivity rows are sorted by swing and bracket the base", () => {
  const rows = SRP.sensitivity(REPORT);
  assert.equal(rows.length, 9);
  for (let i = 1; i < rows.length; i++) assert.ok(rows[i - 1].swing >= rows[i].swing);
  const L = rows.find((r) => r.key === "L");
  assert.ok(L.lo < L.base && L.hi > L.base);
  const I = rows.find((r) => r.key === "I");
  assert.ok(I.lo > I.base && I.hi < I.base, "more catalytic money lowers the multiple");
});

test("rejects a zero investment", () => {
  assert.throws(() => SRP.calc({ ...REPORT, I: 0 }), RangeError);
});
