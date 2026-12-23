import Link from "next/link";
import { Icon, IconTile } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import type { Faq } from "@/lib/content";
import { langOf, translate, type Lang } from "@/lib/i18n";
import { pageIcon, type IconName } from "@/lib/icons";
import type { PageInfo } from "@/lib/pages";
import { photosOf, type PhotoName } from "@/lib/photos";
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
    <div className="divide-y divide-line border-y border-line">
      {faqs.map((f, i) => (
        <details key={f.q} className="faq" open={i === 0}>
          <summary>{f.q}</summary>
          {/* The id sits inside, so a link to the answer opens it. */}
          <p id={slugify(f.q)} className="max-w-3xl scroll-mt-40 pb-5 leading-relaxed text-soft">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** Questions that link to the page with the full answer, so the text is not repeated across pages. */
export function FaqIndex({ items, lang = "en" }: { items: (Faq & { path: string })[]; lang?: Lang }) {
  return (
    <div className="border-t border-line md:columns-2 md:gap-x-12">
      {items.map((f) => (
        <details key={f.q} className="faq break-inside-avoid border-b border-line">
          <summary><h3 className="font-semibold leading-snug">{f.q}</h3></summary>
          <p className="pb-5 leading-relaxed text-soft">{lead(f.a)} <Link href={`${f.path}#${slugify(f.q)}`} className="link">{translate(lang)("Full answer")}</Link></p>
        </details>
      ))}
    </div>
  );
}

/** Title block of a page: text on the left, photo on the right. */
export function PageHero({ trail, h1, lead, photo, lang = "en", children }: { trail: { label: string; path: string }[]; h1: string; lead: React.ReactNode; photo?: PhotoName; lang?: Lang; children?: React.ReactNode }) {
  return (
    <div className="bg-board">
      <Wrap className="py-8 md:py-12">
        <Breadcrumbs items={trail} />
        <div className={photo ? "mt-5 grid items-center gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-14" : "mt-5"}>
          <div>
            <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.08] md:text-5xl">{h1}</h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed">{lead}</p>
            {children}
          </div>
          {photo && <Photo name={photo} lang={lang} priority sizes="(min-width: 1024px) 480px, 92vw" className="aspect-[16/9] lg:aspect-[4/3]" />}
        </div>
      </Wrap>
    </div>
  );
}

/** Pages as photo cards. */
export function PhotoCards({ pages }: { pages: PageInfo[] }) {
  return (
    <ul className="grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
      {pages.map((p) => {
        const [photo] = photosOf(p);
        return (
          <li key={p.path}>
            <Link href={p.path} className="group block">
              {photo && <Photo name={photo} lang={p.lang} sizes="(min-width: 1024px) 350px, (min-width: 640px) 46vw, 92vw" className="aspect-[3/2]" />}
              <span className="mt-4 block text-lg font-bold text-blue group-hover:underline">{p.label}</span>
              <span className="mt-1 block leading-relaxed text-soft">{p.description}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** Short links with an icon and no description. */
export function IconLinks({ pages }: { pages: PageInfo[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {pages.map((p) => (
        <li key={p.path}>
          <Link href={p.path} className="group flex h-full items-center gap-3.5 rounded-xl border border-line p-3.5 transition-colors hover:border-blue">
            <IconTile name={pageIcon(p)} />
            <span className="font-semibold leading-snug group-hover:text-blue">{p.label}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Section title with its icon, for pages written in code. Markdown pages get theirs from lib/content.ts. */
export const H2 = ({ icon, id, children }: { icon: IconName; id?: string; children: React.ReactNode }) => <h2 id={id}><IconTile name={icon} /><span>{children}</span></h2>;

/** Index of pages: icon, title and one line on each. */
export function PageList({ pages }: { pages: PageInfo[] }) {
  return (
    <ul className="grid border-t border-line md:grid-cols-2 md:gap-x-10">
      {pages.map((p) => (
        <li key={p.path} className="border-b border-line">
          <Link href={p.path} className="group flex h-full gap-4 py-5">
            <IconTile name={pageIcon(p)} />
            <span>
              <span className="text-lg font-bold text-blue group-hover:underline">{p.label}</span>
              <span className="mt-1 block leading-relaxed text-soft">{p.description}</span>
            </span>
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
          <Icon name="ship-cargo" size={34} className="mb-3 text-kraft" />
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
