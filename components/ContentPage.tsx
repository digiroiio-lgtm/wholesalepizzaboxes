import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs, FaqList, PageList, QuoteBand, Wrap } from "@/components/ui";
import { childrenOf, crumbs, type Page } from "@/lib/content";
import { locales, translate, type Lang } from "@/lib/i18n";
import { readNext } from "@/lib/routes";
import { contentGraph } from "@/lib/seo";
import { actions, site } from "@/lib/site";

const date = (d: string, lang: Lang) => new Date(d + "T00:00:00Z").toLocaleDateString(locales[lang].htmlLang, { dateStyle: "long", timeZone: "UTC" });

/** One Markdown page, in its own language. */
export function ContentPage({ page }: { page: Page }) {
  const t = translate(page.lang);
  const { quote, samples } = actions[page.lang];
  const kids = childrenOf(page);
  const trail = crumbs(page);
  const next = readNext(page);

  return (
    <>
      <JsonLd graph={contentGraph(page, trail, kids)} />
      <div className="bg-board">
        <Wrap className="py-8 md:py-12">
          <Breadcrumbs items={trail} />
          <h1 className="mt-5 max-w-4xl text-4xl font-extrabold leading-[1.08] md:text-5xl">{page.h1}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed md:text-xl">{page.answer}</p>
          {(page.cta || page.path === locales[page.lang].home || page.type === "product" || page.type === "service") && (
            <div className="mt-6 flex flex-wrap gap-3">
              {page.cta?.href.endsWith(".xlsx") ? <a href={page.cta.href} download className="btn btn-red">{page.cta.label}</a> : <Link href={page.cta?.href ?? quote} className="btn btn-red">{page.cta?.label ?? t("Request a quote")}</Link>}
              <Link href={page.path.startsWith("/sizes/") ? `/request-samples?size=${page.path.slice(7).replace("-", "%20")}` : samples} className="btn btn-line">{t("Request samples")}</Link>
            </div>
          )}
          <p className="mt-6 text-sm text-soft">{t("Updated")} <time dateTime={page.updated}>{date(page.updated, page.lang)}</time>{page.type === "guide" && page.lang === "en" && <> {t("by")} <Link href="/about#how-our-guides-are-written" className="underline">{site.name}</Link></>}</p>
        </Wrap>
      </div>

      {page.html && (
        <Wrap className="grid gap-10 py-12 lg:grid-cols-[1fr_15rem] lg:gap-16">
          <article className="prose min-w-0" dangerouslySetInnerHTML={{ __html: page.html }} />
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

      {kids.length > 0 && (
        <Wrap className="py-12">
          <h2 className="mb-5 text-3xl font-extrabold">{page.path === "/guides" ? "All guides" : page.lang === "en" ? `Explore ${page.label.toLowerCase().replace("us ports", "US ports")}` : t("Explore")}</h2>
          <PageList pages={kids} />
        </Wrap>
      )}

      {page.faqs.length > 0 && (
        <Wrap className="py-10">
          <h2 className="mb-5 text-3xl font-extrabold">{t("Common questions")}</h2>
          <FaqList faqs={page.faqs} />
        </Wrap>
      )}

      <Wrap className="grid gap-10 pb-16 pt-6 md:grid-cols-2">
        {next.length > 0 && (
          <section>
            <h2 className="text-xl font-bold">{t("Read next")}</h2>
            <ul className="mt-3 space-y-2">
              {next.map((p) => <li key={p.path}><Link href={p.path} className="link">{p.label}</Link></li>)}
            </ul>
          </section>
        )}
        {page.sources.length > 0 && (
          <section>
            <h2 className="text-xl font-bold">{t("Sources")}</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {page.sources.map((s) => <li key={s.url}><a href={s.url} className="link" rel="noopener">{s.label}</a></li>)}
            </ul>
          </section>
        )}
      </Wrap>
      <QuoteBand lang={page.lang} />
    </>
  );
}
