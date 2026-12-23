import Link from "next/link";
import { translate, type Lang } from "@/lib/i18n";
import { footer, site } from "@/lib/site";

export function Footer({ lang }: { lang: Lang }) {
  return (
    <footer className="border-t border-line bg-board">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-[1.4fr_repeat(4,1fr)] md:px-8">
        <div>
          <p className="font-extrabold text-blue">{site.name}</p>
          <p className="mt-2 text-sm leading-relaxed text-soft">{translate(lang)("Corrugated packaging from Türkiye and Europe, delivered to US East Coast ports.")}</p>
          <p className="mt-3 text-sm"><a className="link" href={`mailto:${site.email}`}>{site.email}</a></p>
          {site.phone && <p className="mt-1 text-sm"><a className="link" href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}>{site.phone}</a></p>}
        </div>
        {footer[lang].map((c) => (
          <nav key={c.heading} aria-label={c.heading}>
            <p className="font-bold">{c.heading}</p>
            <ul className="mt-2 text-sm">
              {c.links.map(([label, href]) => <li key={href}><Link href={href} className="inline-block py-1.5 text-soft hover:text-ink hover:underline">{label}</Link></li>)}
            </ul>
          </nav>
        ))}
        <p className="border-t border-line pt-5 text-sm text-soft md:col-span-full">{translate(lang)("Photos are stock images from Pexels, used as illustration.")}</p>
      </div>
    </footer>
  );
}
