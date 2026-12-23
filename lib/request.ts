/** One request form serves quotes, samples and bids. The form and the API share these rules. */
export const needs = [
  { id: "quote", label: "A price quote" },
  { id: "samples", label: "Samples" },
  { id: "bid", label: "A bid for our RFP or annual tender" },
] as const;
export type Need = (typeof needs)[number]["id"];

export const options = {
  product: ["Pizza boxes, plain", "Pizza boxes, printed", "Produce or fruit boxes", "Seedling or plant boxes", "A-box / RSC cartons", "Paper in rolls or sheets", "Several of these"],
  supply: ["Full container to a US port", "Full container delivered to our door", "Pallets from New Jersey stock", "Second approved supplier", "Backup / emergency supply", "EU-made alternative to Türkiye or China", "Not sure yet"],
  problem: ["Quality changes between orders", "Damaged deliveries", "Late or short deliveries", "Print minimums too high", "Tariff or antidumping risk", "Price", "No problem, just comparing"],
  role: ["Pizza chain or franchise", "Distributor or importer", "Wholesaler or cash and carry", "Food manufacturer", "Grower, packer or nursery", "Independent pizzeria", "Other"],
  vendorRole: ["Alternate to our current vendor", "Main vendor", "Split award between vendors", "Price comparison only", "Not decided"],
  term: ["12 months", "24 months", "36 months", "One order", "Not decided"],
  sampleSizes: ["10 inch", "12 inch", "14 inch", "16 inch", "18 inch", "Other size or product"],
  sampleTypes: ["White, B-flute", "White, E-flute", "Kraft, B-flute", "Kraft, E-flute", "Printed example", "Grease-resistant", "Closest match to our current box", "Produce or seedling box", "Paper swatches"],
} as const;
export const MAX_SAMPLES = 4;

type Field = { key: string; label: string; for?: Need[]; required?: boolean; list?: boolean };
export const fields: Field[] = [
  { key: "product", label: "Product", for: ["quote", "bid"], required: true },
  { key: "supply", label: "How you want it supplied", for: ["quote"], required: true },
  { key: "sizes", label: "Sizes or dimensions", for: ["quote", "bid"], required: true },
  { key: "quantity", label: "Quantity per month", required: true },
  { key: "destination", label: "Destination port or ZIP code", for: ["quote", "bid"], required: true },
  { key: "problem", label: "Main problem with your current supply", for: ["quote", "bid"] },
  { key: "currentPrice", label: "Current price per box", for: ["quote"] },
  { key: "bidDue", label: "Bid due date", for: ["bid"], required: true },
  { key: "contractStart", label: "Contract start", for: ["bid"] },
  { key: "term", label: "Contract length", for: ["bid"], required: true },
  { key: "vendorRole", label: "Role you want to fill", for: ["bid"], required: true },
  { key: "bidLink", label: "Bid portal or document link", for: ["bid"] },
  { key: "sampleSizes", label: "Sample sizes", for: ["samples"], required: true, list: true },
  { key: "sampleTypes", label: "Sample types", for: ["samples"], required: true, list: true },
  { key: "sampleAddress", label: "Delivery address for samples", for: ["samples"], required: true },
  { key: "sampleDate", label: "Date you need the samples", for: ["samples"] },
  { key: "name", label: "Your name", required: true },
  { key: "company", label: "Company", required: true },
  { key: "email", label: "Work email", required: true },
  { key: "phone", label: "Phone" },
  { key: "role", label: "Type of business", required: true },
  { key: "message", label: "Message" },
  { key: "lang", label: "Page language" },
];
export const applies = (f: Field, chosen: Need[]) => !f.for || f.for.some((n) => chosen.includes(n));

type Parsed = { error: string } | { spam: true } | { email: string; subject: string; text: string };
export function parseRequest(body: unknown): Parsed {
  if (!body || typeof body !== "object" || Array.isArray(body)) return { error: "The form could not be read." };
  const raw = body as Record<string, unknown>;
  const list = (k: string) => (Array.isArray(raw[k]) ? raw[k] : [raw[k]]).filter((v): v is string => typeof v === "string" && !!v.trim()).slice(0, 12).map((v) => v.trim().slice(0, 100));
  const get = (k: string) => { const v = raw[k]; return typeof v === "string" ? v.trim().slice(0, 3000) : ""; };
  if (get("website")) return { spam: true }; // honeypot

  const asked = list("needs");
  // Pages opened before samples and bids existed send no "needs".
  const chosen: Need[] = "needs" in raw ? needs.map((n) => n.id).filter((id) => asked.includes(id)) : ["quote"];
  if (!chosen.length) return { error: "Please choose a quote, samples or a bid." };

  const used = fields.filter((f) => applies(f, chosen));
  const value = (f: Field) => (f.list ? list(f.key).join(", ") : get(f.key));
  const missing = used.filter((f) => f.required && !value(f));
  if (missing.length) return { error: `Please fill in: ${missing.map((f) => f.label.toLowerCase()).join(", ")}.` };
  if (chosen.includes("samples") && list("sampleTypes").length > MAX_SAMPLES) return { error: `Please choose up to ${MAX_SAMPLES} sample types.` };
  const email = get("email");
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)) return { error: "Please check the email address." };

  const tags = chosen.map((n) => (n === "bid" ? `Bid due ${get("bidDue")}` : n === "samples" ? "Samples" : "Quote"));
  return {
    email,
    subject: `${tags.join(" + ")}: ${get("company")}, ${get("quantity")} per month`.replace(/[\r\n]+/g, " ").slice(0, 180),
    text: [`Request: ${tags.join(" + ")}`, ...used.map((f) => `${f.label}: ${value(f) || "-"}`)].join("\n"),
  };
}
