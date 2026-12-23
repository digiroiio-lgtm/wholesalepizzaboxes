"use client";
import Link from "next/link";
import { useState } from "react";
import { boxes, landedCost, origins, perContainer, ports, RATES_CHECKED, FREE_DAYS, type OriginId, type PortId } from "@/lib/landed-cost";
import { calculatorText } from "@/lib/calculator-text";
import { locales, type Lang } from "@/lib/i18n";
import { actions } from "@/lib/site";

const usd = (n: number, d = 0) => n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: d, maximumFractionDigits: d });
const num = (s: string) => { const n = parseFloat(s.replace(/,/g, "")); return Number.isFinite(n) && n >= 0 ? n : 0; };

function Num({ id, label, hint, value, onChange }: { id: string; label: string; hint?: string; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <label className="label" htmlFor={id}>{label}</label>
      <input className="field" id={id} inputMode="decimal" value={value} onChange={(e) => onChange(e.target.value)} aria-describedby={hint ? `${id}-h` : undefined} />
      {hint && <p id={`${id}-h`} className="mt-1 text-sm text-soft">{hint}</p>}
    </div>
  );
}

/** `links` maps English paths to the same page in this language. */
export function Calculator({ lang = "en", links = {} }: { lang?: Lang; links?: Record<string, string> }) {
  const t = calculatorText(lang);
  const to = (path: string) => (lang === "en" ? path : links[path] ?? path);
  const [boxId, setBoxId] = useState("16B");
  const [originId, setOriginId] = useState<OriginId>("greece");
  const [f, setF] = useState({ qty: String(perContainer(boxes.find((b) => b.id === "16B")!)), fob: "0.30", days: "4", drayage: "900", entry: "350", stock: "45" });
  const [duty, setDuty] = useState<string | null>(null);
  const [freight, setFreight] = useState<Partial<Record<PortId, string>>>({});
  const [hold, setHold] = useState(false);
  const set = (k: keyof typeof f) => (v: string) => setF((s) => ({ ...s, [k]: v }));

  const box = boxes.find((b) => b.id === boxId)!;
  const origin = origins.find((o) => o.id === originId)!;
  const dutyPct = duty === null ? origin.dutyPct : num(duty);
  const qty = Math.max(1, Math.round(num(f.qty)));
  const fits = perContainer(box);

  const rows = ports.map((p) => {
    const lane = origin.lanes[p.id];
    const typed = freight[p.id];
    const rate = typed !== undefined ? num(typed) : lane?.usd ?? 0;
    const r = rate > 0 ? landedCost(p.id, { box, qty, fob: num(f.fob), dutyPct, freight: rate, daysAtPort: Math.min(120, Math.round(num(f.days))), drayage: num(f.drayage), entry: num(f.entry), stockPerM3: hold ? num(f.stock) : 0 }) : null;
    return { p, lane, r, input: typed ?? (lane ? String(lane.usd) : "") };
  });
  const ranked = rows.filter((x) => x.r).sort((a, b) => a.r!.total - b.r!.total);
  const best = ranked[0];
  const r = best?.r;
  const caseRisk = origin.allegedPct && /^\d/.test(box.id) ? origin.allegedPct : 0;
  const summary = best && r ? t("{q} x {box}, from {origin} to {port}, factory price {fob}, landed about {landed} per box", { q: qty.toLocaleString("en-US"), box: t(box.name), origin: t(origin.name), port: t(best.p.name), fob: usd(num(f.fob), 3), landed: usd(r.perBox, 3) }) + (hold ? t(" including stock near the port.") : ".") : "";

  return (
    <div className="space-y-12">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
        <form className="grid content-start gap-5 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
          <div><label className="label" htmlFor="box">{t("Box")}</label>
            <select id="box" className="field" value={boxId} onChange={(e) => { setBoxId(e.target.value); set("qty")(String(perContainer(boxes.find((b) => b.id === e.target.value)!))); }}>
              {boxes.map((b) => <option key={b.id} value={b.id}>{t(b.name)}</option>)}
            </select>
            <p className="mt-1 text-sm text-soft">{t("About {n} fit in a 40 ft high-cube", { n: fits.toLocaleString("en-US") })}</p></div>
          <div><label className="label" htmlFor="origin">{t("Made and shipped from")}</label>
            <select id="origin" className="field" value={originId} onChange={(e) => { setOriginId(e.target.value as OriginId); setDuty(null); setFreight({}); }}>
              {origins.map((o) => <option key={o.id} value={o.id}>{t(o.name)}</option>)}
            </select></div>
          <Num id="qty" label={t("Quantity")} value={f.qty} onChange={set("qty")} hint={t(qty > fits ? "Uses {n} containers" : "Uses {n} container", { n: Math.ceil(qty / fits) })} />
          <Num id="fob" label={t("Factory price per box, FOB $")} value={f.fob} onChange={set("fob")} hint={t("Example value. Use your quote")} />
          <Num id="duty" label={t("US duty %")} value={duty ?? String(origin.dutyPct)} onChange={setDuty} hint={t(origin.dutyNote)} />
          <Num id="days" label={t("Days the container waits at the port")} value={f.days} onChange={set("days")} hint={t("{n} days are free, then demurrage starts", { n: FREE_DAYS })} />
          <Num id="drayage" label={t("Truck from port, $ per container")} value={f.drayage} onChange={set("drayage")} hint={t("Our assumption, same for every port")} />
          <Num id="entry" label={t("Broker, bond and filing, $")} value={f.entry} onChange={set("entry")} hint={t("Our assumption, per shipment")} />
          <fieldset className="sm:col-span-2">
            <legend className="label">{t("Delivery")}</legend>
            {[[false, "Full container to my dock"], [true, "Hold stock near the port, deliver by the pallet"]].map(([v, l]) => (
              <label key={String(v)} className="flex min-h-11 items-center gap-3"><input type="radio" name="hold" className="size-5 accent-blue" checked={hold === v} onChange={() => setHold(v as boolean)} />{t(l as string)}</label>
            ))}
          </fieldset>
          {hold && <div className="sm:col-span-2"><Num id="stock" label={t("Storage, handling and local delivery, $ per cubic meter")} value={f.stock} onChange={set("stock")} hint={t("Our assumption. A loaded pallet is roughly 1.5 cubic meters")} /></div>}
        </form>

        <section aria-live="polite" className="self-start border-t-4 border-blue bg-board p-6 md:p-8">
          {best && r ? (
            <>
              <h2 className="text-lg font-semibold">{t("Lowest cost: {port}", { port: t(best.p.name) })}</h2>
              <p className="mt-2 text-5xl font-extrabold tabular-nums">{usd(r.perBox, 3)}<span className="ml-2 text-xl font-semibold text-soft">{t("per box")}</span></p>
              <p className="mt-2 text-sm text-soft">{t("Freight rate:")} {freight[best.p.id] !== undefined ? t("yours") : best.lane && t(best.lane.note)}</p>
              <table className="mt-5"><tbody>
                {([["Goods", r.goods], ["Ocean freight", r.freight], ["Duty", r.duty], ["Customs fees and broker", r.fees], ["Demurrage", r.demurrage], ["Truck from port", r.drayage], ...(hold ? [["Storage and local delivery", r.stock]] : []), ["Total", r.total]] as [string, number][]).map(([l, v]) => (
                  <tr key={l} className={l === "Total" ? "font-bold" : ""}><th scope="row">{t(l)}</th><td className="!pr-0 !text-right">{usd(v)}</td></tr>
                ))}
              </tbody></table>
              <p className="mt-4 text-soft">{t("Freight is {n}% of the total.", { n: Math.round(r.freightShare * 100) })} {t(r.freightShare > 0.15 ? "That is high. A thinner flute, a fuller container or a printed box spreads it better." : "That is a healthy share for an import.")}</p>
              {caseRisk > 0 && (
                <p className="mt-4 border-2 border-red bg-white p-4">
                  <strong>{t("Not included: the open US antidumping case.")}</strong> {t("At {rate}%, the lowest rate alleged for {origin}, this box would land at about {price}. First decisions are due from February 26, 2027.", { rate: caseRisk, origin: t(origin.name), price: usd(r.perBox + (num(f.fob) * caseRisk) / 100, 3) })} <Link className="link" href={to("/guides/pizza-box-antidumping-case")}>{t("What this means")}</Link>
                </p>
              )}
              <Link href={`${actions[lang].quote}?estimate=${encodeURIComponent(summary)}`} className="btn btn-red mt-5">{t("Send this to us for a quote")}</Link>
            </>
          ) : <p>{t("Enter a freight rate for at least one port to see a result.")}</p>}
        </section>
      </div>

      <section>
        <h2 className="text-3xl font-extrabold">{t("The same order at five ports")}</h2>
        <p className="mt-2 max-w-3xl text-soft">{t("Freight rates are public listings checked on {date}, not live quotes. Type over any rate with your own.", { date: new Date(RATES_CHECKED + "T00:00:00Z").toLocaleDateString(locales[lang].htmlLang, { dateStyle: "long", timeZone: "UTC" }) })}</p>
        <div className="table-wrap" tabIndex={0} role="region" aria-label={t("Ports compared")}>
          <table>
            <thead><tr>{["Port", "40 ft freight, $", "Per box", "Total", "Demurrage", "Transit", "Rate basis"].map((h) => <th key={h} scope="col">{t(h)}</th>)}</tr></thead>
            <tbody>
              {rows.map(({ p, lane, r, input }) => (
                <tr key={p.id} className={p.id === best?.p.id ? "bg-board" : ""}>
                  <th scope="row"><Link className="link" href={to(p.href)}>{t(p.name)}</Link></th>
                  <td><input aria-label={t("Freight to {port} in dollars", { port: t(p.name) })} className="field !w-28" inputMode="decimal" placeholder={t("Your rate")} value={input} onChange={(e) => setFreight((s) => ({ ...s, [p.id]: e.target.value }))} /></td>
                  <td className="font-bold">{r ? usd(r.perBox, 3) : t("n/a")}</td><td>{r ? usd(r.total) : t("n/a")}</td><td>{r ? usd(r.demurrage) : t("n/a")}</td>
                  <td>{lane?.days ? t("{n} days", { n: lane.days }) : t("Not listed")}</td>
                  <td className="text-sm text-soft">{freight[p.id] !== undefined ? t("Your rate") : t(lane?.note ?? "No public listing found. Enter a quote")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
