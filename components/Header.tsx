import Link from "next/link";
import { locales, translate, type Lang } from "@/lib/i18n";
import { languagePairs } from "@/lib/routes";
import { actions, mobileExtra, nav, site } from "@/lib/site";
import { LanguageLink } from "./LanguageLink";
import { MobileNav } from "./MobileNav";

/** Same drawing as app/icon.svg. */
const Mark = () => (
  <svg viewBox="0 0 64 64" width="32" height="32" aria-hidden="true" className="shrink-0"><rect width="64" height="64" rx="10" fill="#0f2550" /><path d="M12 30h40v20H12z" fill="#d7b48a" /><path d="M12 30l6-16h28l6 16z" fill="#f3ece2" /><circle cx="32" cy="22.5" r="5" fill="#c4281c" /><path d="M12 30h40" stroke="#0f2550" strokeWidth="2" strokeDasharray="4 3" /></svg>
);

export function Header({ lang }: { lang: Lang }) {
  const t = translate(lang);
  const pairs = languagePairs();
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 md:px-8">
        <Link href={locales[lang].home} className="flex items-center gap-2.5 text-lg font-extrabold leading-none tracking-tight text-blue"><Mark />{site.name}</Link>
        <nav aria-label={t("Main")} className="hidden items-center gap-3 whitespace-nowrap text-sm font-medium lg:flex xl:gap-4 xl:text-[.95rem]">
          {nav[lang].map((l) => <Link key={l.href} href={l.href} className="hover:text-blue hover:underline">{l.label}</Link>)}
          <LanguageLink lang={lang} pairs={pairs} short className="hover:text-blue hover:underline" />
          <Link href={actions[lang].quote} className="btn btn-red !min-h-10 !px-4">{t("Get a quote")}</Link>
        </nav>
        <MobileNav links={[...nav[lang], ...mobileExtra[lang]]} quote={{ label: t("Get a quote"), href: actions[lang].quote }} words={{ main: t("Main"), menu: t("Menu"), close: t("Close") }}>
          <LanguageLink lang={lang} pairs={pairs} className="block py-3.5 font-semibold text-blue" />
        </MobileNav>
      </div>
    </header>
  );
}
