---
title: "Website Audit Checklist: 30 Checks You Can Run Today"
metaTitle: "Website Audit Checklist for Small Business"
description: "A 30-point website audit checklist for UK small businesses. Each check has a free test and a clear pass condition across SEO, speed, content and conversion."
keyword: "website audit checklist"
pubDate: 2026-12-09
category: "Growth"
tags: ["Audit", "SEO", "Conversion"]
relatedService: "free-website-audit"
featured: false
faqs:
  - q: "How often should I audit my website?"
    a: "Run the full 30-point checklist once or twice a year, and repeat the speed, indexing and enquiry checks after any significant change. A redesign, a new plugin or a move to new hosting can quietly break things. Checking Search Console monthly takes ten minutes and catches most problems early."
  - q: "Can I audit my own website without technical skills?"
    a: "Yes, most of this checklist needs only a browser and free Google tools. You can test indexing, speed, mobile layout, calls to action and forms without writing any code. Fixing some problems, such as redirect chains or slow server response, usually needs a developer, but finding them does not."
  - q: "How long does a website audit take?"
    a: "A thorough self-audit using this checklist takes roughly two to three hours for a small business site of around 10 to 30 pages. Most of that time goes on the crawl and the page-by-page content checks. The speed, indexing and measurement sections are quick, often under 20 minutes each."
  - q: "Which free tools do I need for a website audit?"
    a: "You need Google Search Console, PageSpeed Insights, Google Analytics, and a free crawler such as the free version of Screaming Frog. A real phone for testing mobile layout and forms is just as useful. None of these cost anything, and together they cover every check below."
---

A website audit checklist is a repeatable list of tests that shows whether your site can be found, loads quickly, answers visitors' questions and turns them into enquiries. The 30 checks below are grouped into five sections, and each has a free test and a clear pass condition. You can run the lot in an afternoon with no paid tools.

We built this at WebyGrowth from the problems we see most often on UK small business sites. If you would rather have someone else run it, our [free website audit](/free-website-audit/) covers the same ground with a written summary.

## What do you need before you start?

You need a list of your ten most important pages, access to Google Search Console and Analytics, and a real phone. Write down the page that earns you the most enquiries, the page you most want to rank, and your contact page.

Keep a simple spreadsheet with three columns: check number, pass or fail, and notes. Tackle fails in the order described in the final section rather than all at once.

## Can people find your website on Google?

Findability means Google can crawl your pages, add them to its index and understand what each one is about. Eight checks cover it.

| # | Check | How to test (free) | Pass condition |
|---|-------|--------------------|----------------|
| 1 | Homepage indexed | Search `site:yourdomain.co.uk` in Google | Homepage appears in results |
| 2 | Key pages indexed | Paste your top five URLs into the Search Console URL Inspection tool | Each says "URL is on Google" |
| 3 | Sitemap present | Open `/sitemap.xml`, then submit it in Search Console | Loads, lists live pages only, status shows Success |
| 4 | Robots file safe | Open `/robots.txt` | No `Disallow: /` and no blocks on key pages or CSS/JS |
| 5 | No stray noindex | View page source and search for "noindex" | Absent on every page you want found |
| 6 | Title tags | Check the browser tab or view source | Unique per page, names the service and place, roughly under 60 characters |
| 7 | Meta descriptions | View source on key pages | Unique, readable, roughly 70 to 155 characters, ends with a reason to click |
| 8 | Heading structure | Use a free headings extension or view source | One H1 stating the page topic, H2s in logical order |

Check 5 deserves special attention after any redesign. A noindex tag left over from a staging site is one of the most damaging and most easily missed faults.

## Is your website fast and technically sound?

Speed and technical health decide whether visitors stay and whether Google trusts the site. Run each URL through PageSpeed Insights and read the "field data" section first, as it reflects real visitors.

