import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { Breadcrumbs, FaqList, Wrap } from "@/components/ui";
import { staticPage } from "@/lib/pages";
import { meta, pageGraph } from "@/lib/seo";
import { site } from "@/lib/site";

const page = staticPage("/es/solicitar-muestras");
export const metadata = meta(page);
const trail = [{ label: "Inicio", path: "/es" }, { label: page.label, path: page.path }];
const faqs = [
  { q: "¿Las muestras son gratis?", a: "Depende de la muestra. Una caja lisa existente cuesta poco de enviar; una hecha a su medida o con su diseño necesita preparación. Confirmamos cualquier costo de producto o mensajería antes de enviar." },
  { q: "¿Qué muestras me conviene pedir?", a: "Sus dos medidas más vendidas, en el cartón que usa hoy y en una alternativa. Comparar flauta B con flauta E es lo más útil, porque cambia la resistencia, el calor y las cajas por contenedor." },
  { q: "¿Cuántas cajas necesito para una prueba?", a: "Entre diez y veinte por medida. Así varias personas pueden armarlas, apilarlas y usarlas en entregas completas." },
];

export default function Page() {
  return (
    <Wrap className="py-8 md:py-12">
      <JsonLd graph={pageGraph(page, { trail, faqs })} />
      <Breadcrumbs items={trail} />
      <h1 className="mt-5 text-4xl font-extrabold md:text-5xl">{page.h1}</h1>
      <p className="mt-4 max-w-2xl text-lg text-soft">Para cadenas, mayoristas y distribuidores que comparan un proveedor nuevo. Elija las medidas y los tipos que quiere probar.</p>
      <div className="mt-10 grid gap-12 lg:grid-cols-[1.8fr_1fr]">
        <QuoteForm email={site.email} lang="es" start="samples" />
        <aside className="self-start border-t-4 border-kraft pt-5">
          <h2 className="text-xl font-bold">Cómo probarlas</h2>
          <ul className="mt-3 list-disc space-y-3 pl-5 text-soft">
            <li>Mida cuánto tarda su personal en armar diez cajas.</li>
            <li>Ponga una pizza caliente y apile tres cajas.</li>
            <li>Espere el tiempo de su entrega más larga.</li>
            <li>Revise la tapa, la base y las marcas de grasa.</li>
            <li>Guarde una caja sin usar como referencia.</li>
          </ul>
          <p className="mt-5"><Link className="link" href="/es/medidas-de-cajas-para-pizza">Ver la tabla de medidas</Link></p>
        </aside>
      </div>
      <h2 className="mb-5 mt-16 text-3xl font-extrabold">Preguntas sobre las muestras</h2>
      <FaqList faqs={faqs} />
    </Wrap>
  );
}
