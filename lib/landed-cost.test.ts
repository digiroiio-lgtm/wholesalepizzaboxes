import { test } from "node:test";
import assert from "node:assert/strict";
import { calculatorText } from "./calculator-text.ts";
import { boxes, origins, pizzaBox, perContainer, ports, demurrage, mpf, landedCost } from "./landed-cost.ts";

const near = (a: number, b: number, tol: number) => assert.ok(Math.abs(a - b) <= tol, `${a} vs ${b}`);

test("16 in. B-flute matches the published 26 lb per 50 and a ~39k container", () => {
  const b = pizzaBox(16, "B");
  near(b.lb * 50, 26, 0.3);
  near(perContainer(b), 39200, 400);
});
test("container count respects the road weight cap", () => {
  assert.equal(perContainer({ id: "x", name: "x", m3: 0.0001, lb: 1 }), 44000);
});
test("demurrage is zero in free time and follows the tiers", () => {
  assert.equal(demurrage("nynj", 4), 0);
  assert.equal(demurrage("nynj", 9), 4 * 370 + 460);
  assert.equal(demurrage("miami", 10), 5 * 295 + 355);
  assert.equal(demurrage("nynj", 31), 4 * 370 + 5 * 460 + 16 * 580 + 2 * 710);
});
test("MPF limits", () => {
  assert.equal(mpf(100), 34.58);
  assert.equal(mpf(1e6), 670.86);
  near(mpf(50000), 173.2, 0.01);
});
test("landed cost adds up and rounds containers up", () => {
  const box = pizzaBox(16, "B");
  const r = landedCost("miami", { box, qty: perContainer(box) + 1, fob: 0.3, dutyPct: 12.5, freight: 3000, daysAtPort: 4, drayage: 900, entry: 350, stockPerM3: 0 });
  assert.equal(r.containers, 2);
  assert.equal(r.freight, 6000);
  near(r.total, r.goods * 1.125 + 6000 + 1800 + 350 + mpf(r.goods) + r.goods * 0.00125, 0.01);
});

test("every calculator text from the model exists in Spanish", () => {
  const t = calculatorText("es");
  for (const o of origins) for (const text of [o.name, o.dutyNote, ...Object.values(o.lanes).map((l) => l.note)]) assert.ok(t(text));
  for (const { name } of [...boxes, ...ports]) assert.ok(t(name));
});
