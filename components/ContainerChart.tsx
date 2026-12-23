import Link from "next/link";
import { perContainer, pizzaBox } from "@/lib/landed-cost";

const n = (x: number) => x.toLocaleString("en-US");
const FREIGHT = 2505;
const flutes = [["B", "#2456b5"], ["E", "#b9773a"]] as const;

/** Boxes per 40 ft container by size and flute, with the same figures as a table below. */
export function ContainerChart() {
  const rows = [12, 14, 16, 18].map((s) => ({ s, B: perContainer(pizzaBox(s, "B")), E: perContainer(pizzaBox(s, "E")) }));
  const max = Math.max(...rows.map((r) => r.E));
  const cents = (count: number) => `${((FREIGHT / count) * 100).toFixed(1)}¢`;
  return (
    <div className="rounded-xl border border-line p-5 md:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-bold">Boxes in one 40 ft container</h3>
        <ul className="flex gap-5 text-sm text-soft">
          {flutes.map(([f, color]) => <li key={f} className="flex items-center gap-2"><span aria-hidden className="size-3 rounded-sm" style={{ background: color }} />{f}-flute</li>)}
        </ul>
      </div>
      <ul className="mt-6 space-y-5">
        {rows.map((r) => (
          <li key={r.s} className="grid grid-cols-[4.2rem_1fr] items-center gap-3">
            <Link href={`/sizes/${r.s}-inch`} className="link font-semibold">{r.s} inch</Link>
            <div className="space-y-0.5">
              {flutes.map(([f, color]) => (
                <div key={f} className="group flex items-center gap-2" title={`${r.s} inch ${f}-flute: about ${n(r[f])} boxes, ${cents(r[f])} freight each`}>
                  <span className="block h-4 rounded-r group-hover:opacity-80" style={{ width: `calc((100% - 4.5rem) * ${r[f] / max})`, background: color }} />
                  <span className="text-sm tabular-nums">{n(r[f])}</span>
                </div>
              ))}
            </div>
          </li>
        ))}
      </ul>
      <details className="faq mt-6 border-t border-line">
        <summary>Freight per box, as a table</summary>
        <div className="table-wrap !mt-0" tabIndex={0} role="region" aria-label="Boxes per container">
          <table>
            <thead><tr><th scope="col">Box</th><th scope="col">B-flute</th><th scope="col">Freight per box*</th><th scope="col">E-flute</th><th scope="col">Freight per box*</th></tr></thead>
            <tbody>{rows.map((r) => <tr key={r.s}><th scope="row">{r.s} inch</th><td>{n(r.B)}</td><td>{cents(r.B)}</td><td>{n(r.E)}</td><td>{cents(r.E)}</td></tr>)}</tbody>
          </table>
        </div>
      </details>
      <p className="mt-3 text-sm text-soft">*At ${n(FREIGHT)} for a 40 ft container from Piraeus to New York, listed in December 2026. Estimated counts, floor-loaded.</p>
    </div>
  );
}
