import type { Lang } from "./i18n.ts";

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

type Link = { label: string; href: string };
export const nav: Record<Lang, Link[]> = { en: [
  { label: "Pizza boxes", href: "/pizza-boxes" },
  { label: "Sizes", href: "/sizes" },
  { label: "Other boxes", href: "/corrugated-boxes" },
  { label: "Ports & delivery", href: "/ports" },
  { label: "Samples", href: "/request-samples" },
  { label: "Guides", href: "/guides" },
  { label: "Calculator", href: "/landed-cost-calculator" },
], es: [
  { label: "Cajas para pizza", href: "/es/cajas-para-pizza" },
  { label: "Medidas", href: "/es/medidas-de-cajas-para-pizza" },
  { label: "Precios", href: "/es/precio-de-cajas-para-pizza" },
  { label: "Importación", href: "/es/importar-cajas-para-pizza" },
  { label: "Muestras", href: "/es/solicitar-muestras" },
] };
/** Extra links shown only in the mobile menu. */
export const mobileExtra: Record<Lang, Link[]> = { en: [{ label: "FAQ", href: "/faq" }, { label: "Contact", href: "/contact" }], es: [{ label: "Proveedor para licitaciones", href: "/es/proveedor-de-cajas-para-pizza" }] };
export const actions: Record<Lang, { quote: string; samples: string; privacy: string }> = {
  en: { quote: "/get-quote", samples: "/request-samples", privacy: "/privacy" },
  es: { quote: "/es/solicitar-cotizacion", samples: "/es/solicitar-muestras", privacy: "/es/privacidad" },
};

type Column = { heading: string; links: [string, string][] };
export const footer: Record<Lang, Column[]> = { en: [
  { heading: "Products", links: [
    ["Pizza boxes", "/pizza-boxes"], ["Custom printed", "/custom-printed-pizza-boxes"], ["Private label", "/private-label-pizza-boxes"],
    ["Produce boxes", "/produce-boxes"], ["Seedling boxes", "/seedling-boxes"], ["A-box / RSC cartons", "/rsc-boxes"], ["Wholesale paper", "/wholesale-paper"] ] },
  { heading: "Supply", links: [
    ["Vendor for RFPs", "/pizza-box-vendor"], ["Supply program", "/supply-program"], ["Made in Europe", "/sourcing/europe"], ["Made in Türkiye", "/sourcing/turkey"], ["US ports compared", "/ports"],
    ["New Jersey stock program", "/new-jersey-stock-program"], ["Backup supplier", "/backup-pizza-box-supplier"], ["Landed cost calculator", "/landed-cost-calculator"] ] },
  { heading: "Learn", links: [
    ["Buying guides", "/guides"], ["Box sizes", "/sizes"], ["Antidumping case", "/guides/pizza-box-antidumping-case"], ["RFP template", "/guides/pizza-box-rfp-template"], ["Comparisons", "/compare"], ["Who we supply", "/industries"], ["FAQ", "/faq"] ] },
  { heading: "Company", links: [["About", "/about"], ["Contact", "/contact"], ["Request a quote", "/get-quote"], ["Request samples", "/request-samples"], ["Privacy", "/privacy"]] },
], es: [
  { heading: "Productos", links: [["Cajas para pizza", "/es/cajas-para-pizza"], ["Cajas personalizadas", "/es/cajas-para-pizza-personalizadas"], ["Medidas", "/es/medidas-de-cajas-para-pizza"]] },
  { heading: "Suministro", links: [["Proveedor para licitaciones", "/es/proveedor-de-cajas-para-pizza"], ["Inventario en Nueva Jersey", "/es/inventario-nueva-jersey"], ["Proveedor de respaldo", "/es/proveedor-de-respaldo"], ["Puerto de Miami", "/es/puerto-de-miami"]] },
  { heading: "Guías", links: [["Precio por caja", "/es/precio-de-cajas-para-pizza"], ["Cómo importar", "/es/importar-cajas-para-pizza"]] },
  { heading: "Contacto", links: [["Solicitar cotización", "/es/solicitar-cotizacion"], ["Pedir muestras", "/es/solicitar-muestras"], ["Privacidad", "/es/privacidad"]] },
] };
