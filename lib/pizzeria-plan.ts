import { equipment, type Equipment } from "./equipment.ts";
import { boxes, perContainer } from "./landed-cost.ts";

/** How a starter equipment budget can be divided, in percent. Our planning assumption, meant to be typed over. */
export const businessTypes = {
  takeaway: { name: "Takeout and delivery shop", split: [32, 13, 22, 15, 8, 7, 3] },
  dinein: { name: "Dine-in pizzeria", split: [30, 12, 20, 15, 8, 12, 3] },
  truck: { name: "Food truck or pop-up", split: [34, 9, 19, 22, 7, 6, 3] },
} as const;
export type BusinessType = keyof typeof businessTypes;
export const budgetLines = ["Oven", "Dough mixer and dough prep", "Refrigeration and prep table", "Ventilation and sinks", "Pans, peels and small tools", "POS and front counter", "Opening packaging"];

/** Ounces of dough in a hand-tossed pizza (Pizza Today) and ounces of sauce and cheese (Burke portion guide). */
export const portions = { 12: { dough: 11, sauce: 4, cheese: 6 }, 14: { dough: 15, sauce: 5.75, cheese: 7 }, 16: { dough: 19.5, sauce: 7, cheese: 10.5 } } as const;
export type PizzaSize = keyof typeof portions;
export const pizzaSizes = [12, 14, 16] as const;

/** Real service rarely loads every deck on time, so plan on 80% of the rated output (KaTom sizing guide). */
export const USABLE = 0.8;
/** Largest batch of 50% hydration dough by mixer bowl, the lower of the Hobart and Globe charts. [quarts, pounds] */
export const mixers: [number, number][] = [[20, 10], [30, 20], [40, 32], [60, 70], [80, 90], [140, 190]];

export type OvenPick = { oven: Equipment; units: number; perHour: number; usd: number };
/** Ovens that meet a peak hour, using as many units as needed, cheapest first. */
export function ovenPicks(peak: number): OvenPick[] {
  return equipment.filter((e) => e.perHour).map((oven) => {
    const units = Math.max(1, Math.ceil(peak / (oven.perHour! * USABLE)));
    return { oven, units, perHour: Math.round(units * oven.perHour! * USABLE), usd: units * oven.usd };
  }).sort((a, b) => a.usd - b.usd);
}
export function mixerFor(doughLb: number): { quarts: number; batches: number } {
  const fits = mixers.find(([, lb]) => doughLb / lb <= 3) ?? mixers[mixers.length - 1];
  return { quarts: fits[0], batches: Math.max(1, Math.ceil(doughLb / fits[1])) };
}
export const boxesPerMonth = (daily: number, boxedPct: number, days = 30) => Math.round(daily * (Math.min(100, boxedPct) / 100) * days);
/** Share of a 40 ft container that a number of B-flute boxes fills. */
export const containerShare = (count: number, size: number) => count / perContainer(boxes.find((b) => b.id === `${size}B`)!);

export type PlanInput = { type: BusinessType; budget: number; daily: number; boxedPct: number; peakPct: number; size: PizzaSize; shops: number };
export function plan(i: PlanInput) {
  const peak = Math.ceil(i.daily * (Math.min(100, i.peakPct) / 100));
  const doughLb = Math.round((i.daily * portions[i.size].dough) / 16);
  const { split } = businessTypes[i.type];
  const lines = budgetLines.map((name, n) => ({ name, usd: Math.round((i.budget * split[n]) / 100), pct: split[n] }));
  const monthly = boxesPerMonth(i.daily, i.boxedPct) * Math.max(1, i.shops);
  return { peak, doughLb, lines, monthly, ovens: ovenPicks(peak), mixer: mixerFor(doughLb), share: containerShare(monthly, i.size) };
}
