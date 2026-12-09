---
title: "How to Redesign a Website Without Losing Your Rankings"
metaTitle: "Redesign a Website Without Losing Rankings"
description: "How to redesign a website without losing SEO: capture a baseline, keep or redirect every URL, QA on staging, launch in order and monitor for 90 days."
keyword: "website redesign without losing seo"
pubDate: 2027-01-22
category: "SEO"
tags: ["Redesign", "SEO", "Migration"]
relatedService: "website-redesign"
featured: false
faqs:
  - q: "Will a website redesign hurt my SEO?"
    a: "Not necessarily. A redesign hurts SEO when URLs change without redirects, content is cut or the new site is blocked from indexing. If you keep or redirect every URL, preserve what earns traffic and launch carefully, a short, small dip is normal and rankings usually recover."
  - q: "How long do rankings take to recover after a redesign?"
    a: "A well-handled redesign often settles within a few weeks, though full stabilisation can take up to a few months. Google needs time to recrawl and reprocess your pages. A drop that is deep, sudden or still growing after several weeks points to a real problem, such as missing redirects."
  - q: "Do I need 301 redirects when I redesign a website?"
    a: "Yes, whenever a URL changes. A 301 redirect sends visitors and Google from the old address to the new equivalent, and passes most of the page's value across. Without redirects, old addresses return errors and the pages that earned your rankings effectively disappear from search."
  - q: "Should I redesign my website all at once or in stages?"
    a: "Either can work. A staged approach changes less at a time, which makes problems easier to trace, while a full relaunch is faster and cleaner when the platform changes. Whichever you choose, the same rules apply: keep URLs stable, redirect changes and test before launch."
---

You can redesign a website without losing rankings by keeping URLs the same where possible, redirecting every URL that must change, preserving the content and metadata that earn traffic, and checking the new site before and after launch. Most redesign traffic losses come from avoidable mistakes, not from the design itself.

At WebyGrowth we build SEO structure in from day one, and this is the process we recommend for any UK business planning a [website redesign](/website-redesign/).

## Why do redesigns lose traffic?

Redesigns lose traffic when they break the link between what Google has already indexed and what now exists. The six usual causes are all preventable.

- **URLs changed without redirects.** Old addresses return 404 errors, so the pages that earned rankings vanish.
- **Content cut or rewritten.** Pages that ranked for specific phrases lose the words that matched them.
- **Metadata lost.** Titles, descriptions and headings reset to defaults on the new templates.
- **New site blocked.** A staging noindex tag or robots.txt block survives the launch.
- **Slower pages.** Heavy new designs can push Core Web Vitals past Google's thresholds of LCP 2.5 seconds, INP 200 milliseconds and CLS 0.1.
- **Internal links dropped.** Menus and in-content links that passed authority between pages disappear.

## What should you capture before you start?

Capture a baseline of the old site first, because you cannot spot a problem without knowing what normal looked like. Do this before any design work begins.

1. **A full URL list.** Crawl the site with a free crawler such as the free version of Screaming Frog, and export every URL with its title, description, H1 and status code.
2. **Search performance.** Export queries, pages, clicks and impressions from Google Search Console for the past year.
3. **Analytics data.** Record visits, enquiries and top landing pages.
4. **Backlinks.** Note which pages attract links from other sites, using Search Console's links report.
5. **Speed scores.** Record PageSpeed Insights results for key pages.
6. **Screenshots and copies.** Keep the old pages and text safe.

Store everything in a folder with the date. It becomes your reference for every decision that follows, and your evidence if something goes wrong.

## Which URLs should you keep, and how do you map the rest?

Keep URLs identical wherever the page still exists, and map each removed or renamed URL to its closest equivalent. Stable URLs are the single most effective protection you have.

Where change is unavoidable, build a redirect map: a spreadsheet with the old URL in one column and the new URL in another. Each old address should go to the most relevant new page, not blanket-redirect everything to the homepage, which Google may treat as a soft error.

Use permanent 301 redirects and avoid chains, where A goes to B and then to C. Redirect straight from A to C. Our guide to the [SEO website migration audit](/blog/seo-website-migration-audit/) covers redirect mapping in more detail, and the [ecommerce website migration checklist](/blog/ecommerce-website-migration-checklist/) adds the product and category points for online shops.

## What content should you preserve?

