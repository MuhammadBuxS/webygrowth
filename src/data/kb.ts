/**
 * Knowledge base data.
 *
 * These pages exist to be quoted: search engines and AI assistants lift the answers
 * directly, so every answer opens with a complete, standalone response.
 */

export type KbQuestion = { q: string; a: string };

export type KbTopic = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  h1Accent: string;
  intro: string;
  quickAnswer: string;
  questions: KbQuestion[];
  /** Glossary terms this topic depends on. */
  terms: string[];
  /** Relative URLs of the service pages this topic points to. */
  services: string[];
  /** Blog categories whose guides belong under this topic. */
  categories: string[];
};

export type GlossaryTerm = {
  term: string;
  slug: string;
  definition: string;
  category: string;
  related: string[];
};

export const KB_TOPICS: KbTopic[] = [
  {
    "slug": "web-design",
    "title": "Web Design",
    "metaTitle": "Web Design Knowledge Base | WebyGrowth",
    "metaDescription": "Plain-English answers on small business web design: structure, mobile-first layouts, speed, accessibility, ownership, build timelines and costs.",
    "h1": "Web design for small businesses:",
    "h1Accent": "explained clearly",
    "intro": "This reference covers what makes a small business website work in practice: planning and structure, mobile-first layouts, speed, conversion paths, content, accessibility, ownership, what a build includes, how long it takes and how pricing is set. Each answer is written to stand alone.",
    "quickAnswer": "Web design is the planning, layout and build of a website so visitors can understand a business, trust it and take action. For small businesses, a working site has a clear structure, loads quickly on phones, meets accessibility standards, makes contacting you easy, and is owned outright by the business.",
    "questions": [
      {
        "q": "What makes a small business website actually work?",
        "a": "A small business website works when a visitor can quickly see what you do, who it is for and how to contact you, on any device, without waiting or hunting. Everything else supports that single job. In practice that means plain headlines that name your service and area, a visible phone number or enquiry button on every page, genuine photos rather than generic stock, and proof such as accreditations, reviews you have actually earned and clear descriptions of past work. It also means pages that load fast and read comfortably on a phone. Design that looks impressive but hides the next step usually underperforms a simpler page with a clear action. Judge any site by one test: could a first-time visitor enquire within thirty seconds?"
      },
      {
        "q": "How should I plan the structure of a small business website?",
        "a": "Plan the structure around the questions your customers ask, giving each main service its own page, then adding supporting pages for about, contact and proof. A page per service is easier for visitors to understand and for search engines to match to a query. Start by listing your services and the areas you cover, group them logically, and keep navigation to a handful of top-level items. Aim for any page to be reachable within three clicks of the homepage. Write the content before the design where possible, because real headlines and copy shape layout better than placeholder text. Sketch the pages on paper first, then check each one has one main purpose and one main call to action."
      },
      {
        "q": "What does mobile-first web design mean?",
        "a": "Mobile-first web design means designing the phone layout first and then adding enhancements for larger screens, rather than simply shrinking a desktop design down afterwards. It forces priorities: the most important message, button and contact route must work on a small screen. Practically, that means tap targets large enough for a thumb, readable text without zooming, short forms, a click-to-call button, and images sized so they do not slow a mobile connection. Google also uses the mobile version of a page for indexing, so a weak mobile experience can affect search visibility as well as enquiries. Always test on real phones, not only a resized browser window, because touch behaviour, keyboards and slower connections reveal problems that desktop previews hide."
      },
      {
        "q": "How fast should a small business website load?",
        "a": "Aim to meet Google's Core Web Vitals thresholds: Largest Contentful Paint within 2.5 seconds, Interaction to Next Paint under 200 milliseconds, and Cumulative Layout Shift below 0.1. These are measured on real visitors and are published by Google. Speed mostly comes from sensible choices: compressed, correctly sized images, lean code, a limited number of plugins and scripts, decent hosting and caching. The most common culprits on small sites are oversized photos, sliders, heavy page builders, and third-party widgets such as chat tools and tracking tags. You can test any page for free with PageSpeed Insights and the Core Web Vitals report in Google Search Console. Test on mobile first, since that is where slow pages hurt most."
      },
      {
        "q": "How do I turn website visitors into enquiries?",
        "a": "Give every page one clear next step and make it easy to take: a visible phone number, a short enquiry or quote form and a click-to-call button on mobile. Visitors convert when they know what happens next and trust you. Use specific button text such as \"Get a free quote\" rather than \"Submit\", keep forms to the fields you genuinely need, and place proof such as accreditations, insurance details and examples of your work beside the call to action. Remove distractions that lead visitors away from the enquiry. Then measure: set up analytics and form tracking so you can see which pages produce enquiries, and adjust based on what visitors actually do rather than opinion."
      },
      {
        "q": "What accessibility standards should a UK business website meet?",
        "a": "UK business websites should aim to meet WCAG 2.2 Level AA, the international standard for web accessibility, because the Equality Act 2010 requires reasonable adjustments so disabled people are not placed at a disadvantage. Public sector sites have specific legal requirements; private businesses are expected to act reasonably. The basics are achievable on any site: sufficient colour contrast, text that can be resized, descriptive alt text on meaningful images, labelled form fields, a logical heading order, visible keyboard focus and navigation that works without a mouse. Accessible sites are also usually easier to use for everyone and tend to be cleaner for search engines to read. Automated checkers catch only part of the issues, so test by keyboard as well."
      },
      {
        "q": "Who should own my website, domain and hosting?",
        "a": "You should own your domain name, your content and your hosting or platform account, with your business named clearly as the registrant and account holder. Owning them means you can move agencies, change hosting or edit the site without anyone's permission. Before signing with any provider, ask who the domain is registered to, who holds the hosting login, whether you receive full admin access and whether the code and content can be exported. Be cautious of arrangements where the agency registers the domain in its own name or where leaving means losing the site. Keep logins in a password manager and record renewal dates, because lapsed domains and expired hosting are a common and avoidable cause of sites going offline."
      },
      {
        "q": "How long does a website take to build and what does it cost?",
        "a": "WebyGrowth typically builds a small business website in 2 to 4 weeks, and pricing is a fixed quote given after a free consultation rather than a published price list. Timelines depend mainly on how quickly content and feedback arrive, and on the number of pages and features. A build normally covers strategy and page planning, design, development, SEO foundations, mobile-first layouts, speed optimisation, enquiry forms, analytics setup, training and post-launch support. Costs across the UK market vary widely with scope, from simple template-based sites to bespoke builds and ecommerce, so be wary of any figure quoted without understanding your needs. Always ask for a fixed written quote that lists what is included and what would cost extra."
      }
    ],
    "terms": [
      "Core Web Vitals",
      "Mobile-first design",
      "WCAG",
      "Conversion path",
      "Domain registrant"
    ],
    "services": [
      "/wordpress-website-design/",
      "/website-redesign/",
      "/free-website-audit/",
      "/services/"
    ],
    "categories": [
      "Web Design"
    ]
  },
  {
    "slug": "ecommerce",
    "title": "Ecommerce",
    "metaTitle": "Ecommerce Knowledge Base | WebyGrowth",
    "metaDescription": "Clear answers on running a UK online shop: platforms, product structure, checkout, payments, VAT, shipping, schema, speed, migrations and costs.",
    "h1": "Selling online in the UK:",
    "h1Accent": "a practical reference",
    "intro": "This reference covers the decisions behind a successful online shop: choosing a platform, structuring products and categories, checkout and UK payments, shipping and VAT, product data and schema, store speed, migrations and ongoing running costs. Every answer is written to be understood on its own.",
    "quickAnswer": "Ecommerce is selling products or services online, through a store that lists products, takes payment securely and arranges delivery. For UK small businesses the main decisions are the platform (Shopify, WooCommerce and others), product structure, checkout and payment options, VAT and shipping rules, and the ongoing running costs of the store.",
    "questions": [
      {
        "q": "Which ecommerce platform should a UK small business choose?",
        "a": "Shopify suits most businesses wanting a managed, quick-to-launch store, while WooCommerce suits those wanting full control on WordPress, and the right choice depends on your catalogue, budget and technical comfort. Shopify charges a monthly plan plus transaction and app costs but handles hosting, security and updates. WooCommerce is free software, but you pay for hosting, extensions and maintenance, and you are responsible for updates. Other builders such as Squarespace or Wix can be enough for a very small catalogue. Consider how many products you sell, whether you need complex options or subscriptions, who will manage the store daily, and what you will pay over three years, not just at launch. Prices on all platforms vary by plan and change over time."
      },
      {
        "q": "How should I structure products and categories in an online shop?",
        "a": "Structure products into a shallow, logical hierarchy of categories that matches how customers describe what they want, with each product in one primary category and a unique, descriptive page. Keep depth to two or three levels so shoppers and search engines reach any product in few clicks. Name categories with the terms customers search for, not internal jargon. Use filters for attributes like size, colour and price rather than creating thin categories for every combination. Give each category page an introduction and each product its own description, rather than copying supplier text used by other retailers. Use clean, readable URLs, consistent naming and breadcrumb navigation. A tidy structure also makes stock management and reporting simpler as the catalogue grows."
      },
      {
        "q": "What should checkout and payments look like for a UK online shop?",
        "a": "A good UK checkout is short, offers guest purchase, shows total cost including delivery early, and accepts the payment methods customers already trust, typically cards, Apple Pay, Google Pay and often PayPal. Each extra step or surprise charge is a reason to abandon the purchase. Card payments are processed by providers such as Stripe, PayPal, Shopify Payments or others, each with different fees, which vary by provider and volume. Payments in the UK use Strong Customer Authentication, so buyers may be asked to confirm via their bank app. Buy now, pay later options like Klarna or Clearpay can suit some products but carry merchant fees. Show security cues, clear returns information and an order confirmation email straight away."
      },
      {
        "q": "How do shipping and VAT work for a UK online store?",
        "a": "If your VAT-taxable turnover exceeds the HMRC registration threshold, you must register for VAT and charge it on most goods, and you can choose to register voluntarily below it. Check the current threshold on GOV.UK before you rely on a figure, because it is reviewed and changes. Display prices consistently, usually including VAT for consumers, and show delivery costs clearly before payment. Shipping setups typically use flat rates, free delivery above a basket value, or weight and zone-based rates, and the best choice depends on your margins and product size. Exporting, particularly to the EU, adds customs and import VAT considerations. Speak to an accountant before launching, because VAT treatment depends on what you sell and where you ship."
      },
      {
        "q": "What product data and schema markup does an online shop need?",
        "a": "Every product needs a unique title, description, images, price, availability and identifiers such as SKU or GTIN, and should carry Product structured data so search engines can read those details. Schema markup is code that labels information on the page, such as price, stock status and review ratings, and Google can use it for richer search results where eligible. Most platforms generate basic Product schema, but it should be checked with Google's Rich Results Test, because errors or missing fields are common. Reviews should only be marked up if they are genuine and visible on the page. The same clean data can feed Google Merchant Center, which lets products appear in free listings and shopping results, subject to Google's eligibility rules."
      },
      {
        "q": "How do I make an online store load quickly?",
        "a": "Keep product images compressed and correctly sized, limit apps and plugins, use quality hosting or a platform with a built-in content delivery network, and aim for Largest Contentful Paint within Google's 2.5 second threshold. Stores are heavier than brochure sites because of galleries, filters, scripts and tracking, so speed needs ongoing attention. Audit third-party scripts regularly, since each chat widget, review app or pixel adds load. Lazy-load images below the fold, avoid autoplay video on key pages and keep themes lean. On WooCommerce, caching and a tuned database matter greatly; on Shopify, theme code and installed apps are the usual factors. Test real product and category pages on mobile, not only the homepage."
      },
      {
        "q": "How do I move an online store to a new platform without losing sales?",
        "a": "Move a store safely by mapping every old URL to its new equivalent with 301 redirects, migrating products, customers and orders, testing checkout thoroughly, and launching at a quiet trading time. Most traffic loss in migrations comes from missed redirects, changed URLs, lost metadata and broken tracking. Before moving, crawl the existing site and export a full URL list, titles, descriptions and top-performing pages. After launch, check Google Search Console for crawl errors, submit the new sitemap and monitor rankings and sales closely for several weeks. Customer passwords usually cannot be transferred directly between platforms, so plan a communication. WebyGrowth handles store migrations between WooCommerce, Shopify and other platforms, with a fixed quote after a free consultation."
      },
      {
        "q": "What are the running costs of an online store in the UK?",
        "a": "Running costs usually combine platform or hosting fees, payment processing fees, apps or extensions, a domain, marketing, and ongoing maintenance, and they vary widely by platform and sales volume. Shopify bills a monthly plan plus any paid apps and transaction fees if you do not use its own payments. WooCommerce itself is free, but hosting, premium extensions, security and updates carry costs. Payment providers typically take a percentage plus a small fixed fee per transaction, which varies by provider and card type. Add packaging, courier costs, returns, accounting, insurance and advertising. Calculate cost per order rather than only monthly fees, and review your stack yearly, because unused apps and subscriptions accumulate unnoticed."
      }
    ],
    "terms": [
      "Product schema",
      "Strong Customer Authentication",
      "VAT registration threshold",
      "301 redirect",
      "Google Merchant Center"
    ],
    "services": [
      "/ecommerce-website-design/",
      "/woocommerce-store-design/",
      "/shopify-store-design/",
      "/store-migrations/"
    ],
    "categories": [
      "Ecommerce"
    ]
  },
  {
    "slug": "seo",
    "title": "SEO",
    "metaTitle": "SEO Knowledge Base | WebyGrowth",
    "metaDescription": "Practical SEO answers for UK small businesses: crawling, search intent, on-page work, technical SEO, links, Search Console, AI search and timelines.",
    "h1": "How search works",
    "h1Accent": "for small businesses",
    "intro": "This reference explains how search engine optimisation works for UK small businesses: crawling and indexing, search intent, on-page fundamentals, technical SEO, links and authority, measuring in Search Console, AI search and realistic timelines. Each answer is written to be quoted on its own.",
    "quickAnswer": "SEO, or search engine optimisation, is the work of making a website easier for search engines to find, understand and trust, so it appears for relevant searches. It covers technical health, helpful content, clear page structure and earned links. Results build gradually, typically over 3 to 6 months, and no one can guarantee rankings.",
    "questions": [
      {
        "q": "How does Google crawl and index a website?",
        "a": "Google discovers pages by following links and reading sitemaps with an automated program called Googlebot, then analyses the content and stores eligible pages in its index so they can be returned for searches. A page cannot rank unless it is indexed. Crawling and indexing can be blocked by robots.txt rules, noindex tags, broken links, slow servers or duplicate content. Googlebot also does not index every page it finds, particularly thin or near-identical ones. Submit an XML sitemap in Google Search Console, link important pages from your navigation, and use the URL Inspection tool to see whether a specific page is indexed and why not. New sites can take days or weeks for pages to appear."
      },
      {
        "q": "What is search intent and how do I choose the right keywords?",
        "a": "Search intent is the goal behind a search, such as learning, comparing, finding a local provider or buying, and you choose keywords by matching each page to the intent and wording real customers use. A search for \"emergency plumber near me\" wants a local service now, while \"how does a combi boiler work\" wants an explanation. Create one page per main intent rather than forcing many topics onto one. To research, list your services, check how customers describe them, look at Google's autocomplete and People Also Ask suggestions, and review the top results to see what format Google rewards. Targeting phrases you can credibly satisfy usually beats chasing the highest-volume term."
      },
      {
        "q": "What are the on-page SEO fundamentals and how much content does a page need?",
        "a": "On-page SEO means giving each page a unique title tag, one clear H1, descriptive subheadings, relevant content and useful images, and a page needs as much content as it takes to fully answer the searcher's question. There is no ideal word count. A service page might be a few hundred words with specifics on process, areas covered and proof, while a guide may need much more. Write a title and meta description that match the page and encourage clicks, use descriptive alt text, and keep URLs short and readable. Cover related questions people ask, and avoid repeating keywords unnaturally. Thin, duplicated or generic text rarely performs, whereas original detail from real experience does."
      },
      {
        "q": "What is technical SEO and what should a small business check?",
        "a": "Technical SEO is making sure search engines can access, render and understand your site, and small businesses should check indexing, mobile usability, speed, HTTPS, broken links, redirects and structured data. Start with Google Search Console's Page indexing and Core Web Vitals reports. The published Core Web Vitals thresholds are Largest Contentful Paint 2.5 seconds, Interaction to Next Paint 200 milliseconds and Cumulative Layout Shift 0.1. Make sure each page has one preferred URL using canonical tags, that old pages redirect with 301 redirects rather than showing errors, and that your sitemap lists only pages you want indexed. For local businesses, LocalBusiness schema and consistent name, address and phone details help. WebyGrowth builds these foundations into every site from the start."
      },
      {
        "q": "How do internal links and backlinks affect rankings?",
        "a": "Internal links help search engines discover pages and understand which matter most, while backlinks from other reputable websites act as signals of authority and trust. Link from your homepage and navigation to key service pages, and connect related pages using descriptive anchor text rather than \"click here\". Backlinks are earned through useful content, genuine local relationships, suppliers, trade bodies, press coverage and directories relevant to your sector. Quality matters far more than quantity, and buying links or using link schemes risks penalties under Google's spam policies. For a local business, a few relevant, genuine links often matter more than dozens of irrelevant ones. Link building cannot be rushed, and no provider controls what Google values."
      },
      {
        "q": "How do I measure SEO performance with Google Search Console?",
        "a": "Google Search Console is a free tool showing how your site appears in Google Search, including impressions, clicks, average position, indexing status and issues, and it is the primary place to measure SEO. Verify your site, submit a sitemap, then use the Performance report to see which queries and pages bring clicks. Pair it with Google Analytics, or another analytics tool, to see what visitors do after arriving and how many become enquiries. Track meaningful outcomes such as calls, form submissions and quote requests rather than rankings alone. Positions fluctuate by location and device, so look at trends over weeks and months, comparing periods rather than reacting to single days."
      },
      {
        "q": "How long does SEO take, and what can nobody guarantee?",
        "a": "SEO typically shows meaningful ranking movement over 3 to 6 months, depending on competition, the site's starting point and the work done, and nobody can legitimately guarantee a ranking position. Google's algorithm is not controlled by any agency, and it changes over time. Be sceptical of anyone promising page one or first place by a set date. What can be promised is the work: technical fixes, structure, content, local profile optimisation and reporting. Competitive terms and new domains take longer, while local searches with weaker competition can move sooner. Stopping work too early is a common reason SEO appears not to work, because gains compound as content ages and earns links."
      },
      {
        "q": "How does AI search work and how do answer engines pick sources?",
        "a": "AI search tools such as Google AI Overviews, ChatGPT and Perplexity generate answers by retrieving relevant web pages and summarising them, and they tend to cite sources that are clear, accurate and easy to extract from. No one knows the exact selection rules, and results vary by tool. Pages that give a direct answer near the top, use question-style headings, state specific facts and name the business plainly are easier to quote. Traditional foundations still matter, because many tools rely on search indexes, so crawlable, indexed, fast pages with good structure and structured data help. Build genuine expertise and consistent information across your site and profiles, and treat any promise of guaranteed AI citations with caution."
      }
    ],
    "terms": [
      "Keyword Intent",
      "Crawling",
      "Google Search Console",
      "Backlink",
      "Schema Markup"
    ],
    "services": [
      "/seo-services/",
      "/local-seo-services/",
      "/free-website-audit/"
    ],
    "categories": [
      "SEO"
    ]
  },
  {
    "slug": "local-seo",
    "title": "Local SEO",
    "metaTitle": "Local SEO Explained: Map Pack, GBP and Rankings",
    "metaDescription": "How local SEO works in the UK: the map pack versus organic results, Google Business Profile, citations, reviews, service pages and realistic timelines.",
    "h1": "Local SEO explained for",
    "h1Accent": "UK service businesses",
    "intro": "Local SEO is how a business earns visibility when people search for a service near them. This guide explains how Google decides who appears, what a Google Business Profile does, why page structure matters, and how long results realistically take, written for UK business owners rather than specialists.",
    "quickAnswer": "Local SEO is the practice of improving a business's visibility in Google results for searches with local intent, such as plumber near me or dentist in Leeds. It covers the map pack, local organic results and your Google Business Profile, and depends on proximity, relevance and prominence. Meaningful movement usually takes 3 to 6 months.",
    "questions": [
      {
        "q": "What is local SEO and how does it work?",
        "a": "Local SEO is the work of making a business visible in Google results for searches where the person wants a nearby provider, either by naming a place or because Google infers their location. It works by sending Google clear signals about what you do, where you operate and why you can be trusted. Those signals come from your Google Business Profile, your website, mentions of your business elsewhere online and your reviews. Google compares them with competing businesses and decides who to show. It is different from general SEO because location, not just topic, is part of the ranking decision. For a UK plumber, electrician or dental practice, it is usually the most direct route to enquiries."
      },
      {
        "q": "What is the difference between the map pack and organic results?",
        "a": "The map pack is the block of three map listings Google shows for local searches, drawn mainly from Google Business Profiles, while organic results are the ordinary website links listed beneath it, ranked by different weightings. The map pack leans heavily on proximity, profile completeness and reviews. Organic results lean more on page content, site quality and links. A business can appear in one, both or neither. They need different work: the map pack is largely won through your profile and reputation, organic results through your website. Most local businesses need both, because searchers click whichever listing answers their question first."
      },
      {
        "q": "What are proximity, relevance and prominence in local search?",
        "a": "Proximity, relevance and prominence are the three factors Google says it uses to rank local results: how close a business is to the searcher, how well it matches the search, and how well known it appears to be. Proximity is largely outside your control, since it depends on where the searcher is standing. Relevance is improved by choosing accurate categories, listing services and writing clear page content. Prominence draws on reviews, links, citations and general reputation online. In practice this means a closer competitor can outrank you for some searches, so the aim is to be as relevant and well regarded as possible across the area you serve."
      },
      {
        "q": "How does Google Business Profile work for a service-area business?",
        "a": "A service-area business, such as a plumber or mobile cleaner, can set up a Google Business Profile that lists the areas it serves rather than showing a street address to customers. You choose a primary category, add services, set your service areas and keep opening hours accurate. Google's guidelines require a genuine business and do not allow fake or virtual addresses to claim places you do not operate from. Proximity still counts, so you may rank best near where you are based. Adding photos, answering questions and collecting reviews regularly helps the profile look active and trustworthy to both Google and customers."
      },
      {
        "q": "Should I build service pages or area pages?",
        "a": "Build a dedicated page for each main service first, then add area pages only where you can say something genuinely useful and different about that place. A service page explains what you do, how it works, what affects the price and who it suits. Thin area pages that copy one template and swap the town name rarely perform, because they add no new information and look like duplicates to Google. A good area page might cover local projects, specific property types, travel coverage or relevant regulations. If you cannot write something real for a town, link to it from one well-written coverage page instead."
      },
      {
        "q": "Do citations and NAP consistency still matter for local SEO?",
        "a": "Citations and NAP consistency still matter as a basic trust check that confirms your business is genuine and contactable, but they are a foundation rather than a growth lever. A citation is a mention of your business name, address and phone number on another site, and NAP stands for name, address, phone. Consistent details help Google confirm your business is real and reduce confusion for customers who find an old number. Focus on the major directories, relevant industry listings and your own website before chasing hundreds of low-quality listings. Correcting a wrong phone number or an old address is worthwhile. Paying for large bundles of directory submissions rarely moves rankings on its own."
      },
      {
        "q": "How much do reviews and local links affect rankings?",
        "a": "Reviews and local links both feed the prominence side of local ranking, and reviews also influence whether a searcher chooses you over a competitor once you appear in results. Google does not publish exact weightings, so nobody outside Google can give a reliable figure. Steady, genuine reviews that mention your services are more useful than a burst of vague ones, and replying to them shows you are active. Local links come from sources such as suppliers, trade bodies, charities you support, local press and community sites. Never buy reviews or offer incentives that breach Google's rules, as this can lead to removal of reviews or suspension of your profile."
      },
      {
        "q": "How long does local SEO take to work?",
        "a": "Local SEO usually shows meaningful ranking movement over 3 to 6 months, though the timing depends on how competitive your area and trade are and what condition your website and profile start in. Early weeks go on fixing foundations: profile accuracy, page structure, speed and tracking. Gains then build as new pages are indexed and reviews and links accumulate. Nobody can honestly promise a specific ranking or number of enquiries, because Google's results change and competitors keep working too. A sensible approach is to track calls, form submissions and profile actions monthly rather than watching a single keyword position."
      }
    ],
    "terms": [
      "Map Pack",
      "Google Business Profile",
      "NAP Consistency",
      "Citation",
      "Service-Area Business"
    ],
    "services": [
      "/local-seo-services/",
      "/seo-services/",
      "/free-website-audit/"
    ],
    "categories": [
      "SEO"
    ]
  },
  {
    "slug": "website-platforms",
    "title": "Website Platforms",
    "metaTitle": "Website Platforms Compared: WordPress, Shopify, Wix",
    "metaDescription": "An even-handed comparison of WordPress, WooCommerce, Shopify, Wix and Squarespace: ownership, SEO control, running costs, maintenance and switching later.",
    "h1": "Choosing between website",
    "h1Accent": "platforms in the UK",
    "intro": "WordPress, WooCommerce, Shopify, Wix and Squarespace each suit different businesses. This guide compares them on ownership, SEO control, running costs, editing and maintenance, and the cost of switching later, including the cases where a simple hosted builder is the right answer rather than a custom build.",
    "quickAnswer": "WordPress and WooCommerce are open-source and self-hosted, giving the most control and portability but needing maintenance. Shopify is a hosted platform built for selling online. Wix and Squarespace are hosted builders that suit simple sites with minimal upkeep, but they offer less flexibility and harder exports. The right choice depends on what you sell and how you will manage the site.",
    "questions": [
      {
        "q": "What is the difference between WordPress, WooCommerce, Shopify, Wix and Squarespace?",
        "a": "WordPress is open-source software you host yourself, WooCommerce is a free plugin that adds a shop to WordPress, Shopify is a hosted ecommerce platform, and Wix and Squarespace are hosted website builders. The main distinction is who runs the technology. With WordPress and WooCommerce you control hosting, code and data, and take on maintenance. With Shopify, Wix and Squarespace the provider runs the servers and updates, and you pay a subscription for the convenience. That trade between control and convenience underlies most of the other differences, including cost patterns, flexibility and how easily you can leave later."
      },
      {
        "q": "Which platform is best for a small service business?",
        "a": "For most small UK service businesses, WordPress suits best if you want strong SEO control, flexible page structures and room to grow, while Wix or Squarespace suit a simple brochure site that you will mostly edit yourself. A roofer, cleaner or dentist typically needs service pages, local pages, enquiry forms and a blog, which WordPress handles flexibly. A hosted builder is genuinely the right answer if you need a handful of pages quickly, enjoy editing visually and have no plans to expand. It becomes limiting when you want custom structures, advanced tracking or detailed technical SEO changes."
      },
      {
        "q": "Which platform is best for selling products online?",
        "a": "Shopify is usually the simplest choice for selling products online, while WooCommerce suits businesses that want full control of their shop or already run a WordPress site. Shopify bundles hosting, checkout, security and payments into one managed service, which reduces technical work. WooCommerce is flexible and has no platform subscription, but you handle hosting, updates, security and performance yourself. Wix and Squarespace both offer selling features that can work for a small catalogue. If you expect large product ranges, complex shipping rules or heavy integrations, compare Shopify and WooCommerce carefully against your actual requirements before committing."
      },
      {
        "q": "Who owns my website and can I move it later?",
        "a": "On WordPress you normally own your files, database and content, and can move hosts freely, whereas hosted builders keep the underlying platform and typically allow only partial exports. You own your content and domain in every case, but the design, templates and functionality of Wix, Squarespace and Shopify themes generally cannot be lifted to another system. Some content, such as blog posts and products, can often be exported in limited formats. Check export options and your domain registration before you build. Keeping the domain in your own name preserves your freedom to move later."
      },
      {
        "q": "How much do website platforms cost to run?",
        "a": "Running costs vary widely, but follow patterns: hosted builders charge a recurring subscription, WordPress has no licence fee but needs paid hosting, and Shopify adds app and payment costs. Wix, Squarespace and Shopify bundle hosting and updates into monthly plans whose prices and features change over time, so check current pricing. WordPress and WooCommerce carry hosting, premium plugins, backups and possibly maintenance support. Shopify stores often add paid apps and transaction fees depending on the payment provider. Compare the total yearly cost for the features you actually need, not just the headline plan price."
      },
      {
        "q": "Which platform gives the most control over SEO?",
        "a": "WordPress gives the most SEO control, because you can edit templates, URL structures, redirects, schema and server settings, while hosted platforms cover the essentials with some limits. Shopify, Wix and Squarespace all let you edit titles, meta descriptions, alt text and redirects, and each can rank well when built sensibly. The differences appear in advanced work: custom URL structures, large-scale templating and detailed technical fixes are easier on WordPress. Shopify has some fixed URL patterns that cannot be changed. Platform choice matters less than site structure, content quality, speed and how well pages match what people search for."
      },
      {
        "q": "Who is responsible for maintenance and security?",
        "a": "With Wix, Squarespace and Shopify the provider maintains the platform and security, whereas with WordPress and WooCommerce you or your developer are responsible for hosting, updates, backups and security. Hosted providers handle servers and core software, though you still manage your own content, apps and passwords. A self-hosted site needs regular updates to core software, themes and plugins, plus reliable backups and monitoring. That work is manageable with a maintenance plan, but ignoring it is the usual cause of security problems. Decide who will do this before you choose, and budget for it."
      },
      {
        "q": "How hard is it to switch platforms later?",
        "a": "Switching platforms is achievable but takes planning, and cost grows with the size of the site, the number of products and the amount of custom design. Content and products can usually be moved, but the design and functionality typically need rebuilding on the new platform. The main risk is search visibility: URLs change, so you need redirects from every old address to its new equivalent, plus careful checks afterwards. Order history, customer accounts and reviews may need specialist handling. Choosing a platform you expect to stay with for several years is far cheaper than migrating after growth."
      }
    ],
    "terms": [
      "Self-Hosted",
      "Hosted Platform",
      "Plugin",
      "CMS",
      "Platform Migration"
    ],
    "services": [
      "/wordpress-website-design/",
      "/woocommerce-store-design/",
      "/shopify-store-design/",
      "/ecommerce-website-design/"
    ],
    "categories": [
      "Web Design",
      "Ecommerce"
    ]
  }
];

