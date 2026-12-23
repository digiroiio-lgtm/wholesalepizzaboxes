/** Business details. Values that must be real before launch come from environment variables. */
export const site = {
  name: "Wholesale Pizza Boxes",
  url: "https://wholesalepizzaboxes.com",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "sales@wholesalepizzaboxes.com",
  /** Shown only when set, e.g. "+1 201 555 0100". */
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "",
  description:
    "Container supply of corrugated pizza boxes and value-added corrugated packaging, made in Europe and Türkiye for US chains, distributors and importers.",
};

export const nav = [
  { label: "Pizza boxes", href: "/pizza-boxes" },
  { label: "Sizes", href: "/sizes" },
  { label: "Other boxes", href: "/corrugated-boxes" },
  { label: "Ports & delivery", href: "/ports" },
  { label: "Samples", href: "/request-samples" },
  { label: "Guides", href: "/guides" },
  { label: "Calculator", href: "/landed-cost-calculator" },
];

export const footer = [
  { heading: "Products", links: [
    ["Pizza boxes", "/pizza-boxes"], ["Custom printed", "/custom-printed-pizza-boxes"], ["Private label", "/private-label-pizza-boxes"],
    ["Produce boxes", "/produce-boxes"], ["Seedling boxes", "/seedling-boxes"], ["A-box / RSC cartons", "/rsc-boxes"], ["Wholesale paper", "/wholesale-paper"] ] },
  { heading: "Supply", links: [
    ["Vendor for RFPs", "/pizza-box-vendor"], ["Supply program", "/supply-program"], ["Made in Europe", "/sourcing/europe"], ["Made in Türkiye", "/sourcing/turkey"], ["US ports compared", "/ports"],
    ["New Jersey stock program", "/new-jersey-stock-program"], ["Backup supplier", "/backup-pizza-box-supplier"], ["Landed cost calculator", "/landed-cost-calculator"] ] },
  { heading: "Learn", links: [
    ["Buying guides", "/guides"], ["Box sizes", "/sizes"], ["Antidumping case", "/guides/pizza-box-antidumping-case"], ["RFP template", "/guides/pizza-box-rfp-template"], ["Comparisons", "/compare"], ["Who we supply", "/industries"], ["FAQ", "/faq"] ] },
  { heading: "Company", links: [["About", "/about"], ["Contact", "/contact"], ["Request a quote", "/get-quote"], ["Request samples", "/request-samples"], ["Privacy", "/privacy"]] },
] as { heading: string; links: [string, string][] }[];
