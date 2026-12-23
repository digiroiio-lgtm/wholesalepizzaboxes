import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs, FaqList, PageList, QuoteBand, Wrap } from "@/components/ui";
import { allPages, childrenOf, crumbs, getPage } from "@/lib/content";
import { meta, pageSchema } from "@/lib/seo";

type Props = { params: Promise<{ slug: string[] }> };
export const dynamicParams = false;
export const generateStaticParams = () => allPages().map((p) => ({ slug: p.path.slice(1).split("/") }));

const find = async (params: Props["params"]) => getPage("/" + (await params).slug.join("/"));

export async function generateMetadata({ params }: Props) {
  const page = await find(params);
  return page ? meta({ ...page, type: page.type === "guide" ? "article" : "website" }) : {};
}

const date = (d: string) => new Date(d + "T00:00:00Z").toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" });

export default async function ContentPage({ params }: Props) {
  const page = await find(params);
  if (!page) notFound();
  const kids = childrenOf(page);
  const trail = crumbs(page);
  const related = page.related.map(getPage).filter((p) => !!p);

  return (
    <>
      <JsonLd graph={pageSchema(page, trail, kids)} />
      <div className="bg-board">
        <Wrap className="py-8 md:py-12">
          <Breadcrumbs items={trail} />
          <h1 className="mt-5 max-w-4xl text-4xl font-extrabold leading-[1.08] md:text-5xl">{page.h1}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed md:text-xl">{page.answer}</p>
          {(page.cta || page.type === "product" || page.type === "service") && (
            <div className="mt-6 flex flex-wrap gap-3">
              {page.cta?.href.endsWith(".xlsx") ? <a href={page.cta.href} download className="btn btn-red">{page.cta.label}</a> : <Link href={page.cta?.href ?? "/get-quote"} className="btn btn-red">{page.cta?.label ?? "Request a quote"}</Link>}
              <Link href={page.path.startsWith("/sizes/") ? `/request-samples?size=${page.path.slice(7).replace("-", "%20")}` : "/request-samples"} className="btn btn-line">Request samples</Link>
            </div>
          )}
          <p className="mt-6 text-sm text-soft">Updated <time dateTime={page.updated}>{date(page.updated)}</time></p>
        </Wrap>
      </div>

      {page.html && (
        <Wrap className="grid gap-10 py-12 lg:grid-cols-[1fr_15rem] lg:gap-16">
          <article className="prose min-w-0" dangerouslySetInnerHTML={{ __html: page.html }} />
          {page.toc.length > 2 && (
            <nav aria-label="On this page" className="hidden text-sm lg:block">
              <div className="sticky top-24 border-l-2 border-kraft pl-4">
                <p className="font-bold">On this page</p>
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
          <h2 className="mb-5 text-3xl font-extrabold">{page.path === "/guides" ? "All guides" : `Explore ${page.label.toLowerCase().replace("us ports", "US ports")}`}</h2>
          <PageList pages={kids} />
        </Wrap>
      )}

      {page.faqs.length > 0 && (
        <Wrap className="py-10">
          <h2 className="mb-5 text-3xl font-extrabold">Common questions</h2>
          <FaqList faqs={page.faqs} />
        </Wrap>
      )}

      <Wrap className="grid gap-10 pb-16 pt-6 md:grid-cols-2">
        {page.related.length > 0 && (
          <section>
            <h2 className="text-xl font-bold">Read next</h2>
            <ul className="mt-3 space-y-2">
              {related.map((p) => <li key={p.path}><Link href={p.path} className="link">{p.label}</Link></li>)}
              {page.related.includes("/landed-cost-calculator") && <li><Link href="/landed-cost-calculator" className="link">Landed cost calculator</Link></li>}
              {page.related.includes("/faq") && <li><Link href="/faq" className="link">Frequently asked questions</Link></li>}
            </ul>
          </section>
        )}
        {page.sources.length > 0 && (
          <section>
            <h2 className="text-xl font-bold">Sources</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {page.sources.map((s) => <li key={s.url}><a href={s.url} className="link" rel="noopener">{s.label}</a></li>)}
            </ul>
          </section>
        )}
      </Wrap>
      <QuoteBand />
    </>
  );
}
