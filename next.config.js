/** @type {import('next').NextConfig} */
const to = (destination, ...sources) => sources.map((source) => ({ source, destination, permanent: true }));

module.exports = {
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: { globalNotFound: true, inlineCss: true },
  outputFileTracingIncludes: { "/**": ["./content/**/*"] },
  async headers() {
    return [
      // Vercel's own address must not compete with the real domain in search.
      { source: "/(.*)", has: [{ type: "host", value: "(?<host>.*)\\.vercel\\.app" }], headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
      { source: "/(.*)", headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      ] },
    ];
  },
  // URLs from the first version of the site, folded into the page that now covers the topic.
  async redirects() {
    return [
      ...to("/pizza-boxes", "/products", "/wholesale-pizza-boxes", "/bulk-pizza-boxes", "/plain-pizza-boxes", "/window-pizza-boxes", "/vented-pizza-boxes", "/pizza-box-liners", "/benefits", "/benefits/:p", "/applications", "/applications/:p"),
      ...to("/custom-printed-pizza-boxes", "/custom-pizza-boxes", "/logo-pizza-boxes", "/branded-pizza-boxes", "/personalized-pizza-boxes", "/full-color-pizza-boxes", "/printing-capabilities"),
      ...to("/corrugated-pizza-boxes", "/heavy-duty-pizza-boxes"),
      ...to("/premium-pizza-boxes", "/clay-coated-pizza-boxes"),
      ...to("/kraft-pizza-boxes", "/eco-friendly-pizza-boxes"),
      ...to("/private-label-pizza-boxes", "/oem-pizza-boxes", "/custom-manufacturing", "/industries/private-label"),
      ...to("/sourcing/turkey", "/pizza-box-manufacturer", "/export", "/factory", "/compare/importer-vs-manufacturer"),
      ...to("/about", "/quality-control", "/certifications", "/about/:p", "/testimonials"),
      ...to("/sizes/:size", "/pizza-box-sizes/:size"),
      ...to("/sizes", "/pizza-box-sizes", "/resources/pizza-box-dimensions"),
      ...to("/guides/b-flute-vs-e-flute", "/materials", "/materials/:p", "/resources/pizza-box-thickness", "/resources/corrugated-grades", "/resources/b-flute-vs-e-flute"),
      ...to("/guides/custom-printing-guide", "/printing", "/printing/:p", "/resources/pizza-box-printing", "/compare/offset-vs-flexo-printing", "/compare/litho-vs-digital-printing"),
      ...to("/guides/pizza-box-cost", "/resources/pizza-box-cost"),
      ...to("/guides/food-safety-fda-pfas", "/resources/fda-compliance", "/resources/fsc-certification"),
      ...to("/guides/wholesale-pizza-box-buying-guide", "/resources/moq-guide", "/resources/lead-times", "/resources/how-to-store-pizza-boxes", "/resources/how-to-choose-pizza-boxes", "/guides/restaurant-packaging-guide", "/guides/foodservice-packaging-guide", "/compare/wholesale-vs-retail-pizza-boxes", "/compare/printed-vs-plain-pizza-boxes"),
      ...to("/guides/pizza-chain-packaging-spec", "/guides/pizza-franchise-packaging-guide"),
      ...to("/private-label-pizza-boxes", "/guides/private-label-pizza-box-guide"),
      ...to("/guides", "/resources"),
      ...to("/compare/turkey-vs-china-pizza-boxes", "/compare/china-vs-usa-pizza-boxes"),
      ...to("/ports/new-york-new-jersey", "/locations/new-york", "/locations/new-york-city", "/locations/philadelphia", "/locations/pennsylvania"),
      ...to("/ports/miami", "/locations/florida", "/locations/miami", "/locations/orlando"),
      ...to("/ports", "/locations", "/locations/:p"),
      ...to("/industries/pizza-chains", "/industries/franchises", "/industries/restaurant-groups", "/buyers/pizza-chains"),
      ...to("/industries/food-distributors", "/industries/foodservice", "/industries/convenience-stores", "/buyers/distributors"),
      ...to("/industries/independent-pizzerias", "/industries/pizzerias", "/industries/ghost-kitchens"),
      ...to("/industries/frozen-pizza", "/industries/frozen-pizza-manufacturers"),
      ...to("/industries", "/buyers", "/buyers/:p"),
      ...to("/get-quote", "/download-catalog"),
      ...to("/es/puertos/miami", "/es/puerto-de-miami"),
      ...to("/es/guias/precio-de-cajas-para-pizza", "/es/precio-de-cajas-para-pizza"),
      ...to("/es/guias/importar-cajas-para-pizza", "/es/importar-cajas-para-pizza"),
    ];
  },
};
