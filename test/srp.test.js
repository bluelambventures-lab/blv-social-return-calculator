// Run with: npm test   (Node 18+, no dependencies)
const test = require("node:test");
const assert = require("node:assert/strict");
const SRP = require("../docs/srp.js");

const close = (a, b, eps = 0.01) => assert.ok(Math.abs(a - b) < eps, `${a} ≉ ${b}`);

test("reproduces the report's worked example (chapter 5)", () => {
  // $1M in, $4M leveraged, $2M household value, $1M avoided costs; C .9, E .8, D .7
  const r = SRP.calc({ I: 1e6, L: 4e6, H: 40, B: 5000, X: 10, A: 1e6, C: 0.9, E: 0.8, D: 0.7, F: 30 });
  assert.equal(r.V, 2e6);
  close(r.raw, 7);
  close(r.P, 0.796);   // "P is about 0.80"
  close(r.srp, 5.57);  // "an SRP of about 5.6x"
  close(r.lev, 4);     // "a traditional leverage lens would report 4x"
});

test("lifetime value falls as the exit rate rises", () => {
  assert.ok(SRP.lifetimeValue(10, 1000, 5) > SRP.lifetimeValue(10, 1000, 20));
  assert.throws(() => SRP.lifetimeValue(10, 1000, 0), RangeError);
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

test("rejects a zero investment", () => {
  assert.throws(() => SRP.calc({ I: 0, L: 1, H: 1, B: 1, X: 10, A: 0, C: 1, E: 1, D: 1, F: 0 }), RangeError);
});
