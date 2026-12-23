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
  { label: "Business hub", href: "/business-hub" },
], es: [
  { label: "Cajas para pizza", href: "/es/cajas-para-pizza" },
  { label: "Medidas", href: "/es/medidas-de-cajas-para-pizza" },
  { label: "Otras cajas", href: "/es/cajas-de-carton" },
  { label: "Puertos", href: "/es/puertos" },
  { label: "Muestras", href: "/es/solicitar-muestras" },
  { label: "Guías", href: "/es/guias" },
  { label: "Calculadora", href: "/es/calculadora-de-costos" },
] };
/** Extra links shown only in the mobile menu. */
export const mobileExtra: Record<Lang, Link[]> = { en: [{ label: "Landed cost calculator", href: "/landed-cost-calculator" }, { label: "FAQ", href: "/faq" }, { label: "Contact", href: "/contact" }], es: [{ label: "Preguntas frecuentes", href: "/es/preguntas-frecuentes" }, { label: "Contacto", href: "/es/contacto" }] };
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
    ["Buying guides", "/guides"], ["Pizza business hub", "/business-hub"], ["Pizzeria planner", "/tools/pizzeria-planner"], ["Pizza franchise finder", "/franchises"], ["Pizza equipment", "/equipment"], ["Box sizes", "/sizes"], ["Antidumping case", "/guides/pizza-box-antidumping-case"], ["RFP template", "/guides/pizza-box-rfp-template"], ["Comparisons", "/compare"], ["Who we supply", "/industries"], ["FAQ", "/faq"] ] },
  { heading: "Company", links: [["About", "/about"], ["Contact", "/contact"], ["Request a quote", "/get-quote"], ["Request samples", "/request-samples"], ["Privacy", "/privacy"]] },
], es: [
  { heading: "Productos", links: [
    ["Cajas para pizza", "/es/cajas-para-pizza"], ["Cajas personalizadas", "/es/cajas-para-pizza-personalizadas"], ["Marca propia", "/es/cajas-para-pizza-marca-propia"],
    ["Cajas para frutas y verduras", "/es/cajas-para-frutas-y-verduras"], ["Cajas para plántulas", "/es/cajas-para-plantulas"], ["Cajas RSC", "/es/cajas-rsc"], ["Papel al por mayor", "/es/papel-al-por-mayor"] ] },
  { heading: "Suministro", links: [
    ["Proveedor para licitaciones", "/es/proveedor-de-cajas-para-pizza"], ["Programa de suministro", "/es/programa-de-suministro"], ["Hecho en Europa", "/es/origen/europa"], ["Hecho en Turquía", "/es/origen/turquia"], ["Puertos de EE. UU.", "/es/puertos"],
    ["Inventario en Nueva Jersey", "/es/inventario-nueva-jersey"], ["Proveedor de respaldo", "/es/proveedor-de-respaldo"], ["Calculadora de costos", "/es/calculadora-de-costos"] ] },
  { heading: "Guías", links: [
    ["Guías de compra", "/es/guias"], ["Medidas", "/es/medidas-de-cajas-para-pizza"], ["Precio por caja", "/es/guias/precio-de-cajas-para-pizza"], ["Caso antidumping", "/es/guias/caso-antidumping-cajas-para-pizza"], ["Comparaciones", "/es/comparar"], ["A quién suministramos", "/es/clientes"], ["Preguntas frecuentes", "/es/preguntas-frecuentes"] ] },
  { heading: "Empresa", links: [["Nosotros", "/es/nosotros"], ["Contacto", "/es/contacto"], ["Solicitar cotización", "/es/solicitar-cotizacion"], ["Pedir muestras", "/es/solicitar-muestras"], ["Privacidad", "/es/privacidad"]] },
] };
