# WebyGrowth SEO Build — December 2026

Baseline from Search Console (3 months): **327 queries, ~1.1K+ impressions, position ~72, 2 clicks.**
Google already knows what this site is about. It has impressions and no rankings because there is
not enough content depth behind the service pages, and no pages at all for several things people
are searching for.

## Demand clusters found in Search Console

| Cluster | Impressions | Top queries |
|---|---|---|
| **Roofing** | ~668 | roofing industry web design services (135), roofing web design (108), web design for roofing industry (105), website builder for roofing company (55), roofing website builder (54), roofing websites (53), website design for roofing (52), great roofing websites (44), roofer website development (34), best roofing websites (28) |
| **WooCommerce** | ~471 | woocommerce website design (202), woocommerce web design (157), woocommerce store design (112) |
| **Cleaning** | ~292 | high converting cleaning websites (190), web developers for cleaners (29), carpet cleaning web design services (27), high converting exterior cleaning websites (24), high converting carpet cleaning websites (22) |
| **WordPress UK** | ~134 | wordpress web design uk (114), wordpress build uk (20) |
| **Dental** | ~95 | dental website design uk (51), dental website design companies (44) |
| **Restaurant** | ~56 | restaurant web design companies (36), restaurant website design kent (20) |
| **Shopify** | ~59 | shopify store design uk (59) |
| **Migration / audit** | ~48 | ecommerce migration checklist (26), seo website migration audits (22) |

Two conclusions:
1. **Roofing and cleaning are the strongest niches** — build them out hard, including sub-trades
   (carpet cleaning, exterior/window cleaning) that have their own demand.
2. **Regional queries exist** ("restaurant website design kent"), so location pages are justified.

## What gets built

### New money pages (16)

**Industry pages (6)** — each targets `<trade> website design`:
`/carpet-cleaning-website-design/` · `/window-cleaning-website-design/` ·
`/plumber-website-design/` · `/electrician-website-design/` ·
`/builder-website-design/` · `/beauty-salon-website-design/`

**Service pages (4):**
`/ecommerce-website-design/` (umbrella above WooCommerce + Shopify) ·
`/website-redesign/` · `/local-seo-services/` · `/free-website-audit/` (conversion landing page)

**Location pages (6):** `/web-design-london/` · `/web-design-manchester/` ·
`/web-design-birmingham/` · `/web-design-leeds/` · `/web-design-bristol/` · `/web-design-kent/`

Location pages carry genuinely different content per city — local sectors, the areas covered and
locally relevant advice. They never claim an office or address that does not exist, because fake
local presence is what gets sites penalised and profiles suspended.

### 30 new guides

One primary keyword each, chosen so no two pages compete for the same query (keyword cannibalisation
is the most common self-inflicted SEO wound). Head terms like "woocommerce website design" stay on
the money page; guides take the question, comparison, cost and how-to variants.

| # | Slug | Primary keyword | Funnels to |
|---|---|---|---|
| 1 | best-roofing-websites | best roofing websites | /roofing-website-design/ |
| 2 | roofing-seo-guide | roofing seo | /local-seo-services/ |
| 3 | roofing-website-cost-uk | roofing website cost uk | /roofing-website-design/ |
| 4 | how-to-get-roofing-leads | how to get roofing leads | /roofing-website-design/ |
| 5 | roofing-google-business-profile | roofing google business profile | /local-seo-services/ |
| 6 | roofing-website-content-guide | what to put on a roofing website | /roofing-website-design/ |
| 7 | carpet-cleaning-marketing | carpet cleaning marketing | /carpet-cleaning-website-design/ |
| 8 | exterior-cleaning-marketing | exterior cleaning marketing | /window-cleaning-website-design/ |
| 9 | commercial-cleaning-contracts-online | win commercial cleaning contracts | /cleaning-website-design/ |
| 10 | cleaning-company-seo | cleaning company seo | /local-seo-services/ |
| 11 | cleaning-company-website-cost | cleaning company website cost | /cleaning-website-design/ |
| 12 | woocommerce-vs-shopify-uk | woocommerce vs shopify uk | /ecommerce-website-design/ |
| 13 | woocommerce-speed-optimisation | woocommerce speed optimisation | /woocommerce-store-design/ |
| 14 | woocommerce-seo-guide | woocommerce seo | /seo-services/ |
| 15 | woocommerce-checkout-optimisation | woocommerce checkout optimisation | /woocommerce-store-design/ |
| 16 | woocommerce-website-cost-uk | woocommerce website cost uk | /woocommerce-store-design/ |
| 17 | wordpress-vs-wix-squarespace | wordpress vs wix | /wordpress-website-design/ |
| 18 | wordpress-maintenance-guide | wordpress maintenance | /website-redesign/ |
| 19 | wordpress-security-checklist | wordpress security checklist | /wordpress-website-design/ |
| 20 | elementor-vs-gutenberg | elementor vs gutenberg | /wordpress-website-design/ |
| 21 | dental-seo-uk | dental seo uk | /local-seo-services/ |
| 22 | choosing-dental-website-company | dental website design companies | /dental-website-design/ |
| 23 | restaurant-local-seo | restaurant local seo | /local-seo-services/ |
| 24 | choosing-restaurant-web-design-company | restaurant web design companies | /restaurant-website-design/ |
| 25 | shopify-seo-checklist | shopify seo checklist | /shopify-store-design/ |
| 26 | shopify-speed-optimisation | shopify speed optimisation | /shopify-store-design/ |
| 27 | seo-website-migration-audit | seo website migration audit | /store-migrations/ |
| 28 | website-redesign-without-losing-rankings | website redesign without losing seo | /website-redesign/ |
| 29 | website-audit-checklist | website audit checklist | /free-website-audit/ |
| 30 | get-more-leads-from-your-website | get more leads from website | /free-website-audit/ |

Posts are staggered from 9 December into January rather than dumped at once: a sudden flood of
identical-looking pages is a quality signal nobody wants to send.

## On-page rules applied to every page

- One H1, H2s phrased as the questions people actually search.
- Answer-first opening: the first 40 words answer the query so they can be quoted by AI Overviews,
  ChatGPT, Perplexity and featured snippets (this is the AEO/GEO layer).
- Title ≤ 60 characters, meta description 70–160.
- 4–6 FAQs per page, each answer opening with a complete 25–45 word response.
- 5+ internal links per page, pointing up to the money page and across to sibling guides.

## Technical layer

- Schema: Organization, WebSite, WebPage, Service, OfferCatalog, BreadcrumbList, FAQPage,
  BlogPosting, ItemList on listings, and LocalBusiness-style `areaServed` on location pages.
- Sitemap priorities by page type; `lastmod` from real content dates.
- `llms.txt` and `llms-full.txt` regenerate to include every new page.
- Scheduled publishing continues via the daily Cloudflare deploy hook.

## Off-page (needs the owner, not the codebase)

No amount of on-page work substitutes for links and reviews. The actions that matter, in order:
Google Business Profile reviews → UK directory citations (Yell, FreeIndex, Cylex, Scoot) →
footer credit links on client sites → guest posts on UK trade and small-business blogs →
supplier and partner links. `OFF-PAGE-PLAN.md` holds the detail.
