# WebyGrowth content plan

Site architecture, publishing schedule and the rules for adding to it.
Strategy and the Search Console data behind it: `SEO-STRATEGY.md`.
Link building and reviews: `OFF-PAGE-PLAN.md`.

## Where things stand

| | Count |
|---|---|
| Money pages (services + industries) | 19 |
| Location pages | 6 |
| Published guides | 20 |
| Scheduled guides | 24 |
| Total URLs in sitemap | 55 and growing as posts publish |

## Publishing schedule

Guides publish themselves: a post with a future `pubDate` stays out of the build until that
date, and the daily GitHub Action pings the Cloudflare deploy hook at 07:10 UTC.

| Date | Guide |
|---|---|
| 9 Dec | Best roofing websites · Carpet cleaning marketing · WooCommerce vs Shopify · WordPress vs Wix vs Squarespace · Website audit checklist |
| 11 Dec | Roofing SEO guide · Exterior cleaning marketing |
| 13 Dec | WooCommerce speed optimisation · Dental SEO UK |
| 15 Dec | Roofing website cost UK · Shopify SEO checklist |
| 17 Dec | Commercial cleaning contracts · WooCommerce SEO guide |
| 19 Dec | How to get roofing leads · Get more leads from your website |
| 22 Dec | Cleaning company SEO · WordPress maintenance |
| 29 Dec | Roofing Google Business Profile · WooCommerce checkout optimisation |
| 5 Jan | Choosing a dental website company · Cleaning company website cost |
| 8 Jan | Roofing website content guide · Shopify speed optimisation |
| 12 Jan | Restaurant local SEO · WooCommerce website cost UK |
| 15 Jan | WordPress security checklist · SEO website migration audit |
| 19 Jan | Elementor vs Gutenberg · Choosing a restaurant web design company |
| 22 Jan | Website redesign without losing rankings |

## Keyword map

One page owns each query. Head terms sit on money pages; guides take the question, comparison
and cost variants. Never write a second page for a keyword another page already targets —
two pages competing for one query is worse than one page doing it properly.

| Page | Owns |
|---|---|
| `/roofing-website-design/` | roofing website design, roofing web design, web design for roofers |
| `/seo-for-roofers/` | seo for roofers, roofing seo |
| `/cleaning-website-design/` | cleaning company website design |
| `/carpet-cleaning-website-design/` | carpet cleaning website design |
| `/window-cleaning-website-design/` | window cleaning website design, exterior cleaning websites |
| `/plumber-website-design/` | plumber website design |
| `/electrician-website-design/` | electrician website design |
| `/builder-website-design/` | builder website design |
| `/beauty-salon-website-design/` | beauty salon website design |
| `/dental-website-design/` | dental website design uk, dental web design |
| `/dental-seo/` | dental seo, seo for dentists |
| `/restaurant-website-design/` | restaurant website design uk |
| `/wordpress-website-design/` | wordpress website design uk, wordpress web design uk |
| `/woocommerce-store-design/` | woocommerce website design, woocommerce website development, woocommerce development |
| `/shopify-store-design/` | shopify store design uk |
| `/ecommerce-website-design/` | ecommerce website design uk |
| `/store-migrations/` | ecommerce store migration |
| `/website-redesign/` | website redesign services uk |
| `/seo-services/` | seo services for small business uk |
| `/local-seo-services/` | local seo services uk |
| `/free-website-audit/` | free website audit |
| `/web-design-{city}/` | web design {city} |

Each guide's primary keyword is in its `keyword` frontmatter field. `node check-content.mjs`
reports any two posts that claim the same one, and any post that claims a service page's phrase.

In-depth sections for the priority pages live in `src/data/niches.ts`. When you change a page,
update its date in `src/lib/last-modified.mjs`.

## Adding a guide

Create `src/content/blog/your-slug.md`:

```markdown
---
title: "Human-readable title"
metaTitle: "Shorter title for search results"   # only if title > 47 chars
description: "70–155 characters"
keyword: "one primary query no other page targets"
pubDate: 2027-02-02
category: "Web Design"   # Web Design | Ecommerce | SEO | Industry Guides | Growth
tags: ["Tag", "Tag"]
relatedService: "roofing-website-design"
featured: false
faqs:
  - q: "A question people actually search"
    a: "Answer completely in the first 25–45 words, then add detail."
---
```

Writing rules live in `WRITING-BRIEF.md`. The short version: answer-first opening, H2s phrased
as questions, 1,300–1,700 words, 5–6 internal links, 4 FAQs, no invented facts, British English.

Then run the checks before committing:

```bash
npm run build && node check-content.mjs
```

## Next content, when these 30 are live

Based on queries already showing in Search Console with impressions and no page behind them:

1. Plumber SEO / how plumbers get leads (supports the new plumber page)
2. Electrician website examples and EICR landing pages
3. Beauty salon booking systems compared
4. Builder website case-study structure
5. "Web design [city]" pages for Glasgow, Edinburgh, Liverpool, Sheffield, Nottingham
   — only once the existing six prove they rank; thin location pages hurt
6. End-of-tenancy cleaning marketing (strong search demand inside the cleaning cluster)
7. Google Business Profile guides for each trade, mirroring the roofing one
8. Website speed for WordPress specifically (separate from the general Core Web Vitals guide)

## Monthly routine

- **Search Console → Performance**: any query with impressions and no clicks is a brief.
- **Search Console → Pages**: fix anything new under "Not indexed".
- Update the oldest guides, set `updatedDate`, and add links from new guides to old ones.
- `node audit.mjs` for a full technical crawl, `node check-content.mjs` for content checks.
