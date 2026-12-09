---
title: "Shopify Speed Optimisation: Making Your Store Fast"
metaTitle: "Shopify Speed Optimisation Guide"
description: "How to speed up a Shopify store: what you can control, the usual culprits, how to measure properly, and when a theme rebuild beats tweaking."
keyword: "shopify speed optimisation"
pubDate: 2027-01-08
category: "Ecommerce"
tags: ["Shopify","Performance","Core Web Vitals"]
relatedService: "shopify-store-design"
featured: false
faqs:
  - q: "Why is my Shopify store so slow?"
    a: "Most slow Shopify stores are held back by installed apps, a heavy theme, oversized images and third-party tracking scripts rather than by Shopify's servers. Each one adds code the visitor's phone must download, parse and run before the page feels ready. Start by removing apps you no longer use, then compress oversized images and trim homepage sections, and re-test afterwards."
  - q: "What is a good Shopify speed score?"
    a: "Shopify's own speed score is a useful guide, but the targets that matter for search are Google's Core Web Vitals: LCP under 2.5 seconds, INP under 200ms and CLS under 0.1, measured on real visitors. Treat the Shopify score as a trend indicator and judge success by those field figures."
  - q: "Do Shopify apps slow down my store?"
    a: "Many do, because apps often inject JavaScript and styles into your theme that load on every page whether or not the feature is used there. Some also leave code behind after you uninstall them. Audit your apps regularly, remove what you do not need, and check the theme code for leftovers."
  - q: "Should I rebuild my Shopify theme or keep optimising?"
    a: "Rebuild when your theme is heavily customised, stacked with sections and workarounds, and every improvement keeps being undone by the next app install or design change. Keep optimising when the theme is sound and the problems are mainly images and apps. A short audit usually shows which situation you are in."
---

Shopify speed optimisation is mostly about controlling what you add to the platform: apps, theme code, images, fonts and tracking scripts. Shopify hosts the store, so the servers are not usually your problem. A fast UK store aims for Google's Core Web Vitals thresholds of LCP under 2.5 seconds, INP under 200ms and CLS under 0.1 on real visitors' phones.

This guide covers what you can and cannot change, what typically slows stores down, how to measure properly, and a prioritised fix list. WebyGrowth builds and tunes Shopify stores for UK businesses, and the order below is the one we follow.

## What can you actually control on a Shopify store?

You control your theme, your apps, your images, your fonts and the scripts you add. You cannot control Shopify's hosting, its checkout infrastructure or its content delivery network, which are managed by the platform.

That split is helpful. Shopify's hosted setup means you avoid the server tuning that WordPress and WooCommerce sites need. The trade-off is that you cannot change certain things at all, such as much of the checkout and some platform-injected scripts.

So the practical question is not "how do I speed up Shopify?" but "what have we added on top of Shopify, and is each piece earning its place?" Nearly every slow store we see is slow because of accumulated additions.

## What usually makes a Shopify store slow?

The usual culprits are app bloat and leftover app code, heavy themes with sliders, unoptimised images, too many fonts, third-party tracking scripts and an overloaded homepage. Each adds requests, JavaScript or layout work for the visitor's device.

### App bloat and leftover code

Apps are the biggest single source of weight on most stores. Many inject scripts and stylesheets into every page, even where the feature is not used. Uninstalling an app often does not remove the code it added to your theme files, so ghost scripts keep loading, sometimes requesting resources from servers that no longer respond.

### Heavy themes, sliders and animation

Themes loaded with features you do not use carry that code anyway. Auto-playing sliders, video backgrounds, scroll animations and mega menus all add JavaScript and delay the first meaningful content. A hero slider with five full-width images is rarely the best use of your largest, slowest-loading element.

### Images and fonts

Oversized images are the easiest win. Uploading a camera-sized photo and letting the theme scale it down wastes bandwidth. Fonts matter too: every extra family and weight is another file to download, and badly loaded fonts can cause text to jump or flash.

### Tracking scripts and widgets

Analytics, advertising pixels, chat widgets, review carousels and pop-ups each load third-party code you do not control. Individually they seem small. Together they are often what pushes interaction delay past 200ms.

### Too much on the homepage

A homepage with a dozen sections, several carousels and embedded feeds forces the browser to fetch and render a lot before the visitor can act. Fewer, better sections usually convert better and load faster.

## How do you measure Shopify speed properly?

Measure with field data, meaning real visitor experience, and use lab tests for diagnosis. Field data tells you whether you pass Core Web Vitals; lab tools such as Lighthouse tell you why you might not. Judging on a single lab score is the most common mistake.