Preserve any page that earns clicks, enquiries or links, and be cautious about rewriting it. Use your Search Console export to find them.

Sort pages by clicks and impressions. For the top performers, keep the main headline, the key phrases and the core information. You can improve the design around them, tighten wording and update facts, but do not strip them down to short, vague copy because it looks cleaner.

Thin or outdated pages can be merged or removed, as long as the old URL redirects to the best remaining page. Also carry across:

- Title tags and meta descriptions, unless you are deliberately improving them.
- Heading structure, with one clear H1 per page.
- Image alt text and structured data.
- Internal links within body content, not just menus.

## What should you check on the staging site?

Test the new site thoroughly on a private staging copy before any launch. Staging should be hidden from search engines, but everything else should work exactly as it will live.

Check:

- Every redirect in your map, tested against the staging or test environment.
- Page titles, descriptions, headings and canonical tags against your baseline.
- Mobile layout, forms, click-to-call links and tracking.
- Speed on key pages, aiming for LCP of 2.5 seconds or less.
- Broken links and missing images in a full crawl.
- That the noindex setting and robots block are present on staging and have a clear plan for removal.

Our [SEO services](/seo-services/) include this kind of pre-launch review as part of a rebuild.

## What is the right launch day order?

Launch in a fixed order so nothing is missed. Allow a quiet day, not a Friday afternoon, so you can fix issues straight away.

1. Take a final backup of the old site.
2. Push the new site live and switch it on.
3. Remove the staging noindex tag and any robots.txt block.
4. Switch on the redirect map and test a sample of old URLs.
5. Check HTTPS, canonical tags and the single preferred version of the domain.
6. Submit the updated sitemap in Search Console.
7. Confirm Analytics and form tracking work by submitting a test enquiry.
8. Run a full crawl and fix any 404s or redirect chains.

## What does a pre-launch checklist look like?

Use this table as your final sign-off. Every row should be a clear pass before the site goes live.

| Check | What to verify | Pass condition |
|-------|---------------|----------------|
| URL inventory | Old URLs exported and mapped | Every old URL has a destination or a deliberate removal |
| Redirects | Test old URLs against the map | Single 301 hop to the correct page |
| Metadata | Titles, descriptions, H1s | Match or improve the baseline |
| Indexing | Staging noindex and robots plan | Block removed at launch, not before |
| Speed | PageSpeed Insights, mobile | LCP 2.5s, INP 200ms, CLS 0.1 or better |
| Internal links | Crawl of staging site | No broken links, key pages linked |
| Mobile and forms | Real-device test | Forms deliver, click-to-call works |
| Tracking | Analytics and conversions | Test enquiry registers |
| Sitemap | New XML sitemap | Lists only live, indexable URLs |

## What does the 90-day monitoring plan look like?

Monitor closely for the first 90 days, checking Search Console and Analytics every few days at first, then weekly. Compare everything with your baseline.

**Week 1.** Check the Pages report for new errors, crawl the live site, and test redirects again. Fix 404s immediately.

**Weeks 2 to 4.** Track clicks and impressions for your top pages. Compare enquiries with the same period before launch, remembering seasonal differences.

**Weeks 5 to 12.** Review rankings for priority queries, update redirects that were missed and refine slow pages.

### What is a normal dip, and what is a real problem?

A small, temporary dip while Google recrawls is normal. A large, sudden or sustained drop is not.

| Signal | Probably normal | Probably a problem |
|--------|-----------------|--------------------|
| Rankings | Minor movement for a few weeks | Key pages vanish from results |
| Traffic | Modest dip that stabilises | Sharp fall that keeps worsening |
| Search Console | A few 404s, quickly fixed | Many errors, "noindex" or "blocked by robots.txt" |
| Indexing | Pages re-indexed over days | Large numbers of pages excluded |
| Enquiries | Fluctuations within usual range | Falls with no recovery |

If you see the right-hand column, check redirects, robots.txt and noindex first. Those three explain most serious post-launch losses.

## Next steps

If you are planning a redesign, we can review your current site, list the URLs and content that need protecting and tell you what a safe migration involves. The audit is free and carries no obligation, and our [free website audit](/free-website-audit/) page explains what we look at.

Get in touch through our [contact page](/contact/), email hello@webygrowth.com, or message us on WhatsApp on +44 7460 610320.