| # | Check | How to test (free) | Pass condition |
|---|-------|--------------------|----------------|
| 9 | Largest Contentful Paint (LCP) | PageSpeed Insights, mobile tab | 2.5 seconds or under |
| 10 | Interaction to Next Paint (INP) | PageSpeed Insights field data | 200 milliseconds or under |
| 11 | Cumulative Layout Shift (CLS) | PageSpeed Insights | 0.1 or under |
| 12 | Mobile rendering | Open the site on a real phone | No sideways scrolling, text readable without zooming, buttons easy to tap |
| 13 | HTTPS | Look for the padlock; type `http://` version | Redirects to HTTPS, no mixed-content warnings |
| 14 | Broken links | Crawl with the free Screaming Frog version (up to 500 URLs) | No internal links returning 404 |
| 15 | Redirects | Type old URLs into the browser | One redirect hop, no chains or loops |
| 16 | Single site version | Try with and without `www` | Only one version loads, the other redirects to it |

Our guide to [Core Web Vitals and website speed](/blog/website-speed-core-web-vitals/) explains how to fix the usual culprits, such as oversized images and heavy plugins.

## Does your content answer what people are searching for?

Content checks ask whether each page deserves to rank and deserves the visit. Read the page as a stranger who typed a question into Google.

| # | Check | How to test (free) | Pass condition |
|---|-------|--------------------|----------------|
| 17 | Page answers its question | Read the first screen without scrolling | A visitor knows what you offer, where and what to do next |
| 18 | No thin pages | List pages in your crawl and sort by word count | Every indexed page has a clear purpose, or is expanded, merged or removed |
| 19 | No competing duplicates | Search Console Performance report, filter by a key query | One page, not several, ranks for each main query |
| 20 | Up-to-date facts | Read prices, hours, services and areas covered | Everything matches how you operate today |

Thin and duplicate pages are common on sites that grew by adding a page for every town or service variation. If three pages target the same search, merge them into one stronger page and redirect the others.

## Does your website turn visitors into enquiries?

Conversion checks look at the path from landing to enquiry. Many of the problems are the ones we describe in [website mistakes that lose leads](/blog/website-mistakes-losing-leads/).

| # | Check | How to test (free) | Pass condition |
|---|-------|--------------------|----------------|
| 21 | Clear call to action | Load each key page on a phone | A single obvious next step visible without scrolling |
| 22 | Click-to-call | Tap your phone number on a mobile | It opens the dialler (a `tel:` link) |
| 23 | Form length | Count the fields in your enquiry form | Only what you need to reply, typically name, contact detail and a message |
| 24 | Working forms | Submit a test enquiry | It arrives within minutes and the visitor sees a confirmation |
| 25 | Trust signals | Look at your main service pages | Real reviews, accreditations, insurance or guarantees you genuinely hold, shown near the call to action |
| 26 | Pricing clarity | Ask whether a visitor could judge affordability | Prices, starting points or an explanation of how quotes work |

Only display trust signals you can prove. A smaller set of genuine reviews and accreditations does more than a long list nobody can verify.

## Can you measure what your website is doing?

You cannot improve what you cannot see. These four checks make sure the data exists before you start changing things.

| # | Check | How to test (free) | Pass condition |
|---|-------|--------------------|----------------|
| 27 | Analytics installed | Open Google Analytics Realtime while visiting the site | Your own visit appears |
| 28 | Enquiries tracked | Submit a test form and tap the phone number | Both register as events or conversions |
| 29 | Search Console verified | Log in to Search Console | Property is verified and receiving data |
| 30 | Errors reviewed | Check the Pages report in Search Console | No unexplained spikes in excluded or error pages |

## What should you fix first?

Fix anything that blocks indexing or enquiries first, then speed, then content. A noindex tag, a broken form or a missing click-to-call link costs you leads today, while a mildly slow page costs you a little at a time.

A sensible order is: checks 5, 4, 24 and 22, then 9 to 11, then 17 to 19, then the rest. Re-test each fix and note the date.

If many fails sit in the findability and content sections, the work probably belongs under [SEO services](/seo-services/). If the layout, speed and conversion sections are weak, a rebuild may be cheaper than patching, and our [services](/services/) page shows how we approach both.

## Next steps

If you would rather not run 30 checks yourself, ask for a free website audit. We will review your site, tell you what is holding it back and give you a prioritised list, with no obligation.

Send the details through our [contact page](/contact/), email hello@webygrowth.com, or message us on WhatsApp on +44 7460 610320, which is the fastest way to reach us.
