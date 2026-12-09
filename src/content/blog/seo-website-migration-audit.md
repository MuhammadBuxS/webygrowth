---
title: "SEO Website Migration Audit: What to Check Before You Switch"
metaTitle: "SEO Website Migration Audit Checklist"
description: "A UK guide to the SEO audit to run before a website or store migration: URL inventory, redirects, backlinks, baselines and post-launch monitoring."
keyword: "seo website migration audit"
pubDate: 2027-01-15
category: "SEO"
tags: ["Migration","SEO","Audit"]
relatedService: "store-migrations"
featured: false
faqs:
  - q: "What is an SEO website migration audit?"
    a: "An SEO migration audit is a structured review of your current site before you move it, recording every URL, its traffic, links, metadata and structured data so nothing important is lost. It gives you a baseline and a redirect plan, so you can launch the new site and prove whether rankings held."
  - q: "How long does a pre-migration SEO audit take?"
    a: "For a small business site, expect a few days to a couple of weeks depending on size and how tidy the existing site is. Large stores with thousands of products take longer. It is best done before design and build are finalised, because the findings change what you build."
  - q: "Why do websites lose traffic after a migration?"
    a: "Sites usually lose traffic because URLs change without proper redirects, pages with rankings or backlinks are dropped, metadata is lost, or a staging block is left on after launch. These are avoidable. A pre-migration audit exists to find and prevent each of them before the switch."
  - q: "Do I need to keep the same URLs when I change platform?"
    a: "Keeping the same URLs is the safest option and removes most redirect risk, but it is not always possible when changing platform. Where URLs must change, map every old URL to the most relevant new one with a permanent 301 redirect, and test them before launch."
---

An SEO website migration audit is a full review of your current site, completed before you switch platform, domain or structure, that records every page, link, redirect and measurement you will need to protect your rankings. Sites that skip it tend to lose traffic overnight, because old URLs stop working, valuable pages vanish or a staging block is left switched on.

WebyGrowth handles [store migrations](/store-migrations/) and site rebuilds for UK businesses, and the audit is the part we would never skip. Nothing here promises a particular result, but doing this work properly removes the avoidable reasons for a drop. If you are moving an online shop specifically, our [ecommerce website migration checklist](/blog/ecommerce-website-migration-checklist/) covers the store-specific tasks alongside this audit.

## Why does skipping a migration audit cost traffic?

Skipping the audit costs traffic because search engines have built up a picture of your old site, page by page, and a migration changes that picture. If URLs change without redirects, or strong pages disappear, Google has nothing to connect the old pages to the new ones.

Most losses are caused by a small number of preventable problems:

- Old URLs that return an error because nobody mapped them.
- Redirects sent to the homepage instead of the closest matching page.
- Pages that earned links or traffic removed during a content tidy-up.
- Titles, descriptions and structured data not carried over.
- A staging site's "do not index" setting accidentally left on after launch.
- No baseline, so nobody can tell what changed or when.

The last point matters more than people expect. Without a before measurement, you cannot tell a genuine problem from normal movement.

## What does a pre-migration SEO audit cover?

A pre-migration audit covers a complete URL inventory, a ranking and traffic baseline, backlink mapping, metadata and structured data, a redirect plan, an internal link review and a measurement baseline. Each stage captures something you cannot reliably reconstruct after launch.

| Audit stage | What to capture | Why it matters |
|---|---|---|
| Full crawl and URL inventory | Every indexable URL, status codes, canonicals, page types | Forms the master list for redirect mapping and shows what exists today |
| Performance by page | Organic traffic, enquiries or sales, top landing pages | Identifies pages you must not lose or weaken |
| Backlink profile | Which pages receive external links and from where | Pages with links need priority redirects so link value carries over |
| Metadata inventory | Titles, meta descriptions, headings | Prevents rewrites by accident and preserves tested wording |
| Structured data | Product, FAQ, review, local business markup in use | Rich results can disappear if markup is not rebuilt |
| Redirect map | Old URL to new URL, one to one | The core protection against broken links and lost rankings |
| Internal link audit | Links between pages, navigation, breadcrumbs | Keeps authority flowing and avoids orphaned pages |
| Analytics and Search Console baseline | Traffic, impressions, clicks, index coverage, conversions | Gives a before measurement for comparing after launch |
| Staging control | Password or noindex on test site, with a launch removal task | Stops the test site being indexed, and stops the live site being blocked |

