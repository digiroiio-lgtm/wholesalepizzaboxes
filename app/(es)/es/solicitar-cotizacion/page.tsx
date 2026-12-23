import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { Breadcrumbs, FaqList, Wrap } from "@/components/ui";
import { staticPage } from "@/lib/pages";
import { meta, pageGraph } from "@/lib/seo";
import { site } from "@/lib/site";

const page = staticPage("/es/solicitar-cotizacion");
export const metadata = meta(page);
const trail = [{ label: "Inicio", path: "/es" }, { label: page.label, path: page.path }];
const faqs = [
  { q: "¿Qué datos necesito para cotizar?", a: "Medida y altura de la caja, cantidad mensual o anual, con o sin impresión, y su puerto o código postal. Si no conoce el cartón, envíe una foto de su caja actual, abierta y plana." },
  { q: "¿El precio incluye la entrega?", a: "Usted elige: hasta un puerto de EE. UU., hasta su puerta en contenedor completo, o por tarima desde Nueva Jersey. El producto, el flete y el arancel aparecen por separado." },
  { q: "¿Y si no lleno un contenedor?", a: "Se lo decimos. Pregunte por las tarimas desde Nueva Jersey o compre con un distribuidor local, que suele ser mejor opción para una o dos mil cajas al mes." },
];

export default function Page() {
  return (
    <Wrap className="py-8 md:py-12">
      <JsonLd graph={pageGraph(page, { trail, faqs })} />
      <Breadcrumbs items={trail} />
      <h1 className="mt-5 text-4xl font-extrabold md:text-5xl">{page.h1}</h1>
      <p className="mt-4 max-w-2xl text-lg text-soft">Con las medidas, la cantidad y el destino podemos empezar. En el mismo formulario puede pedir muestras o invitarnos a su licitación.</p>
      <div className="mt-10 grid gap-12 lg:grid-cols-[1.8fr_1fr]">
        <QuoteForm email={site.email} lang="es" />
        <aside className="self-start border-t-4 border-kraft pt-5">
          <h2 className="text-xl font-bold">Qué pasa después</h2>
          <ol className="mt-3 list-decimal space-y-3 pl-5 text-soft">
            <li>Revisamos si la importación conviene a su volumen y se lo decimos si no.</li>
            <li>Confirmamos con usted la especificación de la caja.</li>
            <li>Recibe un precio con producto, flete y arancel en líneas separadas.</li>
            <li>Prueba las muestras antes de cualquier pedido.</li>
          </ol>
        </aside>
      </div>
      <h2 className="mb-5 mt-16 text-3xl font-extrabold">Antes de enviarlo</h2>
      <FaqList faqs={faqs} />
    </Wrap>
  );
}
