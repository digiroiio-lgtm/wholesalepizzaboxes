"use client";
import { useState } from "react";
import { Num, num } from "@/components/Num";
import { usd } from "@/lib/equipment";
import { pizzaSizes, portions, type PizzaSize } from "@/lib/pizzeria-plan";

/** Prices per ounce and per box published by Dishcost on December 15, 2026, from WebstaurantStore listings. */
const prices = { dough: "0.0334", sauce: "0.06", cheese: "0.2453" };
const boxPrice: Record<PizzaSize, string> = { 12: "0.44", 14: "0.53", 16: "0.58" };

export function PizzaCostCalculator() {
  const [size, setSize] = useState<PizzaSize>(14);
  const [boxed, setBoxed] = useState(true);
  const [box, setBox] = useState<string | null>(null);
  const [f, setF] = useState({ ...prices, topping: "0.75", menu: "15.00" });
  const set = (k: keyof typeof f) => (v: string) => setF((s) => ({ ...s, [k]: v }));
  const o = portions[size];
  const rows: [string, string, number][] = [
    ["Dough", `${o.dough} oz`, o.dough * num(f.dough)], ["Sauce", `${o.sauce} oz`, o.sauce * num(f.sauce)], ["Cheese", `${o.cheese} oz`, o.cheese * num(f.cheese)],
    ["Toppings", "your figure", num(f.topping)], ...(boxed ? [["Box", "1", num(box ?? boxPrice[size])] as [string, string, number]] : []),
  ];
  const cost = rows.reduce((a, r) => a + r[2], 0);
  const menu = num(f.menu);
  const pct = menu ? (cost / menu) * 100 : 0;
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.05fr]">
      <form className="grid content-start gap-5 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
        <div><label className="label" htmlFor="psize">Pizza size</label>
          <select id="psize" className="field" value={size} onChange={(e) => { setSize(Number(e.target.value) as PizzaSize); setBox(null); }}>{pizzaSizes.map((s) => <option key={s} value={s}>{s} inch</option>)}</select></div>
        <Num id="menu" label="Menu price, $" value={f.menu} onChange={set("menu")} />
        <Num id="dough" label="Dough, $ per ounce" value={f.dough} onChange={set("dough")} />
        <Num id="sauce" label="Sauce, $ per ounce" value={f.sauce} onChange={set("sauce")} />
        <Num id="cheese" label="Cheese, $ per ounce" value={f.cheese} onChange={set("cheese")} hint="Invoice price per pound divided by 16" />
        <Num id="topping" label="Toppings, $ per pizza" value={f.topping} onChange={set("topping")} hint="Example value" />
        <label className="flex min-h-11 items-center gap-3 sm:col-span-2"><input type="checkbox" className="size-5 accent-blue" checked={boxed} onChange={(e) => setBoxed(e.target.checked)} />This pizza leaves in a box</label>
        {boxed && <Num id="box" label="Box, $" value={box ?? boxPrice[size]} onChange={setBox} />}
      </form>
      <section aria-live="polite" className="self-start border-t-4 border-blue bg-board p-6 md:p-8">
        <h2 className="text-lg font-semibold">Food and box cost</h2>
        <p className="mt-2 text-5xl font-extrabold tabular-nums">{usd(cost, 2)}<span className="ml-2 text-xl font-semibold text-soft">per pizza</span></p>
        <table className="mt-5"><tbody>{rows.map(([l, q, v]) => <tr key={l}><th scope="row" className="!pl-0">{l}<span className="ml-2 font-normal text-soft">{q}</span></th><td className="!pr-0 !text-right">{usd(v, 2)}</td></tr>)}</tbody></table>
        {menu > 0 && <p className="mt-4 leading-relaxed"><strong>That is {pct.toFixed(1)}% of a {usd(menu, 2)} menu price.</strong> {pct > 30 ? `At a 30% target the price would be ${usd(cost / 0.3, 2)}, or the cost has to fall to ${usd(menu * 0.3, 2)}.` : "It is inside the 30% that Pizza Today names as the goal."}</p>}
      </section>
    </div>
  );
}
