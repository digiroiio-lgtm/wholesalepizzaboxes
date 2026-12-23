"use client";
import Link from "next/link";
import { useState } from "react";
import { Num, num } from "@/components/Num";
import { PRICES_CHECKED, usd } from "@/lib/equipment";
import { businessTypes, pizzaSizes, plan, type BusinessType, type PizzaSize } from "@/lib/pizzeria-plan";

const styles = {
  newyork: { name: "New York or other thin crust", note: "" },
  thick: { name: "Detroit, Sicilian, deep dish or pan", note: "Thick pizza bakes longer, so each oven makes fewer an hour than shown. Ask for a test bake with your own pan." },
  neapolitan: { name: "Neapolitan", note: "Neapolitan pizza needs a 750 to 950°F oven. The deck and conveyor models we list run cooler, so ask a brick or stone oven maker for a quote instead." },
};
type Style = keyof typeof styles;
const n0 = (n: number) => n.toLocaleString("en-US");

export function PizzeriaPlanner() {
  const [type, setType] = useState<BusinessType>("takeaway");
  const [style, setStyle] = useState<Style>("newyork");
  const [size, setSize] = useState<PizzaSize>(16);
  const [f, setF] = useState({ budget: "35000", daily: "150", boxed: "80", peak: "25", area: "800", shops: "1" });
  const [copied, setCopied] = useState(false);
  const set = (k: keyof typeof f) => (v: string) => { setF((s) => ({ ...s, [k]: v })); setCopied(false); };

  const shops = Math.max(1, Math.round(num(f.shops)));
  const p = plan({ type, size, shops, budget: num(f.budget), daily: num(f.daily), boxedPct: num(f.boxed), peakPct: num(f.peak) });
  const picks = p.ovens.slice(0, 3);
  const [ovenLine] = p.lines;
  const short = picks[0].usd - ovenLine.usd;
  const area = num(f.area);
  const text = [
    `Pizzeria plan: ${businessTypes[type].name}, ${n0(num(f.daily))} pizzas a day, ${size} inch, equipment budget ${usd(num(f.budget))}`,
    ...p.lines.map((l) => `${l.name}: ${usd(l.usd)}`),
    `Busiest hour: ${p.peak} pizzas`, `Dough: ${p.doughLb} lb a day, ${p.mixer.quarts} quart mixer, ${p.mixer.batches} batches`,
    ...picks.map((o) => `Oven option: ${o.units} x ${o.oven.model}, ${usd(o.usd)}`), `Pizza boxes: ${n0(p.monthly)} a month${shops > 1 ? ` for ${shops} shops` : ""}`,
  ].join("\n");
  const quote = `Pizzeria planner: ${shops} ${shops > 1 ? "shops" : "shop"}, ${n0(p.monthly)} boxes a month, ${size} inch.`;

  return (
    <div className="space-y-10">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.05fr]">
        <form className="grid content-start gap-5 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
          <div className="sm:col-span-2"><label className="label" htmlFor="type">What are you opening?</label>
            <select id="type" className="field" value={type} onChange={(e) => setType(e.target.value as BusinessType)}>{Object.entries(businessTypes).map(([k, v]) => <option key={k} value={k}>{v.name}</option>)}</select></div>
          <div><label className="label" htmlFor="style">Pizza style</label>
            <select id="style" className="field" value={style} onChange={(e) => setStyle(e.target.value as Style)}>{Object.entries(styles).map(([k, v]) => <option key={k} value={k}>{v.name}</option>)}</select></div>
          <div><label className="label" htmlFor="psize">Main pizza size</label>
            <select id="psize" className="field" value={size} onChange={(e) => setSize(Number(e.target.value) as PizzaSize)}>{pizzaSizes.map((s) => <option key={s} value={s}>{s} inch</option>)}</select></div>
          <Num id="budget" label="Equipment budget, $" value={f.budget} onChange={set("budget")} hint="For one shop, without rent or building work" />
          <Num id="daily" label="Pizzas a day" value={f.daily} onChange={set("daily")} hint="Your target on a normal day" />
          <Num id="boxed" label="Takeout and delivery, %" value={f.boxed} onChange={set("boxed")} hint="These leave in a box" />
          <Num id="peak" label="Sold in the busiest hour, %" value={f.peak} onChange={set("peak")} hint="Our assumption. Use your own sales data" />
          <Num id="area" label="Shop size, square feet" value={f.area} onChange={set("area")} />
          <Num id="shops" label="Number of shops" value={f.shops} onChange={set("shops")} hint="Changes the box count only" />
        </form>

        <section aria-live="polite" className="self-start border-t-4 border-blue bg-board p-6 md:p-8">
          <h2 className="text-xl font-bold">Your starting budget</h2>
          <table className="mt-3"><tbody>
            {p.lines.map((l) => <tr key={l.name}><th scope="row">{l.name}<span aria-hidden className="mt-1.5 block h-1.5 rounded-full bg-blue" style={{ width: `${l.pct * 2.6}%` }} /></th><td className="!pr-0 !text-right font-semibold">{usd(l.usd)}</td></tr>)}
          </tbody></table>
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" className="btn btn-line" onClick={() => navigator.clipboard.writeText(text).then(() => setCopied(true), () => setCopied(false))}>{copied ? "Copied" : "Copy the plan"}</button>
            <Link href={`/get-quote?estimate=${encodeURIComponent(quote)}`} className="btn btn-red">Get a box quote</Link>
          </div>
        </section>
      </div>

      {p.peak > 0 && <><section>
        <h2 className="text-2xl font-extrabold">What that kitchen has to do</h2>
        <dl className="mt-5 grid gap-4 sm:grid-cols-3">
          {[[`${n0(p.peak)} pizzas`, "in the busiest hour. Your oven has to match this, not the daily total."], [`${n0(p.doughLb)} lb of dough`, `a day. A ${p.mixer.quarts} quart mixer makes it in ${p.mixer.batches} ${p.mixer.batches > 1 ? "batches" : "batch"}.`], [`${n0(p.monthly)} boxes`, `a month${shops > 1 ? ` for ${shops} shops` : ""}, ${p.share < 1 ? `about ${Math.max(1, Math.round(p.share * 100))}% of a 40 ft container` : `about ${p.share.toFixed(1)} containers of 40 ft`}.`]].map(([big, small]) => (
            <div key={small} className="rounded-xl border border-line p-5"><dt className="text-2xl font-extrabold text-blue">{big}</dt><dd className="mt-1 leading-relaxed text-soft">{small}</dd></div>
          ))}
        </dl>
      </section>

      <section>
        <h2 className="text-2xl font-extrabold">Ovens that cover your busiest hour</h2>
        {styles[style].note && <p className="mt-3 max-w-3xl border-l-4 border-red pl-4">{styles[style].note}</p>}
        {style !== "neapolitan" && <>
          <p className="mt-3 max-w-3xl leading-relaxed text-soft">Cheapest first. We count 80% of the maker&apos;s rated output for 16 inch pizzas, because a real rush never loads perfectly.</p>
          <div className="table-wrap" tabIndex={0} role="region" aria-label="Oven options">
            <table>
              <thead><tr>{["Oven", "Units", "Realistic pizzas an hour", "Listed price, all units", "Floor space"].map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
              <tbody>{picks.map((o) => {
                const feet = o.oven.size && Math.round((o.oven.size[0] * o.oven.size[1] * o.units) / 144);
                return (
                  <tr key={o.oven.id}><th scope="row"><a className="link" href={o.oven.url} rel="noopener">{o.oven.model}</a><span className="block text-sm font-normal text-soft">{o.oven.what}</span></th><td>{o.units}</td><td>{n0(o.perHour)}</td><td>{usd(o.usd)}</td>
                    <td>{feet ? `${feet} sq ft${area ? `, ${Math.round((feet / area) * 100)}% of your shop` : ""}` : "Ask the seller"}</td></tr>
                );
              })}</tbody>
            </table>
          </div>
          <p className="max-w-3xl leading-relaxed">{short > 0
            ? <><strong>The oven line is {usd(short)} short of the cheapest new option.</strong> Raise the budget, plan a smaller rush, or read <Link className="link" href="/equipment/new-vs-used">when a used oven makes sense</Link>.</>
            : <><strong>The oven line covers the cheapest option.</strong> Freight, gas or electric work and the hood still come on top.</>}</p>
          <p className="mt-2 text-sm text-soft">Public listings checked {new Date(PRICES_CHECKED + "T00:00:00Z").toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" })}. None of these links pay us. Two units may not stack, so floor space is counted for each.</p>
        </>}
      </section></>}
    </div>
  );
}
