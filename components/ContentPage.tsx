import Link from "next/link";
import { BoxCalculator } from "@/components/BoxCalculator";
import { FranchiseFinder } from "@/components/FranchiseFinder";
import { JsonLd } from "@/components/JsonLd";
import { PizzaCostCalculator } from "@/components/PizzaCostCalculator";
import { PizzeriaPlanner } from "@/components/PizzeriaPlanner";
import { PriceLine } from "@/components/PriceLine";
import { SizeScale } from "@/components/SizeScale";
import { FaqList, IconLinks, PageHero, PageList, PhotoCards, QuoteBand, Wrap } from "@/components/ui";
import { childrenOf, crumbs, type Page } from "@/lib/content";
import { locales, translate, type Lang } from "@/lib/i18n";
import { photosOf } from "@/lib/photos";
import { readNext } from "@/lib/routes";
import { contentGraph } from "@/lib/seo";
import { actions, site } from "@/lib/site";

const date = (d: string, lang: Lang) => new Date(d + "T00:00:00Z").toLocaleDateString(locales[lang].htmlLang, { dateStyle: "long", timeZone: "UTC" });

const guidesNote: Record<Lang, string> = { en: "/about#how-our-guides-are-written", es: "/es/nosotros#como-escribimos-las-guias" };

/** Calculators and finders shown above the text of a page. */
const tools: Record<string, React.ComponentType> = { "/tools/pizzeria-planner": PizzeriaPlanner, "/tools/pizza-box-calculator": BoxCalculator, "/tools/pizza-cost-calculator": PizzaCostCalculator, "/franchises": FranchiseFinder };
/** Hubs with many pages list them with icons. The others show photo cards. */
const listed = ["/guides", "/compare", "/start", "/equipment", "/franchises"];

/** One Markdown page, in its own language. */
export function ContentPage({ page }: { page: Page }) {
  const t = translate(page.lang);
  const { quote, samples } = actions[page.lang];
  const kids = childrenOf(page);
  const trail = crumbs(page);
  const next = readNext(page);
  const original = page.translationOf ?? page.path;
  const size = Number(original.match(/^\/sizes\/(\d+)-inch$/)?.[1]) || undefined;
  const Cards = listed.includes(original) ? PageList : PhotoCards;
  const Tool = tools[original];

  const cards = kids.length > 0 && (
      <Wrap className="py-12">
        <h2 className="mb-7 text-3xl font-extrabold">{original === "/guides" ? t("All guides") : original === "/franchises" ? "Franchise guides" : page.lang === "en" ? `Explore ${page.label.toLowerCase().replace("us ports", "US ports")}` : t("Explore")}</h2>
        <Cards pages={kids} />
      </Wrap>
    );

  return (
    <>
      <JsonLd graph={contentGraph(page, trail, kids)} />
      <PageHero trail={trail} h1={page.h1} lead={page.answer} photo={photosOf(page)[0]} lang={page.lang}>
        {(page.cta || page.path === locales[page.lang].home || page.type === "product" || page.type === "service") && (
          <div className="mt-6 flex flex-wrap gap-3">
            {page.cta?.href.endsWith(".xlsx") ? <a href={page.cta.href} download className="btn btn-red">{page.cta.label}</a> : <Link href={page.cta?.href ?? quote} className="btn btn-red">{page.cta?.label ?? t("Request a quote")}</Link>}
            <Link href={size ? `${samples}?size=${size}%20inch` : samples} className="btn btn-line">{t("Request samples")}</Link>
          </div>
        )}
        <p className="mt-6 text-sm text-soft">{t("Updated")} <time dateTime={page.updated}>{date(page.updated, page.lang)}</time>{page.type === "guide" && <> {t("by")} <Link href={guidesNote[page.lang]} className="underline">{site.name}</Link></>}</p>
      </PageHero>

      {original === "/business-hub" && cards}
      {Tool && <Wrap className="pt-10 md:pt-12"><Tool /></Wrap>}

      {page.html && (
        <Wrap className="grid gap-10 py-12 lg:grid-cols-[1fr_15rem] lg:gap-16">
          <div className="min-w-0">
            {(size || original === "/sizes") && <SizeScale current={size} lang={page.lang} />}
            {original === "/guides/pizza-box-price-index" && <PriceLine html={page.html} lang={page.lang} />}
            <article className="prose" dangerouslySetInnerHTML={{ __html: page.html }} />
          </div>
          {page.toc.length > 2 && (
            <nav aria-label={t("On this page")} className="hidden text-sm lg:block">
              <div className="sticky top-24 border-l-2 border-kraft pl-4">
                <p className="font-bold">{t("On this page")}</p>
                <ul className="mt-2 space-y-2 text-soft">
                  {page.toc.map((t) => <li key={t.id}><a href={`#${t.id}`} className="hover:text-ink hover:underline">{t.text}</a></li>)}
                </ul>
              </div>
            </nav>
          )}
        </Wrap>
      )}

      {original !== "/business-hub" && cards}

      {page.faqs.length > 0 && (
        <Wrap className="py-10">
          <h2 className="mb-5 text-3xl font-extrabold">{t("Common questions")}</h2>
          <FaqList faqs={page.faqs} />
        </Wrap>
      )}

      <Wrap className="space-y-10 pb-16 pt-6">
        {next.length > 0 && (
          <section>
            <h2 className="mb-5 text-2xl font-extrabold">{t("Read next")}</h2>
            <IconLinks pages={next} />
          </section>
        )}
        {page.sources.length > 0 && (
          <section>
            <h2 className="text-xl font-bold">{t("Sources")}</h2>
            <ul className="mt-3 gap-10 space-y-2 text-sm md:columns-2">
              {page.sources.map((s) => <li key={s.url}><a href={s.url} className="link" rel="noopener">{s.label}</a></li>)}
            </ul>
          </section>
        )}
      </Wrap>
      <QuoteBand lang={page.lang} />
    </>
  );
}
