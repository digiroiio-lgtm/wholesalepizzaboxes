import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { H2, PageHero, Wrap } from "@/components/ui";
import { staticPage } from "@/lib/pages";
import { photosOf } from "@/lib/photos";
import { aboutUs, meta, pageGraph } from "@/lib/seo";
import { site } from "@/lib/site";

const page = staticPage("/es/contacto");
export const metadata = meta(page);
const trail = [{ label: "Inicio", path: "/es" }, { label: page.label, path: page.path }];

export default function Page() {
  return (
    <>
      <JsonLd graph={pageGraph(page, { type: "ContactPage", trail, about: aboutUs })} />
      <PageHero trail={trail} h1={page.h1} photo={photosOf(page)[0]} lang="es" lead={<>Para precios, el <Link href="/es/solicitar-cotizacion" className="link">formulario de cotización</Link> es lo más rápido, porque pide lo que necesitamos para responder. También puede <Link href="/es/solicitar-muestras" className="link">pedir muestras</Link> o <Link href="/es/solicitar-cotizacion?type=bid" className="link">invitarnos a su licitación</Link>.</>} />
      <Wrap className="py-12">
      <div className="prose max-w-3xl">
        <p>Para cualquier otro asunto, escriba a <a href={`mailto:${site.email}`}>{site.email}</a>.{site.phone && <> Teléfono: <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}>{site.phone}</a>.</>}</p>
        <H2 icon="clipboard-list">Qué formulario usar</H2>
        <div className="table-wrap" tabIndex={0} role="region" aria-label="Qué formulario usar">
          <table>
            <thead><tr><th scope="col">Usted necesita</th><th scope="col">Vaya a</th><th scope="col">Tenga a mano</th></tr></thead>
            <tbody>
              <tr><th scope="row">Un precio puesto en destino</th><td><Link href="/es/solicitar-cotizacion">Cotización</Link></td><td>Medidas, cantidad mensual, puerto o código postal</td></tr>
              <tr><th scope="row">Cajas para probar</th><td><Link href="/es/solicitar-muestras">Muestras</Link></td><td>Medidas, tipo de cartón, dirección de entrega</td></tr>
              <tr><th scope="row">Una oferta para su licitación</th><td><Link href="/es/solicitar-cotizacion?type=bid">Invitación a licitar</Link></td><td>Fecha límite, duración del contrato, documentos</td></tr>
              <tr><th scope="row">Una estimación rápida</th><td><Link href="/es/calculadora-de-costos">Calculadora de costos</Link></td><td>Medida de la caja y un origen</td></tr>
              <tr><th scope="row">Una respuesta general</th><td><Link href="/es/preguntas-frecuentes">Preguntas frecuentes</Link></td><td>Nada</td></tr>
            </tbody>
          </table>
        </div>
        <H2 icon="image">Archivos que ayudan</H2>
        <ul>
          <li>Una foto de su caja actual, armada y plana</li>
          <li>La etiqueta de un paquete o cartón</li>
          <li>Su logotipo en PDF vectorial</li>
          <li>Consumo mensual por medida</li>
        </ul>
        <p>Si tiene un pedido en curso, ponga el número de pedido o de contenedor en el asunto. Para saber qué hacemos y cómo trabajamos, vea <Link href="/es/nosotros">nosotros</Link>.</p>
      </div>
      </Wrap>
    </>
  );
}
