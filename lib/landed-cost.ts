/**
 * Landed cost model. Pure functions, no I/O.
 * Market inputs carry a date and a source; update them here when rates move.
 */
export const RATES_CHECKED = "2026-12-23";

export type PortId = "nynj" | "miami" | "everglades" | "jacksonville" | "savannah";
export type OriginId = "turkey" | "greece" | "italy" | "egypt" | "china";

export const ports: { id: PortId; name: string; href: string }[] = [
  { id: "nynj", name: "New York / New Jersey", href: "/ports/new-york-new-jersey" },
  { id: "miami", name: "Miami", href: "/ports/miami" },
  { id: "everglades", name: "Port Everglades", href: "/ports/port-everglades" },
  { id: "jacksonville", name: "Jacksonville", href: "/ports/jacksonville" },
  { id: "savannah", name: "Savannah", href: "/ports/savannah" },
];

/** One published 40 ft quote or index. `days` is door-closed ocean transit as listed. */
export type Lane = { usd: number; days?: number; note: string };
type Origin = { id: OriginId; name: string; dutyPct: number; dutyNote: string; /** Open US antidumping case on pizza boxes: lowest margin alleged at initiation, 91 FR 67276. Not a duty rate. */ allegedPct?: number; lanes: Partial<Record<PortId, Lane>> };

const usec: Lane = { usd: 8341, note: "Baltic/Freightos China to US East Coast index, 11 Dec 2026" };
export const origins: Origin[] = [
  { id: "turkey", name: "Türkiye", dutyPct: 12.5, dutyNote: "Free general rate plus 12.5% Section 301 (91 FR 47318)", allegedPct: 51.27, lanes: {
    nynj: { usd: 3472, days: 41, note: "Ambarli, valid to 29 Dec 2026. A 17-day sailing was listed at $2,721" },
    miami: { usd: 3472, days: 41, note: "Istanbul, valid to 29 Dec 2026" },
    everglades: { usd: 2932, days: 43, note: "Izmit, expired 27 Nov 2026" },
    savannah: { usd: 3412, days: 36, note: "Mersin, valid to 30 Dec 2026" } } },
  { id: "greece", name: "Greece", dutyPct: 10, dutyNote: "EU goods: 10% total. A 15% rate was proposed on 3 Dec 2026", lanes: {
    nynj: { usd: 2505, days: 31, note: "Piraeus, valid to 29 Dec 2026" },
    miami: { usd: 2505, days: 29, note: "Piraeus, valid to 24 Dec 2026" },
    savannah: { usd: 2248, days: 19, note: "Piraeus, valid to 27 Dec 2026" } } },
  { id: "italy", name: "Italy", dutyPct: 10, dutyNote: "EU goods: 10% total. A 15% rate was proposed on 3 Dec 2026", lanes: {
    nynj: { usd: 2482, days: 18, note: "La Spezia, valid to 26 Dec 2026" },
    miami: { usd: 3306, days: 24, note: "Naples, valid to 4 Jan 2027" },
    savannah: { usd: 1613, days: 22, note: "Genoa, expired 1 Dec 2026" } } },
  { id: "egypt", name: "Egypt", dutyPct: 12.5, dutyNote: "Free general rate plus 12.5% Section 301 (91 FR 47318)", lanes: {
    nynj: { usd: 3365, days: 26, note: "Damietta, valid to 5 Jan 2027" },
    miami: { usd: 3773, note: "Alexandria, expired 10 Nov 2026" },
    savannah: { usd: 3365, days: 30, note: "Damietta, valid to 5 Jan 2027" } } },
  { id: "china", name: "China", dutyPct: 37.5, dutyNote: "25% Section 301 List 3 plus 12.5% Section 301 (forced labor)", allegedPct: 97.71, lanes: {
    nynj: { usd: 7386, note: "Drewry WCI Shanghai to New York, 10 Dec 2026" },
    miami: usec, everglades: usec, jacksonville: usec, savannah: usec } },
];

const IN3_TO_M3 = 1.6387e-5;
/** 40HC: about 76 m3 inside, 85% filled. Cargo capped at 44,000 lb for US roads. */
export const USABLE_M3 = 76 * 0.85;
export const MAX_LB = 44000;

export type Box = { id: string; name: string; m3: number; lb: number };

/**
 * Flat pizza box blank. The formula reproduces a published 16 x 16 x 2 in. B-flute box
 * (40 9/16 x 20 in. flat, 26 lb per 50) and a 6.2 in. bundle height per 50.
 */
export function pizzaBox(size: number, flute: "B" | "E", depth = size >= 16 ? 2 : 1.75): Box {
  const area = (2 * size + 4 * depth + 0.56) * (size + 2 * depth);
  return {
    id: `${size}${flute}`, name: `${size} in. pizza box, ${flute}-flute`,
    m3: area * (flute === "B" ? 0.124 : 0.065) * IN3_TO_M3,
    lb: (area / 144) * (flute === "B" ? 0.0924 : 0.0852),
  };
}
export const boxes: Box[] = [
  ...[10, 12, 14, 16, 18].flatMap((s) => [pizzaBox(s, "B"), pizzaBox(s, "E")]),
  { id: "tray", name: "Produce tray, 600 x 400 mm die-cut (estimate)", m3: 0.0025, lb: 1.1 },
  { id: "rsc", name: "A-box / RSC, 12 x 12 x 12 in. (estimate)", m3: 0.00297, lb: 1.05 },
];
export const perContainer = (b: Box) => Math.floor(Math.min(USABLE_M3 / b.m3, MAX_LB / b.lb) / 100) * 100;

/** CMA CGM US import tariff effective 22 Feb 2026, 40 ft dry, after 4 free working days. [last day of tier, USD per day] */
const TIERS_NYNJ: [number, number][] = [[8, 370], [13, 460], [29, 580], [Infinity, 710]];
const TIERS_US: [number, number][] = [[9, 295], [14, 355], [Infinity, 395]];
export const FREE_DAYS = 4;
export function demurrage(port: PortId, days: number): number {
  const tiers = port === "nynj" ? TIERS_NYNJ : TIERS_US;
  let total = 0;
  for (let d = FREE_DAYS + 1; d <= days; d++) total += tiers.find(([last]) => d <= last)![1];
  return total;
}

/** CBP merchandise processing fee, fiscal year 2027 limits; harbor maintenance fee. */
export const mpf = (value: number) => Math.min(670.86, Math.max(34.58, value * 0.003464));
export const hmf = (value: number) => value * 0.00125;

export type Input = {
  box: Box; qty: number; fob: number; dutyPct: number; freight: number; daysAtPort: number;
  /** Per container: port drayage to the warehouse or dock */ drayage: number;
  /** Per shipment: customs broker, ISF, bond */ entry: number;
  /** Per m3 of goods: storage, handling and local delivery. 0 for direct container delivery */ stockPerM3: number;
};
export function landedCost(port: PortId, i: Input) {
  const containers = Math.ceil(i.qty / perContainer(i.box));
  const goods = i.qty * i.fob;
  const lines = {
    goods,
    freight: i.freight * containers,
    duty: (goods * i.dutyPct) / 100,
    fees: mpf(goods) + hmf(goods) + i.entry,
    demurrage: demurrage(port, i.daysAtPort) * containers,
    drayage: i.drayage * containers,
    stock: i.stockPerM3 * i.box.m3 * i.qty,
  };
  const total = Object.values(lines).reduce((a, b) => a + b, 0);
  return { containers, ...lines, total, perBox: total / i.qty, freightShare: lines.freight / total };
}
