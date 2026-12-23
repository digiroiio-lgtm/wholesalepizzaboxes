import { langOf, type Lang } from "./i18n.ts";

/** Title, description, H1 and dates of every page that is not a Markdown file. The single source for metadata, sitemap, links and checks. */
export type PageInfo = { path: string; label: string; title: string; h1: string; description: string; updated: string; published: string; lang: Lang; translationOf?: string };
const page = (path: string, label: string, title: string, h1: string, description: string, more: { updated?: string; translationOf?: string } = {}): PageInfo =>
  ({ path, label, title, h1, description, published: "2026-12-23", updated: "2026-12-23", lang: langOf(path), ...more });

export const staticPages = [
  page("/", "Home", "Wholesale Pizza Boxes in Bulk | US Container Supply", "Wholesale pizza boxes, by the container", "Wholesale pizza boxes made in Europe and Türkiye, shipped by the container to New York/New Jersey and Florida, or by the pallet from New Jersey stock."),
  page("/landed-cost-calculator", "Landed cost calculator", "Landed Cost Calculator: Boxes to US Ports, Duty & Freight", "Landed cost calculator: which port brings your boxes in cheapest?", "Estimate the landed cost per box from Türkiye, Greece, Italy, Egypt or China to five US ports, with freight, duty, fees and demurrage."),
  page("/get-quote", "Request a quote", "Request a Wholesale Pizza Box Quote | Landed US Price", "Request a quote", "Send your box sizes, monthly quantity and US port or ZIP code to get a wholesale price with freight and duty shown separately."),
  page("/request-samples", "Request samples", "Request Pizza Box Samples | Wholesale and RFP Buyers", "Request pizza box samples", "Request pizza box samples for your kitchen, buying team or RFP. Choose sizes, board and print, and tell us where to send them."),
  page("/faq", "Frequently asked questions", "Pizza Box FAQ: Orders, Sizes, Import, Printing, Ports", "Frequently asked questions", "Answers for wholesale pizza box buyers on minimum orders, sizes, printing, food safety, US duty, freight, ports and storage."),
  page("/about", "About us", "About Wholesale Pizza Boxes | How We Source and Supply", "About us", "We connect US pizza chains and distributors with corrugated box makers in Türkiye and Europe, and publish how our prices and estimates are worked out."),
  page("/contact", "Contact", "Contact Wholesale Pizza Boxes | Quotes and Samples", "Contact", "Contact us about wholesale pizza boxes, printed packaging, New Jersey stock, samples or an order in progress."),
  page("/privacy", "Privacy", "Privacy | Wholesale Pizza Boxes", "Privacy", "What personal information the quote form collects, why we use it, who processes it and how to have it deleted."),
  page("/es/calculadora-de-costos", "Calculadora de costos", "Calculadora de Importación: Cajas a Puertos de EE. UU.", "Calculadora de costos: ¿por qué puerto llegan más baratas sus cajas?", "Calcule el costo por caja puesta en destino desde Turquía, Grecia, Italia, Egipto o China a cinco puertos de EE. UU., con flete, arancel y demurrage.", { translationOf: "/landed-cost-calculator" }),
  page("/es/preguntas-frecuentes", "Preguntas frecuentes", "Preguntas Frecuentes sobre Cajas para Pizza al Mayoreo", "Preguntas frecuentes de compradores", "Respuestas para compradores mayoristas: pedido mínimo, medidas, impresión, seguridad alimentaria, aranceles, flete, puertos y bodega en EE. UU.", { translationOf: "/faq" }),
  page("/es/nosotros", "Nosotros", "Nosotros | Cómo Trabaja Wholesale Pizza Boxes", "Nosotros", "Conectamos a cadenas y distribuidores de EE. UU. con fabricantes de cajas en Turquía y Europa, y explicamos cómo calculamos precios y estimaciones.", { translationOf: "/about" }),
  page("/es/contacto", "Contacto", "Contacto | Cotizaciones y Muestras de Cajas para Pizza", "Contacto", "Escríbanos sobre cajas para pizza al por mayor, empaques impresos, inventario en Nueva Jersey, muestras o un pedido en curso.", { translationOf: "/contact" }),
  page("/es/solicitar-cotizacion", "Solicitar cotización", "Cotización de Cajas para Pizza al Mayoreo en EE. UU.", "Solicite su cotización", "Envíe medidas, cantidad mensual y su puerto o código postal en EE. UU. y reciba un precio al mayoreo con flete y aranceles por separado.", { translationOf: "/get-quote" }),
  page("/es/solicitar-muestras", "Pedir muestras", "Muestras de Cajas para Pizza | Mayoristas y Cadenas", "Pida muestras de cajas para pizza", "Pida muestras de cajas para pizza para su cocina o su licitación. Elija medidas, cartón e impresión, e indique dónde enviarlas.", { translationOf: "/request-samples" }),
];
export function staticPage(path: string): PageInfo {
  const found = staticPages.find((p) => p.path === path);
  if (!found) throw new Error(`${path} is not in lib/pages.ts`);
  return found;
}
