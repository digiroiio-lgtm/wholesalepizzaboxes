/**
 * Equipment named on the site, in one place. Tables on pages and the planner read from here.
 * Every price is one seller's public listing on the date below, for a new unit without freight, installation or tax.
 */
export const PRICES_CHECKED = "2026-12-23";
export type EquipmentGroup = "deck" | "conveyor" | "mixer" | "prep";
export type Equipment = {
  id: string; model: string; group: EquipmentGroup;
  /** What it is, in a few words. */
  what: string;
  usd: number; seller: string; url: string;
  /** Set to true only for a link we are paid for. The table then says so next to it. */
  paid?: boolean;
  /** Outside width and depth in inches. */
  size?: [number, number];
  /** Rated 16 inch pizzas an hour at the bake time in `rating`. */
  perHour?: number; rating?: string;
  /** Mixers: pounds of thin-crust dough (50% water) and thicker dough (60% water) in one batch. */
  dough?: [number, number];
  power?: string;
};

export const equipment: Equipment[] = [
  { id: "ps520g", model: "Middleby Marshall PS520G-1", group: "conveyor", what: "Countertop gas conveyor, 18 inch belt", usd: 11100, seller: "Middleby shop", url: "https://shop.middleby.com/middleby-marshallr-ps520g-1-gas-countertop-conveyor-oven-impingement-heat-standard-single-belt-belt-1-oven-natural-gas-40000-btu.html", size: [42, 37.5], power: "Gas, 40,000 BTU" },
  { id: "y600", model: "Bakers Pride Y-600", group: "deck", what: "Single gas deck, 60 x 36 inch", usd: 14414, seller: "Middleby shop", url: "https://shop.middleby.com/bakers-prider-y-600-superdeck-gas-freestanding-deck-oven-lightstone-fibrament-cooking-surface-1-oven-natural-gas-120000-btu.html", size: [78, 43], perHour: 45, rating: "8 min bake", power: "Gas, 120,000 BTU" },
  { id: "l1132", model: "Lincoln 1132-000-U", group: "conveyor", what: "Electric conveyor, 18 inch belt", usd: 17047.25, seller: "PizzaOvens.com", url: "https://pizzaovens.com/new-equipment/lincoln-1132-000-u-1100-series-impinger-ii-express-electric-conveyor-ovens-w-28-long-baking-chamber-18-wide-conveyor-belt-stackable-208v-3ph/", size: [60.75, 47.5], perHour: 14, rating: "18 inch pizzas, 6.5 min bake", power: "Electric, 10 kW, three-phase" },
  { id: "ps638", model: "Middleby Marshall PS638G", group: "conveyor", what: "Gas conveyor", usd: 21347.14, seller: "Dealer price reported by How To Start Any Business", url: "https://howtostartanybusiness.com/start-a/pizza-business/cost/", perHour: 23, rating: "6 min bake", power: "Gas" },
  { id: "ps640", model: "Middleby Marshall PS640E", group: "conveyor", what: "Electric conveyor", usd: 27669, seller: "Dealer price reported by Oven Scars", url: "https://ovenscars.com/articles/cost-to-open-a-pizza-shop/", perHour: 50, rating: "6 min bake", power: "Electric" },
  { id: "y602", model: "Bakers Pride Y-602", group: "deck", what: "Two stacked gas decks", usd: 28329, seller: "Dealer price reported by Oven Scars", url: "https://ovenscars.com/articles/cost-to-open-a-pizza-shop/", size: [78, 43], perHour: 90, rating: "8 min bake", power: "Gas" },
  { id: "sp20", model: "Globe SP20", group: "mixer", what: "20 quart bench mixer", usd: 3190, seller: "KaTom", url: "https://www.katom.com/605-SP20.html", size: [18.25, 19.5], dough: [10, 20], power: "115 V, normal outlet" },
  { id: "sp60", model: "Globe SP60-3", group: "mixer", what: "60 quart floor mixer", usd: 17436, seller: "Dealer price reported by How To Start Any Business", url: "https://howtostartanybusiness.com/start-a/pizza-business/cost/", dough: [70, 70], power: "Three-phase" },
  { id: "hl600", model: "Hobart Legacy+ HL600", group: "mixer", what: "60 quart floor mixer", usd: 28136.49, seller: "Dealer price reported by Oven Scars", url: "https://ovenscars.com/articles/pizzeria-equipment-list-and-costs/", dough: [70, 70], power: "200 to 240 V" },
  { id: "mpf8201", model: "Atosa MPF8201GR", group: "prep", what: "44 inch, 1 door, 6 pans", usd: 2693, seller: "KaTom", url: "https://www.katom.com/344-MPF8201GR.html", size: [44.125, 34.125], power: "115 V, 2.3 A" },
  { id: "mpf8202", model: "Atosa MPF8202GR", group: "prep", what: "67 inch, 2 doors, 9 pans", usd: 3792, seller: "Metro Restaurant Supply", url: "https://metrorestaurantsupply.com/products/rf-ppt-002", size: [67.125, 34.125], power: "115 V, 2.8 A" },
  { id: "tpp67", model: "True TPP-AT-67-HC", group: "prep", what: "67 inch, 2 doors, 9 pans", usd: 6516.64, seller: "KaTom", url: "https://www.katom.com/598-TPPAT67HC.html", size: [67.375, 36.375], power: "115 V, 3.9 A" },
];

export const usd = (n: number, digits = 0) => n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: digits, maximumFractionDigits: digits });
const longDate = (d: string) => new Date(d + "T00:00:00Z").toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" });

/** Markdown table for `[[equipment:deck,conveyor]]` in a content file. */
export function equipmentTable(groups: string[]): string {
  const rows = groups.flatMap((g) => {
    const list = equipment.filter((e) => e.group === g);
    if (!list.length) throw new Error(`No equipment in group "${g}"`);
    return list;
  });
  const output = (e: Equipment) => e.dough ? `${e.dough[0]} lb thin / ${e.dough[1]} lb thicker dough` : e.perHour ? `${e.perHour} an hour (${e.rating})` : "Not in our source";
  const rated = rows.some((e) => e.dough || e.perHour);
  const head = ["Model", "What it is", ...(rated ? [rows[0].dough ? "Largest batch" : "16 inch pizzas"] : []), "Width x depth", "Power", "Listed price"];
  const line = (cells: string[]) => `| ${cells.join(" | ")} |`;
  const body = rows.map((e) => line([`**${e.model}**`, e.what, ...(rated ? [output(e)] : []), e.size ? `${Math.round(e.size[0])} x ${Math.round(e.size[1])} in.` : "Ask the seller", e.power ?? "", `[${usd(e.usd)}](${e.url})${e.paid ? " (paid link)" : ""}`]));
  const money = rows.some((e) => e.paid) ? "We earn a commission if you buy through a link marked \"paid link\". It does not change your price or our order." : "None of these links pay us.";
  return `${line(head)}\n${line(head.map(() => "---"))}\n${body.join("\n")}\n\nEach price is one public listing, checked ${longDate(PRICES_CHECKED)}, for a new unit without freight, installation or tax. ${money} We have not tested these machines.${rated ? " Outputs are the makers' figures." : ""}`;
}
