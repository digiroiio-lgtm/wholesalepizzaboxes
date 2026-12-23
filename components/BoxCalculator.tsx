"use client";
import Link from "next/link";
import { useState } from "react";
import { Num, num } from "@/components/Num";
import { boxesPerMonth, containerShare } from "@/lib/pizzeria-plan";

const sizes = [12, 14, 16, 18] as const;
const n0 = (n: number) => Math.round(n).toLocaleString("en-US");

export function BoxCalculator() {
  const [f, setF] = useState<Record<string, string>>({ daily: "150", boxed: "80", days: "30", shops: "1", spare: "5", 12: "20", 14: "30", 16: "50", 18: "0" });
  const set = (k: string) => (v: string) => setF((s) => ({ ...s, [k]: v }));
  const mix = sizes.reduce((a, s) => a + num(f[s]), 0);
  const total = boxesPerMonth(num(f.daily), num(f.boxed), num(f.days)) * Math.max(1, num(f.shops)) * (1 + num(f.spare) / 100);
  const rows = sizes.map((s) => ({ s, monthly: mix ? (total * num(f[s])) / mix : 0 })).filter((r) => r.monthly > 0);
  const share = rows.reduce((a, r) => a + containerShare(r.monthly, r.s), 0);
  const months = share ? 1 / share : 0;
  const quote = `Box calculator: ${rows.map((r) => `${n0(r.monthly)} of ${r.s} inch`).join(", ")} a month.`;
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.05fr]">
      <form className="grid content-start gap-5 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
        <Num id="daily" label="Pizzas a day, per shop" value={f.daily} onChange={set("daily")} />
        <Num id="boxed" label="Takeout and delivery, %" value={f.boxed} onChange={set("boxed")} />
        <Num id="days" label="Open days a month" value={f.days} onChange={set("days")} />
        <Num id="shops" label="Number of shops" value={f.shops} onChange={set("shops")} />
        <fieldset className="sm:col-span-2">
          <legend className="label">Share of each size, %</legend>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">{sizes.map((s) => <Num key={s} id={`mix${s}`} label={`${s} inch`} value={f[s]} onChange={set(String(s))} />)}</div>
        </fieldset>
        <Num id="spare" label="Spare for damage and leftovers, %" value={f.spare} onChange={set("spare")} hint="Our assumption" />
      </form>
      <section aria-live="polite" className="self-start border-t-4 border-blue bg-board p-6 md:p-8">
        {rows.length ? <>
          <h2 className="text-lg font-semibold">Boxes you need</h2>
          <p className="mt-2 text-5xl font-extrabold tabular-nums">{n0(total)}<span className="ml-2 text-xl font-semibold text-soft">a month</span></p>
          <table className="mt-5">
            <thead><tr><th scope="col" className="!min-w-0">Size</th><th scope="col" className="!min-w-0">Boxes</th><th scope="col" className="!min-w-0">Bundles of 50</th></tr></thead>
            <tbody>{rows.map((r) => <tr key={r.s}><th scope="row" className="!min-w-0">{r.s} inch</th><td className="!min-w-0">{n0(r.monthly)}</td><td className="!min-w-0">{n0(Math.ceil(r.monthly / 50))}</td></tr>)}</tbody>
          </table>
          <p className="mt-4 leading-relaxed">{months > 6
            ? <>One 40 ft container of B-flute boxes would last about {n0(months)} months. That is too long to store. Look at <Link className="link" href="/new-jersey-stock-program">pallets from New Jersey stock</Link> or a local distributor.</>
            : <>One 40 ft container of B-flute boxes would last about {months < 1.5 ? `${Math.max(1, Math.round(months * 30))} days` : `${n0(months)} months`}. At this volume a <Link className="link" href="/landed-cost-calculator">direct container</Link> is worth pricing.</>}</p>
          <Link href={`/get-quote?estimate=${encodeURIComponent(quote)}`} className="btn btn-red mt-5">Get a price for these boxes</Link>
        </> : <p>Enter pizzas a day and at least one size to see a result.</p>}
      </section>
    </div>
  );
}
