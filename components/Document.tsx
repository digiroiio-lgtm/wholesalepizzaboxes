import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "@/app/globals.css";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { JsonLd } from "./JsonLd";
import { locales, translate, type Lang } from "@/lib/i18n";
import { orgSchema, websiteSchema } from "@/lib/seo";
import { site } from "@/lib/site";

// next/font sizes the fallback font to match, so text does not jump when the real one loads. Not preloaded: it would delay the first paint on phones.
const archivo = localFont({
  src: "../node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2",
  weight: "100 900", display: "swap", preload: false, adjustFontFallback: false, variable: "--font-archivo", declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});

export const baseMetadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.name,
  description: site.description,
  applicationName: site.name,
  ...(process.env.GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } } : {}),
};
export const baseViewport: Viewport = { themeColor: "#0f2550" };

/** The page shell. Each language has its own root layout so that <html lang> is right. */
export function Document({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={locales[lang].htmlLang} className={archivo.variable}>
      <body>
        <JsonLd graph={[orgSchema, websiteSchema]} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:bg-white focus:p-3">{translate(lang)("Skip to content")}</a>
        <Header lang={lang} />
        <main id="main">{children}</main>
        <Footer lang={lang} />
      </body>
    </html>
  );
}
