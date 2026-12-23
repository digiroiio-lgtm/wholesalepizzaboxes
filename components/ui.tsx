import Link from "next/link";
import type { Faq } from "@/lib/content";
import { langOf, translate, type Lang } from "@/lib/i18n";
import type { PageInfo } from "@/lib/pages";
import { actions } from "@/lib/site";
import { lead, slugify } from "@/lib/text";

export const Wrap = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`mx-auto w-full max-w-6xl px-5 md:px-8 ${className}`}>{children}</div>
);

export function Breadcrumbs({ items }: { items: { label: string; path: string }[] }) {
  if (items.length < 2) return null;
  return (
    <nav aria-label={translate(langOf(items[0].path))("Breadcrumb")} className="text-sm text-soft">
      <ol className="flex flex-wrap gap-x-2 gap-y-1">
        {items.map((c, i) => (
          <li key={c.path} className="flex gap-2">
            {i < items.length - 1 ? <><Link href={c.path} className="hover:underline">{c.label}</Link><span aria-hidden>/</span></> : <span aria-current="page">{c.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <dl className="divide-y divide-line border-y border-line">
      {faqs.map((f) => (
        <div key={f.q} id={slugify(f.q)} className="grid scroll-mt-24 gap-2 py-5 md:grid-cols-[2fr_3fr] md:gap-8">
          <dt className="font-bold">{f.q}</dt>
          <dd className="leading-relaxed text-soft">{f.a}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Questions that link to the page with the full answer, so the text is not repeated across pages. */
export function FaqIndex({ items }: { items: (Faq & { path: string })[] }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {items.map((f) => (
        <li key={f.q} className="grid gap-2 py-5 md:grid-cols-[2fr_3fr] md:gap-8">
          <h3 className="font-bold"><Link href={`${f.path}#${slugify(f.q)}`} className="link">{f.q}</Link></h3>
          <p className="leading-relaxed text-soft">{lead(f.a)}</p>
        </li>
      ))}
    </ul>
  );
}

/** Index of pages: a ruled list, so it scans like a contents page. */
export function PageList({ pages }: { pages: PageInfo[] }) {
  return (
    <ul className="grid border-t border-line md:grid-cols-2 md:gap-x-10">
      {pages.map((p) => (
        <li key={p.path} className="border-b border-line">
          <Link href={p.path} className="group block h-full py-5">
            <span className="text-lg font-bold text-blue group-hover:underline">{p.label}</span>
            <span className="mt-1 block leading-relaxed text-soft">{p.description}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function QuoteBand({ title, lang = "en" }: { title?: string; lang?: Lang }) {
  const t = translate(lang);
  return (
    <section className="on-dark bg-night text-white">
      <Wrap className="flex flex-col gap-6 py-12 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-3xl font-extrabold">{title ?? t("Get a landed price for your boxes")}</h2>
          <p className="mt-2 max-w-xl text-white/80">{t("Send sizes, monthly quantity and your port or ZIP code. You get the price with freight and duty shown separately.")}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href={actions[lang].quote} className="btn btn-red">{t("Request a quote")}</Link>
          <Link href={actions[lang].samples} className="btn btn-line">{t("Request samples")}</Link>
        </div>
      </Wrap>
    </section>
  );
}
