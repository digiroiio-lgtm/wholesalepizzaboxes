import type { Lang } from "./i18n.ts";

/** Texts of the landed cost calculator, keyed by the English text. {name} marks a value. */
const es: Record<string, string> = {
  Box: "Caja", "About {n} fit in a 40 ft high-cube": "Caben unas {n} en un contenedor de 40 pies high-cube", "Made and shipped from": "Origen y embarque", Quantity: "Cantidad",
  "Uses {n} container": "Ocupa {n} contenedor", "Uses {n} containers": "Ocupa {n} contenedores", "Factory price per box, FOB $": "Precio de fábrica por caja, FOB $", "Example value. Use your quote": "Valor de ejemplo. Use su cotización",
  "US duty %": "Arancel de EE. UU., %", "Days the container waits at the port": "Días que el contenedor espera en el puerto", "{n} days are free, then demurrage starts": "{n} días son gratis; después empieza el demurrage",
  "Truck from port, $ per container": "Camión desde el puerto, $ por contenedor", "Our assumption, same for every port": "Supuesto nuestro, igual para todos los puertos", "Broker, bond and filing, $": "Agente aduanal, fianza y trámites, $", "Our assumption, per shipment": "Supuesto nuestro, por embarque",
  Delivery: "Entrega", "Full container to my dock": "Contenedor completo a mi andén", "Hold stock near the port, deliver by the pallet": "Inventario cerca del puerto, entrega por tarima",
  "Storage, handling and local delivery, $ per cubic meter": "Bodega, manejo y entrega local, $ por metro cúbico", "Our assumption. A loaded pallet is roughly 1.5 cubic meters": "Supuesto nuestro. Una tarima cargada ocupa cerca de 1.5 metros cúbicos",
  "Lowest cost: {port}": "Costo más bajo: {port}", "per box": "por caja", "Freight rate:": "Tarifa de flete:", yours: "la suya", Goods: "Mercancía", "Ocean freight": "Flete marítimo", Duty: "Arancel", "Customs fees and broker": "Cargos de aduana y agente", Demurrage: "Demurrage", "Truck from port": "Camión desde el puerto", "Storage and local delivery": "Bodega y entrega local", Total: "Total",
  "Freight is {n}% of the total.": "El flete es {n}% del total.", "That is high. A thinner flute, a fuller container or a printed box spreads it better.": "Es alto. Una flauta más delgada, un contenedor más lleno o una caja impresa lo reparten mejor.", "That is a healthy share for an import.": "Es una proporción sana para una importación.",
  "Not included: the open US antidumping case.": "No incluido: el caso antidumping abierto en EE. UU.",
  "At {rate}%, the lowest rate alleged for {origin}, this box would land at about {price}. First decisions are due from February 26, 2027.": "Con {rate}%, la tasa más baja alegada para {origin}, esta caja costaría cerca de {price} puesta en destino. Las primeras decisiones se esperan desde el 26 de febrero de 2027.",
  "What this means": "Qué significa", "Send this to us for a quote": "Enviar para cotizar", "Enter a freight rate for at least one port to see a result.": "Escriba una tarifa de flete para al menos un puerto y verá el resultado.",
  "{q} x {box}, from {origin} to {port}, factory price {fob}, landed about {landed} per box": "{q} x {box}, de {origin} a {port}, precio de fábrica {fob}, cerca de {landed} por caja puesta en destino", " including stock near the port.": ", con inventario cerca del puerto.",
  "The same order at five ports": "El mismo pedido en cinco puertos", "Freight rates are public listings checked on {date}, not live quotes. Type over any rate with your own.": "Las tarifas de flete son publicaciones públicas revisadas el {date}, no cotizaciones en vivo. Puede escribir la suya encima.",
  "Ports compared": "Puertos comparados", Port: "Puerto", "40 ft freight, $": "Flete 40 pies, $", "Per box": "Por caja", Transit: "Tránsito", "Rate basis": "Origen de la tarifa", "Freight to {port} in dollars": "Flete a {port} en dólares", "Your rate": "Su tarifa", "n/a": "n/d", "{n} days": "{n} días", "Not listed": "Sin dato", "No public listing found. Enter a quote": "No hay tarifa pública. Escriba una cotización",
  "New York / New Jersey": "Nueva York / Nueva Jersey", Miami: "Miami", "Port Everglades": "Port Everglades", Jacksonville: "Jacksonville", Savannah: "Savannah", Türkiye: "Turquía", Greece: "Grecia", Italy: "Italia", Egypt: "Egipto", China: "China",
  "Produce tray, 600 x 400 mm die-cut (estimate)": "Bandeja para frutas, 600 x 400 mm, suajada (estimación)", "A-box / RSC, 12 x 12 x 12 in. (estimate)": "Caja RSC, 12 x 12 x 12 pulg. (estimación)",
  "Free general rate plus 12.5% Section 301 (91 FR 47318)": "Tasa general libre más 12.5% de la Sección 301 (91 FR 47318)", "EU goods: 10% total. A 15% rate was proposed on 3 Dec 2026": "Productos de la UE: 10% en total. El 3 dic 2026 se propuso 15%", "25% Section 301 List 3 plus 12.5% Section 301 (forced labor)": "25% de la Sección 301, Lista 3, más 12.5% de la Sección 301 (trabajo forzoso)",
  "Baltic/Freightos China to US East Coast index, 11 Dec 2026": "Índice Baltic/Freightos, China a costa este de EE. UU., 11 dic 2026", "Drewry WCI Shanghai to New York, 10 Dec 2026": "Drewry WCI, Shanghái a Nueva York, 10 dic 2026", "Ambarli, valid to 29 Dec 2026. A 17-day sailing was listed at $2,721": "Ambarli, válida hasta el 29 dic 2026. Una salida de 17 días se publicó en $2,721",
};
const ports: Record<string, string> = { Istanbul: "Estambul", Piraeus: "El Pireo", Naples: "Nápoles", Genoa: "Génova", Damietta: "Damieta", Alexandria: "Alejandría" };
const months: Record<string, string> = { Dec: "dic", Jan: "ene", Nov: "nov" };
/** Texts that follow a pattern: box names, and "Port, valid to 29 Dec 2026". */
function pattern(text: string): string | undefined {
  const box = text.match(/^(\d+) in\. pizza box, ([BE])-flute$/);
  if (box) return `Caja para pizza de ${box[1]} pulg., flauta ${box[2]}`;
  const lane = text.match(/^([A-Z][A-Za-z ]+), (valid to|expired) (\d+) (\w+) (\d{4})$/);
  if (lane && months[lane[4]]) return `${ports[lane[1]] ?? lane[1]}, ${lane[2] === "expired" ? "venció el" : "válida hasta el"} ${lane[3]} ${months[lane[4]]} ${lane[5]}`;
}

export const calculatorText = (lang: Lang) => (text: string, values: Record<string, string | number> = {}): string => {
  const found = lang === "en" ? text : es[text] ?? pattern(text);
  if (found === undefined) throw new Error(`No ${lang} calculator text for "${text}"`);
  return found.replace(/\{(\w+)\}/g, (_, k) => String(values[k]));
};
