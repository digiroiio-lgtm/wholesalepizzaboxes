import assert from "node:assert/strict";
import test from "node:test";
import { equipment, equipmentTable } from "./equipment.ts";
import { boxesPerMonth, businessTypes, mixerFor, ovenPicks, plan } from "./pizzeria-plan.ts";

test("budget split adds up to the whole budget", () => {
  for (const t of Object.values(businessTypes)) assert.equal(t.split.reduce((a, b) => a + b, 0), 100, t.name);
  const p = plan({ type: "takeaway", budget: 35000, daily: 150, boxedPct: 80, peakPct: 25, size: 16, shops: 1 });
  assert.deepEqual(p.lines.map((l) => l.usd), [11200, 4550, 7700, 5250, 2800, 2450, 1050]);
  assert.equal(p.monthly, 3600);
  assert.equal(p.peak, 38);
  assert.equal(p.doughLb, 183);
  assert.deepEqual(p.mixer, { quarts: 60, batches: 3 });
});
test("shops multiply boxes, not the equipment of one shop", () => {
  const one = plan({ type: "takeaway", budget: 35000, daily: 100, boxedPct: 100, peakPct: 25, size: 14, shops: 1 });
  const ten = plan({ type: "takeaway", budget: 35000, daily: 100, boxedPct: 100, peakPct: 25, size: 14, shops: 10 });
  assert.equal(ten.monthly, one.monthly * 10);
  assert.equal(ten.peak, one.peak);
});
test("every oven pick covers the peak hour at 80% of its rating", () => {
  for (const peak of [1, 36, 37, 90, 300]) for (const o of ovenPicks(peak)) assert.ok(o.units * o.oven.perHour! * 0.8 >= peak, `${o.oven.model} at ${peak}`);
  assert.equal(ovenPicks(36)[0].oven.id, "y600");
  assert.equal(ovenPicks(36)[0].units, 1);
});
test("mixer and box edge cases", () => {
  assert.deepEqual(mixerFor(0), { quarts: 20, batches: 1 });
  assert.equal(mixerFor(5000).quarts, 140);
  assert.equal(boxesPerMonth(100, 150), 3000);
});
test("equipment rows are complete and paid links are marked", () => {
  assert.equal(new Set(equipment.map((e) => e.id)).size, equipment.length);
  for (const e of equipment) assert.ok(e.usd > 0 && e.url.startsWith("https://"), e.id);
  assert.match(equipmentTable(["deck"]), /None of these links pay us/);
  assert.throws(() => equipmentTable(["nothing"]));
});
