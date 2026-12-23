"use client";
export const num = (s: string) => { const n = parseFloat(s.replace(/,/g, "")); return Number.isFinite(n) && n >= 0 ? n : 0; };

/** Labelled number field of the calculators. */
export function Num({ id, label, hint, value, onChange }: { id: string; label: string; hint?: string; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <label className="label" htmlFor={id}>{label}</label>
      <input className="field" id={id} inputMode="decimal" value={value} onChange={(e) => onChange(e.target.value)} aria-describedby={hint ? `${id}-h` : undefined} />
      {hint && <p id={`${id}-h`} className="mt-1 text-sm text-soft">{hint}</p>}
    </div>
  );
}