- **Field data** comes from real users over time, for example through Google Search Console's Core Web Vitals report or the Chrome UX Report data shown in PageSpeed Insights. This is what Google uses for ranking signals.
- **Lab data** is a simulated test on one device and connection. It is repeatable, which makes it ideal for before-and-after checks, but it will not match what all your customers experience.
- **Shopify's speed score** is built from Lighthouse tests on your store's key pages. It is a handy trend line, though it is a lab-style score, it can move because of a single script, and it is not the same as passing Core Web Vitals in the field.

Test your product, collection and homepage separately, because they behave differently, and test on mobile first. Our wider guide to [website speed and Core Web Vitals](/blog/website-speed-core-web-vitals/) explains the three metrics in more detail.

## Shopify speed problems: cause, impact and fix

| Cause | Impact | Fix |
|---|---|---|
| Too many installed apps | Extra JavaScript on every page, slower interaction (INP) | Remove unused apps, replace several with one, load app features only where needed |
| Leftover code from removed apps | Ghost scripts and failed requests | Search theme files for old app snippets and delete them carefully |
| Heavy theme with sliders and animation | Delays largest content (LCP), adds JavaScript | Choose a lean theme, replace sliders with one strong hero image |
| Oversized or uncompressed images | Slow LCP, wasted data on mobile | Resize before upload, compress, use correct dimensions, lazy-load below the fold |
| Too many fonts and weights | Extra downloads, text shifting (CLS) | Limit to one or two families, few weights, load fonts efficiently |
| Third-party tracking and chat widgets | Main thread blocked, slow interaction | Keep only what you use, delay non-essential scripts, review quarterly |
| Overloaded homepage | Long load and render time | Cut sections, remove carousels and feeds, focus on the primary action |
| No reserved space for images or banners | Layout jumps (CLS) | Set image dimensions and reserve space for announcement bars |

## What is the best order to fix a slow Shopify store?

Start with the changes that remove the most weight for the least risk: apps, images, homepage sections, then fonts and scripts. Only move to theme code changes once the easy wins are done.

1. **Audit and remove apps.** List every installed app, note what it does and whether you use it, and uninstall the rest. Then check the theme code for leftovers.
2. **Fix images.** Resize, compress and set the hero image properly. Make sure the main image on each page is not lazy-loaded.
3. **Cut homepage sections.** Remove carousels, feeds and anything that does not support the primary action.
4. **Trim fonts.** Fewer families and weights.
5. **Review tracking scripts.** Keep the ones tied to decisions you actually make.
6. **Fix layout shifts.** Reserve space for banners and images so nothing jumps.
7. **Re-measure.** Compare lab results straight away, then watch field data over the following weeks, since it updates gradually.

Our Shopify builds include speed optimisation, mobile-first design and analytics setup as standard, so the store is built lean rather than patched later. For SEO context alongside speed, see our [Shopify SEO checklist](/blog/shopify-seo-checklist/).

## Does your Shopify theme choice matter for speed?

Yes, theme choice sets your baseline. A lean theme with only the features you need starts fast and stays fast, whereas a feature-packed theme starts heavy and gets heavier with every customisation.

When choosing, look past the demo. Check how much of the demo relies on sliders, video and animation you would never use. Ask whether the features you want are built in or need extra apps. Shopify's own free themes are generally lean starting points, and a theme tailored to your catalogue and branding is often better than a generic premium theme with hundreds of options.

We go deeper on design decisions in our [Shopify store design guide](/blog/shopify-store-design-guide/).

## When does a theme rebuild beat endless tweaking?

A rebuild beats tweaking when the theme is heavily customised, full of workarounds and leftover code, and each fix is undone by the next change. If you have been optimising for months with little movement, the foundation is the problem.

Signs a rebuild makes sense:

- Edits to one section break another.
- The theme has been patched by several developers or agencies over the years.
- Page speed gains disappear every time an app or section is added.
- The design no longer matches how customers actually shop on mobile.

A new theme build is not free of cost, and it is not always needed. If your problems are mainly images and apps, tweak. If the problems are structural, a clean build on a lean theme is usually cheaper than another year of patching. A typical WebyGrowth Shopify build takes 3 to 5 weeks, and we give a fixed quote after a free consultation. You can see what that includes on our [Shopify store design](/shopify-store-design/) page.

## Next steps

If your store feels slow and you are not sure whether to tune it or rebuild it, we can tell you which. Request a [free website audit](/free-website-audit/) and we will look at your apps, theme, images and Core Web Vitals, with no obligation.

You can also get in touch through the [contact page](/contact/), by email at hello@webygrowth.com, or on WhatsApp at +44 7460 610320 for the fastest reply.
