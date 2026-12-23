import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { IconTile } from "@/components/Icon";
import { FaqIndex, PageHero, QuoteBand, Wrap } from "@/components/ui";
import { allPages } from "@/lib/content";
import type { IconName } from "@/lib/icons";
import { locales, type Lang } from "@/lib/i18n";
import type { PageInfo } from "@/lib/pages";
import { photosOf } from "@/lib/photos";
import { pageGraph } from "@/lib/seo";

const texts = {
  en: { home: "Home", contact: "/contact", lead: "Short answers for wholesale buyers. Open a question for the full answer and the details around it. Something missing?", link: "Contact us" },
  es: { home: "Inicio", contact: "/es/contacto", lead: "Respuestas breves para compradores mayoristas. Abra una pregunta para ver la respuesta completa y los detalles. ¿Falta algo?", link: "Escríbanos" },
} satisfies Record<Lang, object>;
/** Topic, and the English paths of the pages whose questions belong to it. */
const groups: [Record<Lang, string>, IconName, string[]][] = [
  [{ en: "Ordering and price", es: "Pedidos y precio" }, "coins", ["/pizza-boxes", "/guides/where-to-buy-pizza-boxes", "/guides/wholesale-pizza-box-buying-guide", "/guides/pizza-box-cost", "/new-jersey-stock-program", "/backup-pizza-box-supplier", "/supply-program", "/pizza-box-vendor", "/guides/pizza-box-rfp-template"]],
  [{ en: "Sizes and board", es: "Medidas y cartón" }, "ruler", ["/sizes", "/corrugated-pizza-boxes", "/guides/b-flute-vs-e-flute", "/guides/pizza-chain-packaging-spec"]],
  [{ en: "Printing", es: "Impresión" }, "palette", ["/custom-printed-pizza-boxes", "/guides/custom-printing-guide", "/private-label-pizza-boxes"]],
  [{ en: "Food safety and recycling", es: "Seguridad alimentaria y reciclaje" }, "shield-check", ["/guides/food-safety-fda-pfas", "/grease-resistant-pizza-boxes", "/guides/pizza-box-recycling"]],
  [{ en: "Group orders", es: "Pedidos para grupos" }, "users", ["/guides/how-many-pizzas-per-person"]],
  [{ en: "Import, freight and ports", es: "Importación, flete y puertos" }, "ship-cargo", ["/guides/pizza-box-antidumping-case", "/guides/importing-pizza-boxes-to-the-us", "/sourcing/turkey", "/sourcing/europe", "/ports", "/guides/demurrage-and-detention"]],
  [{ en: "Produce, plant and shipping boxes", es: "Cajas para frutas, plantas y envíos" }, "apple", ["/produce-boxes", "/seedling-boxes", "/rsc-boxes", "/wholesale-paper"]],
];

// Full answers and FAQPage markup live on the topic pages. This page is the index, so nothing is published twice.
export function FaqPage({ page }: { page: PageInfo }) {
  const { lang } = page;
  const pages = allPages(lang);
  const text = texts[lang];
  const trail = [{ label: text.home, path: locales[lang].home }, { label: page.label, path: page.path }];
  return (
    <>
      <JsonLd graph={pageGraph(page, { type: "CollectionPage", trail })} />
      <PageHero trail={trail} h1={page.h1} photo={photosOf(page)[0]} lang={lang} lead={<>{text.lead} <Link href={text.contact} className="link">{text.link}</Link>.</>} />
      <Wrap className="pb-16">
        {groups.map(([title, icon, paths]) => {
          const items = paths.map((p) => pages.find((x) => (x.translationOf ?? x.path) === p)!);
          return (
            <section key={title.en} className="mt-12">
              <h2 className="mb-5 flex items-center gap-3.5 text-2xl font-extrabold"><IconTile name={icon} />{title[lang]}</h2>
              <FaqIndex items={items.flatMap((p) => p.faqs.map((f) => ({ ...f, path: p.path })))} lang={lang} />
              <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">{items.map((p) => <Link key={p.path} href={p.path} className="link py-1">{p.label}</Link>)}</p>
            </section>
          );
        })}
      </Wrap>
      <QuoteBand lang={lang} />
    </>
  );
}
