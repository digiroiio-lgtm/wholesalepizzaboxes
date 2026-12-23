"use client";
import Link from "next/link";
import { useState } from "react";
import { Num, num } from "@/components/Num";
import { usd } from "@/lib/equipment";
import { findFranchises, FRANCHISES_CHECKED, franchises, growth, range, signed, sorts, stateNames, statusIn, statusLabel, unitsText, yearlyFees, type Sort } from "@/lib/franchises";

/** Filter and compare the brands. Every row is in the page before any script runs. */
export function FranchiseFinder() {
  const [cash, setCash] = useState("");
  const [state, setState] = useState("");
  const [oneShop, setOneShop] = useState(false);
  const [sort, setSort] = useState<Sort>("cost");
  const [sales, setSales] = useState("800000");
  const list = findFranchises({ cash: num(cash), state, oneShop, sort });
  const yearly = num(sales);

  return (
    <div>
      <h2 className="text-3xl font-extrabold">Compare {franchises.length} pizza franchises</h2>
      <form className="mt-6 grid gap-5 border-t-4 border-blue bg-board p-6 sm:grid-cols-2 lg:grid-cols-4 md:p-8" onSubmit={(e) => e.preventDefault()}>
        <Num id="cash" label="Cash you have, $" value={cash} onChange={setCash} hint="Leave empty to see all" />
        <div><label className="label" htmlFor="state">State</label>
          <select id="state" className="field" value={state} onChange={(e) => setState(e.target.value)}><option value="">Any state</option>{Object.entries(stateNames).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></div>
        <Num id="sales" label="Yearly sales you expect, $" value={sales} onChange={setSales} hint="Example figure. Used for the fees" />
        <div><label className="label" htmlFor="sort">Show first</label>
          <select id="sort" className="field" value={sort} onChange={(e) => setSort(e.target.value as Sort)}>{Object.entries(sorts).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></div>
        <label className="flex min-h-11 items-center gap-3 sm:col-span-2 lg:col-span-4"><input type="checkbox" className="size-5 accent-blue" checked={oneShop} onChange={(e) => setOneShop(e.target.checked)} />I want to open one shop, not several</label>
      </form>

      <p className="mt-6 font-semibold" role="status">{list.length === 0 ? "No brand fits these answers. Try another state or more cash." : `${list.length} of ${franchises.length} brands fit`}</p>
      <ul className="mt-3 border-b border-line">
        {list.map((f) => {
          const fees = yearlyFees(f, yearly);
          const facts: [string, string, string][] = [
            ["Total to open", range(f.invest), `${range(f.fee)} fee included`],
            ["Cash you need", f.cash ? usd(f.cash) : "Not published", f.netWorth ? `${usd(f.netWorth)} net worth` : ""],
            ["Royalty and ads", fees === null ? "Based on purchases" : yearly ? `${usd(fees)} a year` : `${f.royalty! + f.ads!}% of sales`, fees === null ? "Not on sales" : `${f.royalty}% + ${f.ads}%`],
            ["Shops, 2023 to 2025", signed(growth(f)), unitsText(f)],
          ];
          return (
            <li key={f.id} className="border-t border-line py-6">
              <div className="grid gap-x-6 gap-y-4 lg:grid-cols-[12rem_1fr]">
                <div>
                  <h3 className="text-xl font-bold">{f.name}</h3>
                  <p className="mt-1 text-sm text-soft">{state ? <>{stateNames[state]}: <span className="font-semibold text-ink">{statusLabel[statusIn(f, state)]}</span></> : f.who}</p>
                </div>
                <dl className="grid grid-cols-2 gap-x-6 gap-y-4 md:grid-cols-4">
                  {facts.map(([k, v, more]) => <div key={k}><dt className="text-sm text-soft">{k}</dt><dd className="font-semibold tabular-nums">{v}{more && <span className="block text-sm font-normal text-soft">{more}</span>}</dd></div>)}
                </dl>
              </div>
              <details className="mt-3 lg:ml-[13.5rem]">
                <summary className="inline-block min-h-6 cursor-pointer text-sm font-semibold text-blue">Terms, areas and sources</summary>
                <div className="mt-3 max-w-3xl space-y-2 text-sm leading-relaxed">
                  <p><b>Who they want:</b> {f.who}.</p>
                  <p><b>Royalty:</b> {f.royaltyText}. <b>Advertising:</b> {f.adsText}.</p>
                  {f.investNote && <p><b>Cost covers:</b> {f.investNote}.</p>}
                  <p><b>Open areas:</b> {f.statesNote}</p>
                  <p className="flex flex-wrap gap-x-5 gap-y-2"><a className="link" href={f.brand} rel="noopener">{f.name} franchise page</a><a className="link" href={f.fdd} rel="noopener">Disclosure document figures, {f.fddDate}</a></p>
                </div>
              </details>
            </li>
          );
        })}
      </ul>
      <p className="mt-5 max-w-3xl text-sm leading-relaxed text-soft">Checked {FRANCHISES_CHECKED}. We are not connected with these brands, earn nothing from them and do not sell franchises. Names belong to their owners. Fees and open areas change, so confirm them with the brand. Opening several shops? See <Link className="link" href="/industries/pizza-chains">boxes for franchise groups</Link>.</p>
    </div>
  );
}
