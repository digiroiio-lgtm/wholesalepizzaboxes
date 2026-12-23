/** Pizza franchise brands in the US. Money, fees and shop counts come from each brand's 2026 Franchise Disclosure Document (FDD). */
import { usd } from "./equipment.ts";

export const FRANCHISES_CHECKED = "December 23, 2026";

export type StateStatus = "open" | "limited" | "multi" | "later" | "closed" | "ask" | "insiders";
export type Franchise = {
  id: string; name: string;
  /** Initial franchise fee for a first shop. */
  fee: [number, number];
  invest: [number, number]; investNote?: string;
  /** Share of sales. Null when the brand charges on something else. */
  royalty: number | null; royaltyText: string;
  /** Advertising the owner should plan for, as a share of sales. */
  ads: number | null; adsText: string;
  units: [number, number]; unitsOf: "all" | "franchised" | "traditional";
  /** Minimum cash and net worth the brand publishes. */
  cash?: number; netWorth?: number;
  /** Who the brand wants. "one": no rule for several shops found on its pages. */
  wants: "one" | "several" | "insiders"; who: string;
  states?: Partial<Record<"open" | "limited" | "multi" | "later" | "closed", string>>; statesNote: string;
  fddDate: string; fdd: string; brand: string;
};

const rf = (name: string) => `https://www.restfinance.com/app/pdf/fdd/${name}-2025.pdf`;

export const stateNames: Record<string, string> = Object.fromEntries("AL Alabama|AK Alaska|AZ Arizona|AR Arkansas|CA California|CO Colorado|CT Connecticut|DE Delaware|FL Florida|GA Georgia|HI Hawaii|ID Idaho|IL Illinois|IN Indiana|IA Iowa|KS Kansas|KY Kentucky|LA Louisiana|ME Maine|MD Maryland|MA Massachusetts|MI Michigan|MN Minnesota|MS Mississippi|MO Missouri|MT Montana|NE Nebraska|NV Nevada|NH New Hampshire|NJ New Jersey|NM New Mexico|NY New York|NC North Carolina|ND North Dakota|OH Ohio|OK Oklahoma|OR Oregon|PA Pennsylvania|RI Rhode Island|SC South Carolina|SD South Dakota|TN Tennessee|TX Texas|UT Utah|VT Vermont|VA Virginia|WA Washington|WV West Virginia|WI Wisconsin|WY Wyoming".split("|").map((s) => [s.slice(0, 2), s.slice(3)]));

