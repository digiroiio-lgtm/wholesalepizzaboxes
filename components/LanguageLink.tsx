"use client";
import { usePathname } from "next/navigation";
import { langs, locales, type Lang } from "@/lib/i18n";

/** Links to the same page in the other language, or to that language's home page. */
export function LanguageLink({ lang, pairs, className, short }: { lang: Lang; pairs: Record<string, string>; className?: string; short?: boolean }) {
  const path = usePathname();
  const other = langs.find((l) => l !== lang)!;
  const { name, home, hreflang, htmlLang } = locales[other];
  // A plain link: each language has its own root layout, so this is a full page load.
  return <a href={pairs[path] ?? home} hrefLang={hreflang} lang={htmlLang} aria-label={short ? name : undefined} className={className}>{short ? other.toUpperCase() : name}</a>;
}
