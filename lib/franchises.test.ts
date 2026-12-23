import assert from "node:assert/strict";
import test from "node:test";
import { findFranchises, franchises, franchiseTable, growth, signed, stateNames, statusIn, yearlyFees } from "./franchises.ts";

const by = (id: string) => franchises.find((f) => f.id === id)!;

test("franchise records are complete and consistent", () => {
  assert.equal(Object.keys(stateNames).length, 50);
  assert.equal(new Set(franchises.map((f) => f.id)).size, franchises.length);
  for (const f of franchises) {
    assert.ok(f.fee[0] <= f.fee[1] && f.invest[0] < f.invest[1] && f.fee[1] < f.invest[0], f.name);
    assert.ok(f.fdd.startsWith("https://") && f.brand.startsWith("https://"), f.name);
    const codes = Object.values(f.states ?? {}).flatMap((s) => s.split(" "));
    assert.equal(new Set(codes).size, codes.length, `${f.name}: a state is in two lists`);
    for (const c of codes) assert.ok(stateNames[c], `${f.name}: ${c}`);
  }
});

test("growth and yearly fees", () => {
  assert.equal(signed(growth(by("marcos"))), "+11.4%");
  assert.equal(signed(growth(by("blaze"))), "−24.1%");
  assert.equal(yearlyFees(by("marcos"), 800000), 84000);
  assert.equal(yearlyFees(by("jets"), 800000), null);
});

test("finder respects cash, state and one-shop limits", () => {
  const ids = (q: Parameters<typeof findFranchises>[0]) => findFranchises(q).map((f) => f.id);
  assert.equal(ids({ sort: "cost" }).length, franchises.length);
  assert.deepEqual(ids({ sort: "cash", cash: 150000, oneShop: true }), ["papa-murphys", "mountain-mikes"]);
  assert.equal(statusIn(by("hungry-howies"), "NJ"), "multi");
  assert.ok(!ids({ sort: "cost", state: "NJ", oneShop: true }).includes("hungry-howies"));
  assert.ok(ids({ sort: "cost", state: "NJ" }).includes("hungry-howies"));
  assert.ok(!ids({ sort: "cost", state: "CA" }).includes("donatos"));
  assert.equal(ids({ sort: "growth" })[0], "mountain-mikes");
});

test("franchise tables list every brand", () => {
  for (const k of ["cost", "growth", "fees"]) assert.equal(franchiseTable(k).split("\n").length, franchises.length + 2);
});