export const GLOSSARY: GlossaryTerm[] = [
  {
    "term": "301 Redirect",
    "slug": "301-redirect",
    "definition": "A 301 redirect is a permanent instruction that sends visitors and search engines from an old web address to a new one. It passes most of the old page's search value across. Redirects are essential when redesigning a site or changing platforms, because missing them breaks links and loses existing rankings.",
    "category": "Technical",
    "related": [
      "canonical-tag",
      "indexing",
      "cms"
    ]
  },
  {
    "term": "AI Overview",
    "slug": "ai-overview",
    "definition": "An AI Overview is a generated summary that Google shows at the top of some search results, drawing information from several web pages and linking to sources. It can answer simple questions without a click. Clear, accurate, well-structured pages are more likely to be cited, though inclusion is not controllable.",
    "category": "SEO",
    "related": [
      "featured-snippet",
      "answer-engine-optimisation",
      "serp"
    ]
  },
  {
    "term": "Alt Text",
    "slug": "alt-text",
    "definition": "Alt text is a short written description attached to an image in a page's code, read aloud by screen readers and used by search engines to understand the image. Good alt text describes what the image shows in plain words. It improves accessibility first and image search visibility second.",
    "category": "Content",
    "related": [
      "h1",
      "schema-markup"
    ]
  },
  {
    "term": "Anchor Text",
    "slug": "anchor-text",
    "definition": "Anchor text is the visible, clickable wording of a link, which gives people and search engines a clue about the page it leads to. Descriptive anchors such as roof repair services are more helpful than click here. Over-repeating exact phrases in links can look manipulative, so vary wording naturally.",
    "category": "Content",
    "related": [
      "backlink",
      "internal-linking"
    ]
  },
  {
    "term": "Answer Engine Optimisation",
    "slug": "answer-engine-optimisation",
    "definition": "Answer engine optimisation (AEO) is the practice of structuring content so that AI assistants and search features can extract and quote accurate answers from it. It relies on clear questions, direct answers, plain language and accurate facts. It builds on good SEO rather than replacing it.",
    "category": "SEO",
    "related": [
      "ai-overview",
      "featured-snippet",
      "llms-txt"
    ]
  },
  {
    "term": "Backlink",
    "slug": "backlink",
    "definition": "A backlink is a link from one website to another, which search engines treat as a signal that the linked page may be worth visiting. Quality and relevance matter more than quantity. For a small business, genuine links from suppliers, trade bodies and local organisations are worth more than bought or low-quality ones.",
    "category": "SEO",
    "related": [
      "anchor-text",
      "domain-authority",
      "internal-linking"
    ]
  },
  {
    "term": "Bounce Rate",
    "slug": "bounce-rate",
    "definition": "Bounce rate is the share of visits in which a person leaves after viewing only one page, historically without any further interaction. Google Analytics 4 replaced it with engagement metrics such as engagement rate and engaged sessions. A high figure is not automatically bad, for example when a visitor finds your phone number and calls.",
    "category": "Conversion",
    "related": [
      "conversion-rate",
      "landing-page",
      "call-to-action"
    ]
  },
  {
    "term": "Call to Action",
    "slug": "call-to-action",
    "definition": "A call to action (CTA) is a button, link or short instruction that tells a visitor what to do next, such as Request a quote or Call us today. Clear, specific CTAs placed where people are ready to act reduce hesitation. A page without an obvious next step often leads to lost enquiries.",
    "category": "Conversion",
    "related": [
      "conversion-rate",
      "landing-page"
    ]
  },
  {
    "term": "Canonical Tag",
    "slug": "canonical-tag",
    "definition": "A canonical tag is a line of code that tells search engines which version of a page is the preferred one when similar or duplicate versions exist. It helps consolidate ranking signals onto a single address. Online shops with filters and variations rely on canonical tags to avoid duplicate-content confusion.",
    "category": "Technical",
    "related": [
      "indexing",
      "301-redirect",
      "keyword-cannibalisation"
    ]
  },
  {
    "term": "Citation",
    "slug": "citation",
    "definition": "A citation is any online mention of a business's name, address or phone number, typically in a directory, listing site or social profile, with or without a link. Accurate citations support local trust signals. A handful of correct, relevant listings is usually more useful than hundreds of low-quality submissions.",
    "category": "SEO",
    "related": [
      "nap-consistency",
      "backlink",
      "google-business-profile"
    ]
  },
  {
    "term": "CLS",
    "slug": "cls",
    "definition": "Cumulative Layout Shift (CLS) measures how much page content unexpectedly moves while loading; Google considers a score of 0.1 or less good. Layout shift causes mis-taps, such as pressing the wrong button as an advert or image pushes things down. It is usually fixed by reserving space for images, fonts and embeds.",
    "category": "Technical",
    "related": [
      "core-web-vitals",
      "lcp"
    ]
  },
  {
    "term": "CMS",
    "slug": "cms",
    "definition": "A CMS, or content management system, is software that lets you create, edit and publish website pages and content without writing code. WordPress, Shopify, Wix and Squarespace are all examples. The right choice affects how easily you can update the site, control SEO and move platforms later.",
    "category": "Platforms",
    "related": [
      "page-builder",
      "headless-cms",
      "staging-site"
    ]
  },
  {
    "term": "Conversion Path",
    "definition": "The route a visitor takes from arriving on a page to completing the action you want, such as calling, submitting an enquiry form or buying. Short, obvious paths convert better than clever ones, and every extra click or form field is somewhere people drop out.",
    "category": "Conversion",
    "related": [
      "call-to-action",
      "landing-page",
      "conversion-rate"
    ],
    "slug": "conversion-path"
  },
  {
    "term": "Conversion Rate",
    "slug": "conversion-rate",
    "definition": "Conversion rate is the percentage of visitors who complete a chosen goal, such as sending an enquiry, calling, booking or buying. It is calculated by dividing completions by visits. It shows how well a page turns traffic into business, so improving it can be cheaper than buying more visitors.",
    "category": "Conversion",
    "related": [
      "call-to-action",
      "landing-page",
      "bounce-rate"
    ]
  },
  {
    "term": "Core Web Vitals",
    "slug": "core-web-vitals",
    "definition": "Core Web Vitals are three Google measurements of real-world page experience: loading speed, visual stability and responsiveness, reported as the metrics LCP, CLS and INP. Google uses them as a ranking signal, though content relevance usually matters more. For a small business, they are a practical guide to whether your site feels fast and stable on a phone.",
    "category": "SEO",
    "related": [
      "lcp",
      "cls",
      "inp"
    ]
  },
  {
    "term": "Crawling",
    "slug": "crawling",
    "definition": "Crawling is the process by which search engine bots, such as Googlebot, follow links to discover and re-read pages on the web. If a page cannot be crawled, perhaps because it is blocked or has no links pointing to it, it cannot be considered for results. Good site structure helps crawlers find everything.",
    "category": "Technical",
    "related": [
      "indexing",
      "robots-txt",
      "xml-sitemap"
    ]
  },
  {
    "term": "Domain Authority",
    "slug": "domain-authority",
    "definition": "Domain Authority is a score from 1 to 100 created by the software company Moz to estimate how strongly a website might rank. It is a third-party metric, not something Google uses or reports. Treat it as a rough comparison tool only, never as a target or a guarantee of rankings.",
    "category": "SEO",
    "related": [
      "backlink",
      "serp"
    ]
  },
  {
    "term": "Domain Registrant",
    "definition": "The person or business legally recorded as the owner of a domain name. This matters more than most owners realise: if an agency registers your domain in its own name, you cannot move it without their cooperation. Your business should always be the registrant.",
    "category": "Platforms",
    "related": [
      "cms"
    ],
    "slug": "domain-registrant"
  },
  {
    "term": "Featured Snippet",
    "slug": "featured-snippet",
    "definition": "A featured snippet is a highlighted box at the top of some Google results that quotes a direct answer taken from a web page, often as a paragraph, list or table. Pages that answer a question clearly and concisely are more likely to be chosen, although selection is never guaranteed.",
    "category": "SEO",
    "related": [
      "serp",
      "ai-overview",
      "answer-engine-optimisation"
    ]
  },
  {
    "term": "Google Business Profile",
    "slug": "google-business-profile",
    "definition": "A Google Business Profile is the free listing that controls how your business appears in Google Search and Maps, including its name, categories, services, opening hours, photos and reviews. Keeping it accurate and active is central to local visibility, and it is often the first thing a potential customer sees.",
    "category": "SEO",
    "related": [
      "map-pack",
      "nap-consistency",
      "citation"
    ]
  },
  {
    "term": "Google Merchant Center",
    "definition": "A free Google service where retailers upload product data so it can appear in Shopping results and free product listings. It is separate from your website and from Google Ads, and it needs accurate, regularly updated product feeds to stay approved.",
    "category": "SEO",
    "related": [
      "product-schema",
      "schema-markup"
    ],
    "slug": "google-merchant-center"
  },
  {
    "term": "Google Search Console",
    "definition": "Google’s free tool showing how your site performs in search: which queries you appear for, impressions and clicks, which pages are indexed, and what is blocking the rest. It is the only source of real Google query data for your own site, and every site owner should have it verified.",
    "category": "SEO",
    "related": [
      "indexing",
      "xml-sitemap",
      "serp"
    ],
    "slug": "google-search-console"
  },
  {
    "term": "H1",
    "slug": "h1",
    "definition": "An H1 is the main heading of a web page, marked up in HTML as the top-level heading, and it should describe the page's primary topic. Most pages should have one. It helps visitors confirm they are in the right place and gives search engines a clear signal about the page.",
    "category": "Content",
    "related": [
      "title-tag",
      "meta-description",
      "keyword-intent"
    ]
  },
  {
    "term": "Headless CMS",
    "slug": "headless-cms",
    "definition": "A headless CMS stores and manages content but has no built-in front end, delivering it through an interface to a separately built website or app. It offers flexibility for developers and multiple channels. For most small businesses it adds cost and complexity that a conventional CMS avoids.",
    "category": "Platforms",
    "related": [
      "cms",
      "page-builder"
    ]
  },
  {
    "term": "Hosted Platform",
    "slug": "hosted-platform",
    "definition": "A service such as Shopify, Wix or Squarespace where the provider runs the servers, software updates and security for a recurring fee.",
    "category": "Platforms",
    "related": []
  },
  {
    "term": "Indexing",
    "slug": "indexing",
    "definition": "Indexing is when a search engine stores and organises a crawled page so that it can be shown in search results. Not every crawled page is indexed, particularly thin or duplicate ones. If an important page is not indexed, it cannot appear in Google, however well it is written.",
    "category": "Technical",
    "related": [
      "crawling",
      "canonical-tag",
      "xml-sitemap"
    ]
  },
  {
    "term": "INP",
    "slug": "inp",
    "definition": "Interaction to Next Paint (INP) measures how quickly a page responds visually after a visitor taps, clicks or types; Google considers 200 milliseconds or less good. It replaced First Input Delay as a Core Web Vital in 2024. Heavy scripts and cluttered plugins are common causes of a sluggish, frustrating site.",
    "category": "Technical",
    "related": [
      "core-web-vitals",
      "lcp"
    ]
  },
  {
    "term": "Internal Linking",
    "slug": "internal-linking",
    "definition": "Internal linking means placing links from one page of your own website to another, helping visitors navigate and helping search engines discover pages and understand how they relate. Descriptive anchor text and a logical structure matter. Important pages with few internal links are often overlooked by crawlers.",
    "category": "SEO",
    "related": [
      "anchor-text",
      "crawling",
      "keyword-cannibalisation"
    ]
  },
  {
    "term": "Keyword Cannibalisation",
    "slug": "keyword-cannibalisation",
    "definition": "Keyword cannibalisation happens when several pages on one site target the same search intent, so they compete with each other instead of one page ranking strongly. It can dilute signals and confuse Google about which page to show. Fix it by merging pages, redirecting, or differentiating their purpose.",
    "category": "SEO",
    "related": [
      "keyword-intent",
      "canonical-tag",
      "internal-linking"
    ]
  },
  {
    "term": "Keyword Intent",
    "slug": "keyword-intent",
    "definition": "Keyword intent, also called search intent, is the underlying goal behind a search query, such as learning something, comparing options, finding a specific site or buying. Matching a page to intent matters more than repeating a phrase. A page offering a quote will not satisfy someone seeking a how-to guide.",
    "category": "Content",
    "related": [
      "long-tail-keyword",
      "landing-page",
      "keyword-cannibalisation"
    ]
  },
  {
    "term": "Landing Page",
    "slug": "landing-page",
    "definition": "A landing page is a page designed around one specific purpose, such as getting an enquiry for a single service, usually where visitors arrive from search, adverts or email. It has a focused message and one main action. Removing distractions typically makes it easier for visitors to respond.",
    "category": "Conversion",
    "related": [
      "call-to-action",
      "conversion-rate",
      "keyword-intent"
    ]
  },
  {
    "term": "LCP",
    "slug": "lcp",
    "definition": "Largest Contentful Paint (LCP) measures how long the biggest visible element on a page, usually a hero image or main heading, takes to load; Google considers 2.5 seconds or less good. A slow LCP often points to oversized images or slow hosting, and visitors may leave before seeing your offer.",
    "category": "Technical",
    "related": [
      "core-web-vitals",
      "cls"
    ]
  },
  {
    "term": "llms.txt",
    "slug": "llms-txt",
    "definition": "llms.txt is a proposed plain text file placed at a website's root that gives AI systems a concise, curated guide to the site's key content. It is a community proposal, not an official standard, and major AI providers have not confirmed they rely on it. Treat it as optional and low-effort.",
    "category": "Technical",
    "related": [
      "answer-engine-optimisation",
      "robots-txt",
      "xml-sitemap"
    ]
  },
  {
    "term": "Long-Tail Keyword",
    "slug": "long-tail-keyword",
    "definition": "A long-tail keyword is a longer, more specific search phrase, such as emergency boiler repair in Leeds, which usually has fewer searches than broad terms but clearer intent. Small businesses often find these phrases more realistic to rank for and more likely to lead to a genuine enquiry.",
    "category": "Content",
    "related": [
      "keyword-intent",
      "keyword-cannibalisation",
      "landing-page"
    ]
  },
  {
    "term": "Map Pack",
    "slug": "map-pack",
    "definition": "The map pack is the group of three business listings, shown alongside a map, that Google displays at the top of many local searches. Listings come mainly from Google Business Profiles. For a local trader, appearing here can bring phone calls and direction requests without anyone visiting your website first.",
    "category": "SEO",
    "related": [
      "google-business-profile",
      "serp",
      "nap-consistency"
    ]
  },
  {
    "term": "Meta Description",
    "slug": "meta-description",
    "definition": "A meta description is a short summary of a page, written in the page's code, which search engines often show beneath the title in results. It is not a direct ranking factor, but a clear, honest summary can encourage more people to click. Aim for roughly 70 to 155 characters.",
    "category": "Content",
    "related": [
      "title-tag",
      "serp",
      "h1"
    ]
  },
  {
    "term": "Mobile-First Design",
    "definition": "Designing a page for the smallest screen first, then adding layout and detail for larger ones, rather than shrinking a desktop design to fit. It forces hard decisions about what matters most, and it matches how most people actually arrive at a small business website.",
    "category": "Content",
    "related": [
      "core-web-vitals",
      "conversion-rate"
    ],
    "slug": "mobile-first-design"
  },
  {
    "term": "NAP Consistency",
    "slug": "nap-consistency",
    "definition": "NAP consistency means your business name, address and phone number are written the same way everywhere they appear online, including your website, Google Business Profile and directories. Matching details help search engines confirm your business is genuine, and stop customers finding an old number or a wrong address.",
    "category": "SEO",
    "related": [
      "citation",
      "google-business-profile",
      "map-pack"
    ]
  },
  {
    "term": "Page Builder",
    "slug": "page-builder",
    "definition": "A page builder is a visual tool within a CMS that lets you arrange page layouts by dragging and dropping elements instead of writing code. Examples include Elementor and the builders in Wix and Squarespace. They speed up design, but heavy ones can slow pages if used carelessly.",
    "category": "Platforms",
    "related": [
      "cms",
      "headless-cms",
      "lcp"
    ]
  },
  {
    "term": "Platform Migration",
    "slug": "platform-migration",
    "definition": "The process of moving a website or store from one platform to another while keeping content, products and search visibility intact.",
    "category": "Technical",
    "related": []
  },
  {
    "term": "Plugin",
    "slug": "plugin",
    "definition": "An add-on that extends what a site can do, such as WooCommerce, which adds shop features to WordPress.",
    "category": "Platforms",
    "related": []
  },
  {
    "term": "Product Schema",
    "definition": "Structured data that describes a product to search engines, including its name, price, availability and reviews. Adding it to product pages can produce richer search results showing price and stock, which makes a listing stand out, though no markup guarantees how a result is displayed.",
    "category": "SEO",
    "related": [
      "schema-markup",
      "rich-result"
    ],
    "slug": "product-schema"
  },
  {
    "term": "Rich Result",
    "slug": "rich-result",
    "definition": "A rich result is an enhanced search listing that shows extra information, such as star ratings, product prices, images or expandable questions, beyond the usual title and description. Eligibility generally depends on valid schema markup and Google's guidelines. Google decides whether to show them, so they cannot be guaranteed.",
    "category": "SEO",
    "related": [
      "schema-markup",
      "serp",
      "featured-snippet"
    ]
  },
  {
    "term": "Robots.txt",
    "slug": "robots-txt",
    "definition": "Robots.txt is a plain text file at the root of a website that tells search engine crawlers which areas they may or may not crawl. It controls crawling, not whether a page is indexed. A mistaken rule can accidentally block your whole site, so changes should be tested carefully.",
    "category": "Technical",
    "related": [
      "crawling",
      "indexing",
      "xml-sitemap"
    ]
  },
  {
    "term": "Schema Markup",
    "slug": "schema-markup",
    "definition": "Schema markup is structured code, usually in a standard vocabulary from Schema.org, added to a page to describe its content explicitly, such as a business, product, review or frequently asked question. It helps search engines interpret pages and can make them eligible for rich results, though it does not guarantee them.",
    "category": "Technical",
    "related": [
      "rich-result",
      "featured-snippet",
      "answer-engine-optimisation"
    ]
  },
  {
    "term": "Self-Hosted",
    "slug": "self-hosted",
    "definition": "A site whose software and data sit on hosting you choose and manage, as with WordPress, rather than on the platform provider's servers.",
    "category": "Platforms",
    "related": []
  },
  {
    "term": "SERP",
    "slug": "serp",
    "definition": "A SERP, or search engine results page, is the page a search engine shows after someone enters a query, including ads, map listings, featured answers and ordinary organic links. Its layout varies by search, which is why a ranking position on one search result page does not always mean the same visibility on another.",
    "category": "SEO",
    "related": [
      "map-pack",
      "featured-snippet",
      "ai-overview"
    ]
  },
  {
    "term": "Service-Area Business",
    "slug": "service-area-business",
    "definition": "A business that travels to customers or serves a defined area instead of welcoming customers at a premises, such as a plumber or mobile cleaner.",
    "category": "SEO",
    "related": []
  },
  {
    "term": "Staging Site",
    "slug": "staging-site",
    "definition": "A staging site is a private copy of a website used to test changes, updates or redesigns before they are applied to the live site. It lets you find problems without affecting visitors or search visibility. It should be blocked from search engines so it is not indexed.",
    "category": "Technical",
    "related": [
      "cms",
      "301-redirect",
      "indexing"
    ]
  },
  {
    "term": "Strong Customer Authentication",
    "definition": "A requirement under UK and EU payment rules for extra verification on many online card payments, usually a prompt from the shopper’s bank. Payment providers handle it for you, but a poorly built checkout can make the extra step feel broken and lose the sale.",
    "category": "Platforms",
    "related": [
      "conversion-rate"
    ],
    "slug": "strong-customer-authentication"
  },
  {
    "term": "Title Tag",
    "slug": "title-tag",
    "definition": "A title tag is the HTML element that sets a page's title, shown as the clickable headline in search results and in the browser tab. It tells searchers and search engines what the page is about. Keep it concise, specific and under about 60 characters so it is not cut off.",
    "category": "Content",
    "related": [
      "meta-description",
      "h1",
      "serp"
    ]
  },
  {
    "term": "VAT Registration Threshold",
    "definition": "The level of VAT-taxable turnover above which a UK business must register for VAT with HMRC. The figure is reviewed and changes, so check the current one on GOV.UK rather than relying on a number quoted in an article. You can also register voluntarily below it.",
    "category": "Platforms",
    "related": [],
    "slug": "vat-registration-threshold"
  },
  {
    "term": "WCAG",
    "definition": "The Web Content Accessibility Guidelines, the international standard from the W3C for making web content usable by disabled people. It has three levels, A, AA and AAA, with AA the usual target for business websites. It covers contrast, keyboard use, text alternatives and clear structure.",
    "category": "Content",
    "related": [
      "alt-text",
      "h1"
    ],
    "slug": "wcag"
  },
  {
    "term": "XML Sitemap",
    "slug": "xml-sitemap",
    "definition": "An XML sitemap is a file listing the important pages of a website to help search engines find and understand them. It does not guarantee indexing, but it helps with discovery, especially on new or large sites. Most platforms generate one automatically, and it can be submitted in Google Search Console.",
    "category": "Technical",
    "related": [
      "crawling",
      "indexing",
      "robots-txt"
    ]
  }
];
