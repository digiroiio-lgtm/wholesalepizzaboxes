import Link from "next/link";
import { Calculator } from "@/components/Calculator";
import { JsonLd } from "@/components/JsonLd";
import { FaqList, H2, PageHero, QuoteBand, Wrap } from "@/components/ui";
import { staticPage } from "@/lib/pages";
import { photosOf } from "@/lib/photos";
import { languagePairs } from "@/lib/routes";
import { aboutUs, meta, pageGraph } from "@/lib/seo";
import { site } from "@/lib/site";

const page = staticPage("/es/calculadora-de-costos");
export const metadata = meta(page);

const trail = [{ label: "Inicio", path: "/es" }, { label: page.label, path: page.path }];
const faqs = [
  { q: "¿La calculadora incluye el arancel antidumping?", a: "Todavía no hay una tasa fijada. Para cajas para pizza de Turquía y China, el resultado muestra una advertencia aparte con la tasa más baja alegada en el caso de EE. UU., para que vea el riesgo." },
  { q: "¿Cómo se calcula el costo puesto en destino?", a: "Es la mercancía más flete marítimo, arancel, cargos de aduana, gastos de puerto y camión. Divida el total entre el número de cajas y obtiene el costo por caja puesta en destino." },
  { q: "¿Las tarifas de flete son en vivo?", a: "No. Son publicaciones públicas de la fecha que aparece en la página. Cambian cada semana y normalmente no incluyen cargos de terminal ni recargos, así que cámbielas por la cotización de su agente de carga antes de decidir." },
  { q: "¿Cómo se calcula el demurrage?", a: "Usamos la tarifa de importación 2026 de una naviera para todos los puertos, y así se pueden comparar: cuatro días libres y después un cargo diario que sube por etapas. Nueva York/Nueva Jersey empieza en $370 por día y los demás puertos en $295." },
  { q: "¿El arancel se cobra también sobre el flete?", a: "El arancel de EE. UU. normalmente se cobra sobre el precio de la mercancía, sin flete ni seguro internacional cuando aparecen por separado. La calculadora aplica el arancel al valor FOB." },
];

export default function Page() {
  return (
    <>
      <JsonLd graph={pageGraph(page, { trail, faqs, main: { "@type": "WebApplication", name: "Calculadora de costo puesto en destino para cajas de cartón corrugado", url: site.url + page.path, description: page.description, inLanguage: "es-US", applicationCategory: "BusinessApplication", operatingSystem: "Any", isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: aboutUs } })} />
      <PageHero trail={trail} h1={page.h1} photo={photosOf(page)[0]} lang="es" lead="Elija una caja y un origen. La calculadora suma flete, arancel, cargos y tiempo de espera, y ordena cinco puertos de EE. UU. por costo por caja." />
      <Wrap className="py-10 md:py-12">
        <Calculator lang="es" links={languagePairs()} />
        <section className="prose mt-14 max-w-3xl">
          <H2 icon="triangle-alert">Lo que la estimación no incluye</H2>
          <ul>
            <li>Manejo en terminal y recargos por combustible que la naviera sume a la tarifa publicada</li>
            <li>Diferencias de camión entre puertos, salvo que usted cambie la cifra</li>
            <li>Inspecciones de aduana, detention del contenedor vacío y seguro</li>
            <li>Cambios de arancel posteriores a la fecha indicada</li>
            <li>Aranceles antidumping o compensatorios que resulten del <Link href="/es/guias/caso-antidumping-cajas-para-pizza">caso abierto</Link> sobre cajas para pizza de Turquía, China y Malasia</li>
          </ul>
          <p>Los aranceles vienen del aviso de la USTR del 28 de julio de 2026. La <Link href="/es/guias/importar-cajas-para-pizza">guía de importación</Link> los explica, y la <Link href="/es/guias/demurrage-y-detention">guía de demurrage</Link> muestra cuánto suman los días de espera.</p>
        </section>
        <section className="mt-14"><h2 className="mb-5 text-3xl font-extrabold">Preguntas frecuentes</h2><FaqList faqs={faqs} /></section>
      </Wrap>
      <QuoteBand lang="es" title="¿Quiere un precio en firme?" />
    </>
  );
}
