import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Photo } from "@/components/Photo";
import { H2, PageHero, QuoteBand, Wrap } from "@/components/ui";
import { staticPage } from "@/lib/pages";
import { photosOf } from "@/lib/photos";
import { aboutUs, meta, pageGraph } from "@/lib/seo";
import { site } from "@/lib/site";

const page = staticPage("/es/nosotros");
export const metadata = meta(page);
const trail = [{ label: "Inicio", path: "/es" }, { label: page.label, path: page.path }];

export default function Page() {
  return (
    <>
      <JsonLd graph={pageGraph(page, { type: "AboutPage", trail, about: aboutUs })} />
      <PageHero trail={trail} h1={page.h1} photo={photosOf(page)[0]} lang="es" lead="Suministramos empaques de cartón corrugado hechos en Turquía y Europa a compradores de Estados Unidos. Las cajas para pizza son lo principal. Las cajas para frutas, plantas y envíos, y el papel, salen de la misma industria y muchas veces comparten contenedor." />
      <Wrap className="py-12">
      <div className="prose max-w-3xl">
        <H2 icon="clipboard-list">Qué hacemos</H2>
        <p>Convertimos lo que usted necesita en una sola especificación escrita, buscamos la planta que fabrica ese tipo de caja y cotizamos hasta un puerto de EE. UU. o hasta su puerta. Damos seguimiento a muestras, producción, carga y llegada. Si tiene un pedido en curso, vaya a <Link href="/es/contacto">contacto</Link>.</p>
        <H2 icon="message-circle">Lo que decimos con claridad</H2>
        <ul>
          <li>Si para su volumen conviene más un proveedor nacional, se lo decimos.</li>
          <li>Mercancía, flete y arancel aparecen en líneas separadas en la cotización.</li>
          <li>Indicamos el país de origen.</li>
          <li>Los documentos de cumplimiento deben corresponder a la planta y al cartón que usted compra.</li>
        </ul>
        <Photo name="forklift" lang="es" sizes="(min-width: 1024px) 768px, 92vw" className="photo-wide" />
        <H2 icon="factory">De dónde vienen las cajas</H2>
        <p>Nuestras plantas están en la <Link href="/es/origen/europa">Unión Europea</Link> y en <Link href="/es/origen/turquia">Turquía</Link>. El origen decide el arancel, y un <Link href="/es/guias/caso-antidumping-cajas-para-pizza">caso comercial abierto en EE. UU.</Link> abarca las cajas de Turquía, así que para programas nuevos de cajas para pizza sugerimos un origen de la UE.</p>
        <H2 icon="truck">Cómo le llegan las cajas</H2>
        <p>Los compradores grandes reciben contenedores completos por <Link href="/es/puertos">Nueva York/Nueva Jersey, Florida o Savannah</Link>. Quienes tienen menos espacio piden tarimas desde una bodega asociada con el <Link href="/es/inventario-nueva-jersey">programa de inventario en Nueva Jersey</Link>. También guardamos reservas para empresas que tienen otro proveedor principal.</p>
        <H2 icon="search" id="como-escribimos-las-guias">Cómo escribimos las guías</H2>
        <p>Las cifras de aranceles, flete, demurrage y renta llevan fecha y enlace a la fuente. Las estimaciones, como las cajas por contenedor, se marcan como estimaciones y se explica el método. Si encuentra un error, escriba a <a href={`mailto:${site.email}`}>{site.email}</a> y lo corregimos.</p>
        <H2 icon="image">Sobre las fotos</H2>
        <p>Las fotos de este sitio son imágenes de archivo. Muestran el tipo de lugar y de producto del que hablamos, no nuestras plantas, bodega ni personal. Para ver la caja real, <Link href="/es/solicitar-muestras">pida muestras</Link>.</p>
      </div>
      </Wrap>
      <QuoteBand lang="es" />
    </>
  );
}
