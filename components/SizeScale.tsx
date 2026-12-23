import { translate, type Lang } from "@/lib/i18n";

const sizes = [8, 10, 12, 14, 16, 18, 20];

/** Lids of the seven box sizes drawn to the same scale, one inch = 8 units. */
export function SizeScale({ current, lang }: { current?: number; lang: Lang }) {
  const t = translate(lang);
  const gap = 12, inch = 8;
  const before = (i: number) => sizes.slice(0, i).reduce((sum, s) => sum + s * inch + gap, 0);
  const boxes = sizes.map((s, i) => ({ s, x: before(i) }));
  return (
    <figure className="my-8 rounded-xl bg-board p-5 md:p-7">
        <svg viewBox={`0 0 ${before(sizes.length) - gap} 200`} role="img" aria-label={t("Pizza box lids from 8 to 20 inches, drawn to the same scale")} className="h-auto w-full">
          {boxes.map(({ s, x }) => {
            const w = s * inch, y = 160 - w, on = s === current;
            return (
              <g key={s}>
                <rect x={x + 1} y={y + 1} width={w - 2} height={w - 2} rx="4" fill={on ? "var(--color-kraft)" : "#fff"} stroke={on ? "var(--color-night)" : "#b08a5c"} strokeWidth="2" />
                <circle cx={x + w / 2} cy={y + w / 2} r={w / 2 - 7} fill="none" stroke={on ? "var(--color-night)" : "#b08a5c"} strokeWidth="1.5" strokeDasharray="4 4" />
                <text x={x + w / 2} y="192" textAnchor="middle" fontSize="28" fontWeight={on ? 800 : 600} fill="var(--color-ink)">{s}″</text>
              </g>
            );
          })}
        </svg>
      <figcaption className="mt-3 text-sm text-soft">{t("Sizes in inches, drawn to the same scale. The dashed circle is the largest pizza that fits flat.")}</figcaption>
    </figure>
  );
}