export const franchises: Franchise[] = [
  { id: "dominos", name: "Domino's", fee: [0, 10000], invest: [231450, 743500], investNote: "Traditional shop on a leased site", royalty: 5.5, royaltyText: "5.5% of sales", ads: 4, adsText: "4% national, plus 1 to 4% where a local co-op exists", units: [6458, 6974], unitsOf: "franchised", wants: "insiders", who: "Current Domino's managers with at least a year in the job", statesNote: "You apply from inside the company, so there is no public list of open states.", fddDate: "April 1, 2026, amended July 29", fdd: rf("Dominos"), brand: "https://biz.dominos.com/about-us/franchising/" },
  { id: "papa-johns", name: "Papa Johns", fee: [5000, 25000], invest: [281485, 890267], royalty: 5, royaltyText: "5% of sales", ads: 6, adsText: "6% of sales", units: [3180, 3294], unitsOf: "all", wants: "several", who: "Experienced operators who will run several shops", states: { limited: "NY MA CA UT KS IA" }, statesNote: "The brand names New York, Greater Boston, Los Angeles, Salt Lake City, Topeka and Cedar Rapids.", fddDate: "March 31, 2026", fdd: rf("Papa-Johns"), brand: "https://franchise.papajohns.com/available-markets" },
  { id: "marcos", name: "Marco's Pizza", fee: [25000, 25000], invest: [286477, 811186], royalty: 5.5, royaltyText: "5.5% of sales, may rise to 6%", ads: 5, adsText: "1% brand fund and 4% national", units: [1063, 1184], unitsOf: "all", cash: 200000, netWorth: 600000, wants: "one", who: "Owners with a credit score of 680 or more", states: { open: "AL AZ AR CO CT DE FL GA ID IA KS KY LA ME MA MS MO MT NE NV NH NJ NM NC OH OK OR SC SD TN TX UT VT WV WY", later: "AK" }, statesNote: "The brand has a page for each open state.", fddDate: "April 18, 2026", fdd: rf("Marcos-Pizza"), brand: "https://www.marcosfranchising.com/franchising/states/" },
  { id: "little-caesars", name: "Little Caesars", fee: [20000, 20000], invest: [376500, 1769200], royalty: 6, royaltyText: "6% of sales, at least $300 a week", ads: 7, adsText: "Up to 7% of sales", units: [4173, 4374], unitsOf: "all", cash: 200000, netWorth: 400000, wants: "one", who: "Owners who meet the cash and net worth minimums", states: { open: Object.keys(stateNames).join(" ") }, statesNote: "All 50 states are listed, but often only for named cities.", fddDate: "March 27, 2026", fdd: "https://www.nasaaefd.org/Franchise/Actions/DownloadFile.ashx?DocId=281890&isRegistered=true", brand: "https://franchise.littlecaesars.com/" },
  { id: "pizza-hut", name: "Pizza Hut", fee: [25000, 25000], invest: [670000, 2130000], investNote: "By format, without buying land or a building", royalty: 6, royaltyText: "6% of sales, 6.5% in some cases", ads: 4.75, adsText: "4.75% of sales", units: [5323, 5031], unitsOf: "all", wants: "several", who: "Groups ready for five or more shops", statesNote: "No public list of open states. The brand got a new owner on September 1, 2026.", fddDate: "March 25, 2026, amended October 8", fdd: rf("Pizza-Hut"), brand: "https://franchise.pizzahut.com/restaurants/" },
  { id: "hungry-howies", name: "Hungry Howie's", fee: [25000, 25000], invest: [238982, 697322], royalty: 5.5, royaltyText: "5.5% of sales, at least $360 a period", ads: 7, adsText: "7% of sales", units: [530, 494], unitsOf: "all", cash: 220000, netWorth: 650000, wants: "one", who: "Owners with a credit score of 680 or more. Veterans pay half the fee", states: { open: "AL AZ AR CO FL GA IN KY MI NV NC OH OK SC TN TX UT", multi: "CT DE ID IL IA KS LA ME MA MN MS MO MT NE NH NJ NM NY ND PA RI SD VT WV WI WY", closed: "AK CA HI MD OR VA WA" }, statesNote: "In new states the brand wants an owner for three or more shops.", fddDate: "April 15, 2026", fdd: rf("Hungry-Howies"), brand: "https://franchising.hungryhowies.com/pizza-franchise-for-sale/" },
  { id: "jets", name: "Jet's Pizza", fee: [30000, 30000], invest: [627500, 843000], royalty: null, royaltyText: "12% of what you buy, at least $1,200 a month", ads: null, adsText: "Up to 2% of what you buy, plus up to 10% regional", units: [407, 474], unitsOf: "all", cash: 350000, wants: "one", who: "Owner-operators: every shop needs a managing partner", statesNote: "The brand shows open and closed states on its own map.", fddDate: "April 30, 2026", fdd: rf("Jets-Pizza"), brand: "https://franchise.jetspizza.com/get-started-today/" },
  { id: "papa-murphys", name: "Papa Murphy's", fee: [25000, 25000], invest: [450330, 693450], royalty: 5, royaltyText: "5% of sales", ads: 7, adsText: "2% brand fund and at least 5% local", units: [1145, 965], unitsOf: "franchised", cash: 125000, netWorth: 350000, wants: "one", who: "Owners of a take-and-bake shop, with no baking on site", states: { open: "AL AZ AR CA CO FL GA IL IN IA KS KY LA MI MN MS MO MT NE NV NM NC OK SC TN TX UT VA WI", limited: "HI" }, statesNote: "Taken from the brand's list of growth markets.", fddDate: "March 27, 2026", fdd: "https://fddtable.com/franchise/papa-murphys/", brand: "https://papamurphysfranchise.com/research/available-growth-markets-for-rapidly-expanding-franchise/" },
  { id: "mountain-mikes", name: "Mountain Mike's", fee: [30000, 30000], invest: [356000, 993946], royalty: 5, royaltyText: "5% of sales", ads: 3, adsText: "Up to 1% brand fund and up to 2% local co-op", units: [265, 321], unitsOf: "all", cash: 150000, netWorth: 450000, wants: "one", who: "Owners who meet the cash and net worth minimums", states: { open: "CA AZ ID NV OR UT CO TX WA WI FL OK AR TN VA", later: "NM KS MO GA NC SC" }, statesNote: "Strongest in California and the West.", fddDate: "April 13, 2026", fdd: rf("Mountain-Mikes-Pizza"), brand: "https://mountainmikesfranchise.com/where-were-growing/" },
  { id: "donatos", name: "Donatos", fee: [30000, 30000], invest: [546637, 1060537], royalty: 4, royaltyText: "4% of sales", ads: 5, adsText: "5% of sales in total", units: [173, 179], unitsOf: "traditional", cash: 300000, netWorth: 1000000, wants: "several", who: "Owners ready for two or more shops", states: { open: "AL FL GA IN KY MD NC OH OK PA SC TN TX VA WV", later: "AR CT DE IL IA KS LA ME MA MI MN MS MO NE NJ NY ND RI SD VT WI", closed: "AK AZ CA CO HI ID MT NV NM OR UT WA WY" }, statesNote: "The brand sorts states into now, future and not planned.", fddDate: "April 29, 2026", fdd: rf("Donatos-Pizza"), brand: "https://www.donatospizzafranchise.com/available-territories/" },
  { id: "blaze", name: "Blaze Pizza", fee: [30000, 30000], invest: [757000, 1297100], royalty: 5, royaltyText: "5% of sales", ads: 4, adsText: "2% brand fund, may rise to 4%, and 2% local", units: [303, 230], unitsOf: "all", cash: 200000, netWorth: 500000, wants: "several", who: "Mostly owners who will open several shops", states: { open: "NY NJ PA MA GA NC SC TN IL OH MI IN WI TX AZ CO WA OR", limited: "FL CA" }, statesNote: "Florida and California are marked as limited.", fddDate: "April 30, 2026", fdd: "https://fddindex.com/brand/blaze-pizza/", brand: "https://www.blazepizza.com/franchising" },
  { id: "mod", name: "MOD Pizza", fee: [30000, 30000], invest: [924732, 1220633], royalty: 5, royaltyText: "5% of sales", ads: 4, adsText: "2% brand fund, may rise to 3%, and 2% local", units: [531, 449], unitsOf: "all", wants: "several", who: "A small number of partners with several shops", statesNote: "No public list of open states.", fddDate: "April 20, 2026", fdd: "https://fddindex.com/brand/mod-pizza/", brand: "https://modpizza.com/franchising/" },
];