Each of these is worth a closer look.

### Full URL inventory and crawl

Crawl the live site with a tool such as Screaming Frog or similar, and export every URL with its status code, title, canonical and indexability. Add URLs from your sitemap, Google Search Console and analytics, because a crawl alone misses pages that are not linked internally but still earn traffic. Merge the lists into one master inventory.

### Identifying pages by traffic, conversions and links

Not every page matters equally. Rank your URLs by organic traffic, by conversions and by external links, then mark the top group as protected. These pages get one-to-one redirects to closely matched equivalents, individual testing after launch and careful content parity. Low-value pages can be consolidated, but make that a deliberate decision, not an accident.

### Backlink profile mapping

Export the external links pointing at your site from Search Console and, if you have access, a link tool. List which URLs receive them. Pages with valuable links should either keep their address or redirect directly to the closest new page. Redirecting everything to the homepage wastes that value and often gets treated as an error by search engines.

### Metadata and structured data inventory

Record titles, meta descriptions, headings and any structured data such as product, FAQ or local business markup. If your new platform generates different titles by default, you may overwrite wording that took time to refine. Rebuild structured data on the new site and test it before launch.

### Redirect mapping rules

Redirects are the heart of a migration. Use permanent 301 redirects, map each old URL to the most relevant new one, and avoid chains where one redirect points to another. Write rules for patterns, such as category and product paths, then list exceptions by hand. Test every redirect on staging before launch and again on the live site afterwards.

### Internal link audit

Check navigation, footer links, breadcrumbs and in-content links. A redesign often changes menus and quietly orphans pages that used to be one click from the homepage. Update internal links to point straight to new URLs, instead of relying on redirects to do the work.

### Analytics and Search Console baseline

Before launch, record organic sessions, conversions, top queries, impressions and index coverage for at least several weeks, ideally including a comparable seasonal period. Confirm that analytics tracking, conversion events and Search Console verification will all work on the new site from the first day.

### Staging access control

Keep the staging site private with password protection, and not only a "noindex" tag, so it cannot be crawled or indexed. Then put the removal of that block on your launch checklist as a named task. A site launched with the staging block still active can disappear from search, and it happens more often than it should.

## What should you check after launch, and when?

After launch, check the site on day 1, day 7, day 30 and day 90, comparing each against your baseline. Early checks catch technical faults, while later ones show whether rankings and conversions have settled.

**Day 1.** Confirm the staging block is gone and robots.txt allows crawling. Test the highest-priority redirects, submit the new sitemap in Search Console, check that analytics and conversion tracking fire, and crawl the live site for errors.

**Day 7.** Review Search Console for crawl errors, new 404s and index coverage changes. Check that titles, canonicals and structured data are rendering as planned. Fix any redirect gaps found through real traffic.

**Day 30.** Compare organic traffic, impressions, clicks and conversions against your baseline. Some fluctuation is normal while Google reprocesses the site, so look for patterns on your protected pages rather than panicking over daily noise.

**Day 90.** Judge the result properly. By now, rankings should have settled, and you can see which pages recovered, which lagged and which need attention. Review redirects that still receive traffic, and consider whether any old URLs can be tidied further.

If traffic drops sharply in the first days, work through the checks in order: indexing blocks, redirects, then tracking. Many alarming drops turn out to be broken tracking rather than lost visitors.

## How does this fit with a redesign or platform change?

The same audit applies to any change that alters URLs, structure or content, whether that is a platform move, a domain change or a redesign. Our guide to [redesigning a website without losing rankings](/blog/website-redesign-without-losing-rankings/) explains how to protect search visibility through design decisions, and our [website redesign](/website-redesign/) service builds this audit into the project.

Where a migration happens alongside wider search work, it is sensible to coordinate it with your [SEO services](/seo-services/) so that technical protection and longer-term improvement do not pull in different directions.

A final point of honesty: sometimes the audit shows that a migration is not worth the risk right now. If the current site performs well and the reasons for moving are cosmetic, it can be better to improve it in place. We would rather tell you that than sell you a rebuild.

## Next steps

If you are planning a migration or redesign, ask us for a free website audit before you commit. We will look at your current site, identify the pages and links that need protecting and tell you plainly what we would do, with no obligation. You can [contact us through the enquiry form](/contact/), email hello@webygrowth.com, or message us on WhatsApp on +44 7460 610320, which is usually the fastest way to reach us.
