import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const main = readFileSync(new URL("../src/main.ts", import.meta.url), "utf8");
const readme = readFileSync(new URL("../README.md", import.meta.url), "utf8");

// Extract the moon table from src/main.ts without executing browser code.
const moons = [...main.matchAll(
  /key: '(\w+)', name: '([^']+)', numeral: '([IV]+)', distance: (\d+), period: ([\d.]+)/g,
)].map((m) => ({
  key: m[1], name: m[2], numeral: m[3],
  distance: Number(m[4]), period: Number(m[5]),
}));

test("the four Galilean moons are present, in order", () => {
  assert.deepEqual(moons.map((m) => m.key), ["io", "europa", "ganymede", "callisto"]);
  assert.deepEqual(moons.map((m) => m.numeral), ["I", "II", "III", "IV"]);
});

test("distances and periods increase with each moon", () => {
  for (let i = 1; i < moons.length; i++) {
    assert.ok(moons[i].distance > moons[i - 1].distance, "distance should grow");
    assert.ok(moons[i].period > moons[i - 1].period, "period should grow");
  }
});

test("periods match published values (NASA NSSDC, days)", () => {
  const expected = { io: 1.769, europa: 3.551, ganymede: 7.155, callisto: 16.689 };
  for (const moon of moons) {
    assert.ok(Math.abs(moon.period - expected[moon.key]) < 0.01,
      `${moon.key} period ${moon.period}`);
  }
});

test("Io, Europa and Ganymede keep the 1:2:4 Laplace resonance", () => {
  const [io, europa, ganymede] = moons;
  assert.ok(Math.abs(europa.period / io.period - 2) < 0.02);
  assert.ok(Math.abs(ganymede.period / io.period - 4) < 0.06);
});

test("README states the model limits honestly", () => {
  assert.match(readme, /não estão em escala/i);
  assert.match(readme, /não pretende substituir uma efeméride/i);
  assert.match(readme, /NASA NSSDC/);
});