export const statusLabel: Record<StateStatus, string> = { open: "On the brand's list", limited: "Named areas only", multi: "Three or more shops only", later: "Planned for later", closed: "Not now", ask: "Ask the brand", insiders: "Own managers only" };

export function statusIn(f: Franchise, state: string): StateStatus {
  if (f.wants === "insiders") return "insiders";
  for (const k of ["open", "limited", "multi", "later", "closed"] as const) if (f.states?.[k]?.split(" ").includes(state)) return k;
  return "ask";
}

/** Net change in shops from the start of 2023 to the end of 2025, in percent. */
export const growth = (f: Franchise) => ((f.units[1] - f.units[0]) / f.units[0]) * 100;
/** Royalty and advertising on a yearly sales figure. Null when the brand does not charge on sales. */
export const yearlyFees = (f: Franchise, sales: number) => (f.royalty === null || f.ads === null ? null : Math.round((sales * (f.royalty + f.ads)) / 100));

export const sorts = { cost: "Lowest opening cost", cash: "Lowest cash needed", fees: "Lowest yearly fees", growth: "Fastest growth", size: "Most shops" } as const;
export type Sort = keyof typeof sorts;
const last = Number.MAX_SAFE_INTEGER;
const rank: Record<Sort, (f: Franchise) => number> = {
  cost: (f) => f.invest[0], cash: (f) => f.cash ?? last, fees: (f) => yearlyFees(f, 1e6) ?? last, growth: (f) => -growth(f), size: (f) => -f.units[1],
};

/** Brands that fit. A brand that does not publish its cash minimum or its states stays in, so the reader can ask. */
export function findFranchises(q: { cash?: number; state?: string; oneShop?: boolean; sort: Sort }): Franchise[] {
  return franchises
    .filter((f) => !q.cash || !f.cash || f.cash <= q.cash)
    .filter((f) => !q.oneShop || (f.wants === "one" && (!q.state || statusIn(f, q.state) !== "multi")))
    .filter((f) => !q.state || !["later", "closed"].includes(statusIn(f, q.state)))
    .sort((a, b) => rank[q.sort](a) - rank[q.sort](b));
}

export const range = ([a, b]: [number, number]) => (a === b ? usd(a) : `${usd(a)} to ${usd(b)}`);
export const signed = (n: number) => `${n > 0 ? "+" : n < 0 ? "−" : ""}${Math.abs(n).toFixed(1)}%`;
const n0 = (n: number) => n.toLocaleString("en-US");
const unitsOf = { all: "", franchised: ", franchised only", traditional: ", traditional shops" };
export const unitsText = (f: Franchise) => `${n0(f.units[0])} to ${n0(f.units[1])}${unitsOf[f.unitsOf]}`;

/** Markdown tables used in the guides, so that every page shows the same figures. */
export function franchiseTable(kind: string): string {
  const table = (head: string[], rows: string[][]) => [head, head.map(() => "---"), ...rows].map((r) => `| ${r.join(" | ")} |`).join("\n");
  if (kind === "cost") return table(["Brand", "Total to open", "Franchise fee", "Cash you need"], findFranchises({ sort: "cost" }).map((f) => [f.name, range(f.invest), range(f.fee), f.cash ? usd(f.cash) : "Not published"]));
  if (kind === "growth") return table(["Brand", "Change", "US shops, start of 2023 to end of 2025"], findFranchises({ sort: "growth" }).map((f) => [f.name, signed(growth(f)), unitsText(f)]));
  if (kind === "fees") return table(["Brand", "Royalty", "Advertising", "On $800,000 of sales"], findFranchises({ sort: "fees" }).map((f) => { const y = yearlyFees(f, 800000); return [f.name, f.royaltyText, f.adsText, y === null ? "Depends on purchases" : `${usd(y)} a year`]; }));
  throw new Error(`Unknown franchise table: ${kind}`);
}
