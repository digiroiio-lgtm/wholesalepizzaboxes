import type { Lang } from "@/lib/i18n";

/** Line chart of the box price index. Reads the numbers from the page's own table, so there is one source. */
export function PriceLine({ html, lang }: { html: string; lang: Lang }) {
  const points = [...html.matchAll(/<th scope="row">([A-Za-z]+(?: de)? \d{4})<\/th><td>([\d.]+)<\/td>/g)].map((m) => ({ month: m[1], value: +m[2] })).reverse();
  if (points.length < 3) return null;
  const W = 720, H = 300, left = 44, right = 60, top = 24, bottom = 40;
  const lo = Math.floor(Math.min(...points.map((p) => p.value)) / 20) * 20, hi = Math.ceil(Math.max(...points.map((p) => p.value)) / 20) * 20;
  const x = (i: number) => left + (i * (W - left - right)) / (points.length - 1);
  const y = (v: number) => top + ((hi - v) * (H - top - bottom)) / (hi - lo);
  const ticks = Array.from({ length: (hi - lo) / 20 + 1 }, (_, i) => lo + i * 20);
  const short = (m: string) => `${m.slice(0, 3)} ${m.slice(-4)}`;
  const last = points.length - 1;
  const [first, end] = [points[0], points[last]];
  const es = lang === "es";
  return (
    <figure className="mb-8 rounded-xl border border-line p-4 md:p-6">
      <figcaption className="font-bold">{es ? `Índice de precios de cajas de cartón corrugado, de ${first.month} a ${end.month}` : `Corrugated box price index, ${first.month} to ${end.month}`}</figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={es ? `El índice pasó de ${first.value} en ${first.month} a ${end.value} en ${end.month}` : `The index moved from ${first.value} in ${first.month} to ${end.value} in ${end.month}`} className="mt-3 h-auto w-full text-soft">
        {ticks.map((t) => <g key={t}><path d={`M${left} ${y(t)}H${W - right}`} stroke="var(--color-line)" /><text x={left - 8} y={y(t) + 5} textAnchor="end" fontSize="14" fill="currentColor">{t}</text></g>)}
        <path d={points.map((p, i) => `${i ? "L" : "M"}${x(i)} ${y(p.value)}`).join("")} fill="none" stroke="#2456b5" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
        {points.map((p, i) => (
          <g key={p.month} className="group">
            <rect x={x(i) - 22} y={top} width="44" height={H - top - bottom} fill="transparent" />
            <circle cx={x(i)} cy={y(p.value)} r={i === last ? 5 : 4} fill="#2456b5" stroke="#fff" strokeWidth="2" className="group-hover:[r:7px]" />
            <title>{p.month}: {p.value}</title>
          </g>
        ))}
        <text x={x(last) + 10} y={y(points[last].value) + 5} fontSize="16" fontWeight="700" fill="var(--color-ink)">{points[last].value}</text>
        {[0, Math.round(last / 2), last].map((i) => <text key={i} x={x(i)} y={H - 12} textAnchor="middle" fontSize="14" fill="currentColor">{short(points[i].month)}</text>)}
      </svg>
      <p className="mt-2 text-sm text-soft">{es ? `El eje vertical empieza en ${lo}, no en cero.` : `The vertical axis starts at ${lo}, not zero.`}</p>
    </figure>
  );
}
