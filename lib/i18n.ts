/**
 * Languages. To add one: add it here, add its texts to `dictionary`, its menus to lib/site.ts,
 * a route group like app/(es), and pages under content/<lang>/ with `translationOf`.
 */
export const locales = {
  en: { name: "English", htmlLang: "en-US", hreflang: "en", og: "en_US", home: "/" },
  es: { name: "Español", htmlLang: "es-US", hreflang: "es", og: "es_US", home: "/es" },
} as const;
export type Lang = keyof typeof locales;
export const langs = Object.keys(locales) as Lang[];
export const defaultLang: Lang = "en";
export const langOf = (path: string): Lang => langs.find((l) => l !== defaultLang && (path === `/${l}` || path.startsWith(`/${l}/`))) ?? defaultLang;

/** Interface texts, keyed by the English text. */
const dictionary: Record<Exclude<Lang, "en">, Record<string, string>> = {
  es: {
    "Skip to content": "Ir al contenido", Main: "Principal", Menu: "Menú", Close: "Cerrar", Breadcrumb: "Ruta de navegación",
    "Get a quote": "Cotizar", "Request a quote": "Solicitar cotización", "Request samples": "Pedir muestras",
    "On this page": "En esta página", "Common questions": "Preguntas frecuentes", "Read next": "Siga leyendo", Sources: "Fuentes", Explore: "Explore", Updated: "Actualizado el", by: "por",
    "Get a landed price for your boxes": "Reciba el precio de sus cajas puestas en destino",
    "Send sizes, monthly quantity and your port or ZIP code. You get the price with freight and duty shown separately.": "Envíe medidas, cantidad mensual y su puerto o código postal. Recibirá el precio con flete y aranceles por separado.",
    "Corrugated packaging from Türkiye and Europe, delivered to US East Coast ports.": "Empaques de cartón corrugado de Turquía y Europa, entregados en puertos de la costa este de EE. UU.",
    "Photos are stock images from Pexels, used as illustration.": "Las fotos son imágenes de archivo de Pexels, usadas como ilustración.",
    "Full answer": "Respuesta completa", "All guides": "Todas las guías", "My calculator estimate:": "Mi estimación de la calculadora:",
    "Pizza box lids from 8 to 20 inches, drawn to the same scale": "Tapas de cajas para pizza de 8 a 20 pulgadas, dibujadas a la misma escala",
    "Sizes in inches, drawn to the same scale. The dashed circle is the largest pizza that fits flat.": "Medidas en pulgadas, dibujadas a la misma escala. El círculo punteado es la pizza más grande que cabe plana.",
    // Request form
    "What should we send you?": "¿Qué le enviamos?", "You can choose more than one.": "Puede elegir más de una opción.",
    "A price quote": "Una cotización", Samples: "Muestras", "A bid for our RFP or annual tender": "Una oferta para nuestra licitación anual",
    "Your samples": "Sus muestras", Sizes: "Medidas", "Types, up to 4": "Tipos, máximo 4",
    "Delivery address for samples": "Dirección de entrega de las muestras", "Street, city, state and ZIP code": "Calle, ciudad, estado y código postal", "Date you need them": "Fecha en que las necesita",
    "Your RFP or tender": "Su licitación", "Bid due date": "Fecha límite de la oferta", "Contract start": "Inicio del contrato", "Role you want to fill": "Proveedor que busca", "Contract length": "Duración del contrato", "Bid portal or document link": "Enlace al portal o al documento",
    "What you need": "Lo que necesita", "Your volume": "Su volumen", Product: "Producto", "How you want it supplied": "Forma de suministro", "Sizes or dimensions": "Medidas", "14 and 16 inch, B-flute": "14 y 16 pulgadas, flauta B",
    "Quantity per month": "Cantidad por mes", "40,000 boxes": "40,000 cajas", "Destination port or ZIP code": "Puerto de destino o código postal", "Newark, or 08810": "Miami, o 33166", "Main problem with your current supply": "Principal problema con su proveedor actual", "Current price per box": "Precio actual por caja", "$0.42 delivered": "$0.42 entregada",
    "Who to reply to": "Sus datos", "Your name": "Su nombre", Company: "Empresa", "Work email": "Correo de trabajo", Phone: "Teléfono", "Type of business": "Tipo de negocio", "Print, deadline or anything else": "Impresión, plazo u otros detalles",
    "Choose one": "Elija una opción", "(optional)": "(opcional)", "Send request": "Enviar solicitud", Sending: "Enviando",
    "We use these details to answer your request. See the": "Usamos estos datos para responder a su solicitud. Consulte la", "privacy page": "página de privacidad",
    "Choose a quote, samples or a bid at the top of the form.": "Elija cotización, muestras u oferta al inicio del formulario.", "Choose at least one sample size and one sample type.": "Elija al menos una medida y un tipo de muestra.",
    "Your request was not sent.": "Su solicitud no se envió.", "Please check the form and the email address.": "Revise el formulario y el correo electrónico.", "Your request was not sent because the connection failed.": "Su solicitud no se envió porque falló la conexión.", "You can also email us at": "También puede escribirnos a",
    "Your request has been sent.": "Su solicitud fue enviada.", "We will reply by email.": "Responderemos por correo electrónico.", "For samples, we confirm what is available and any cost before we send them.": "Antes de enviar muestras, confirmamos disponibilidad y cualquier costo.",
    "Send your bid documents to": "Envíe los documentos de su licitación a", "Send a photo or drawing of your current box to": "Envíe una foto o un plano de su caja actual a",
    // Form options
    "Pizza boxes, plain": "Cajas para pizza sin impresión", "Pizza boxes, printed": "Cajas para pizza impresas", "Produce or fruit boxes": "Cajas para frutas y verduras", "Seedling or plant boxes": "Cajas para plantas", "A-box / RSC cartons": "Cajas de embalaje RSC", "Paper in rolls or sheets": "Papel en bobinas u hojas", "Several of these": "Varios de estos",
    "Full container to a US port": "Contenedor completo a un puerto de EE. UU.", "Full container delivered to our door": "Contenedor completo a nuestra puerta", "Pallets from New Jersey stock": "Tarimas desde Nueva Jersey", "Second approved supplier": "Segundo proveedor aprobado", "Backup / emergency supply": "Suministro de respaldo o emergencia", "EU-made alternative to Türkiye or China": "Alternativa hecha en la UE a Turquía o China", "Not sure yet": "Aún no lo sé",
    "Quality changes between orders": "La calidad cambia entre pedidos", "Damaged deliveries": "Entregas dañadas", "Late or short deliveries": "Entregas tardías o incompletas", "Print minimums too high": "Mínimos de impresión muy altos", "Tariff or antidumping risk": "Riesgo de aranceles o antidumping", Price: "Precio", "No problem, just comparing": "Ninguno, solo comparo",
    "Pizza chain or franchise": "Cadena o franquicia de pizzerías", "Distributor or importer": "Distribuidor o importador", "Wholesaler or cash and carry": "Mayorista o cash and carry", "Food manufacturer": "Fabricante de alimentos", "Grower, packer or nursery": "Productor, empacador o vivero", "Independent pizzeria": "Pizzería independiente", Other: "Otro",
    "Alternate to our current vendor": "Alternativo al actual", "Main vendor": "Principal", "Split award between vendors": "Contrato repartido entre varios", "Price comparison only": "Solo comparar precios", "Not decided": "Sin decidir",
    "12 months": "12 meses", "24 months": "24 meses", "36 months": "36 meses", "One order": "Un pedido",
    "10 inch": "10 pulgadas", "12 inch": "12 pulgadas", "14 inch": "14 pulgadas", "16 inch": "16 pulgadas", "18 inch": "18 pulgadas", "Other size or product": "Otra medida o producto",
    "White, B-flute": "Blanca, flauta B", "White, E-flute": "Blanca, flauta E", "Kraft, B-flute": "Kraft, flauta B", "Kraft, E-flute": "Kraft, flauta E", "Printed example": "Ejemplo impreso", "Grease-resistant": "Resistente a la grasa", "Closest match to our current box": "La más parecida a la nuestra", "Produce or seedling box": "Caja para frutas o plantas", "Paper swatches": "Muestras de papel",
  },
};

/** Text lookup. A missing translation stops the build instead of showing mixed languages. */
export function translate(lang: Lang) {
  return (text: string): string => {
    if (lang === "en") return text;
    const found = dictionary[lang][text];
    if (found === undefined) throw new Error(`No ${lang} translation for "${text}"`);
    return found;
  };
}
