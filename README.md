# wholesalepizzaboxes.com

B2B lead site for corrugated packaging from Türkiye and Europe to US ports. Next.js, Tailwind, Markdown content.

## Run

```
npm install
npm run dev          # http://localhost:3000
npm test             # landed cost model
npm run check:seo    # titles, descriptions, links, duplicate questions
npm run build
```

## Edit content

Every file in `content/` is a page: `content/guides/pizza-box-cost.md` is `/guides/pizza-box-cost`. The block at the top holds the title, H1, description, short answer, FAQs and sources. Change `updated` when you change facts. The sitemap, breadcrumbs, structured data and `/llms.txt` follow automatically.

`docs/keywords.md` lists which page answers which search.

## Update freight, duty and demurrage

Edit `lib/landed-cost.ts` and set `RATES_CHECKED` to the date you checked them. Some guides quote the same figures, so search `content/` for the old number.

## Settings

Copy `.env.example`. Without the three email settings the quote form tells visitors to write by email; it never pretends a request was sent.
