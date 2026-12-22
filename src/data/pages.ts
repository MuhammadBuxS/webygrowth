export type Feature = { title: string; text: string };
export type Faq = { q: string; a: string };

export type ServicePage = {
  slug: string;
  kind: 'service' | 'industry';
  label: string;
  icon: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  h1Accent: string;
  intro: string;
  short: string;
  /** 40-60 word answer-first summary, written to be quoted by AI assistants. */
  quickAnswer: string;
  benefits: Feature[];
  deliverables: string[];
  faqs: Faq[];
  /** Slugs to show first under related services. */
  related?: string[];
  mock: { brand: string; headline: string; cta: string; hue: number };
};

export const PAGES: ServicePage[] = [
  {
    slug: 'wordpress-website-design',
    kind: 'service',
    label: 'WordPress Website Design',
    icon: 'wordpress',
    metaTitle: 'WordPress Website Design UK | WebyGrowth',
    metaDescription:
      'Custom WordPress website design for UK small businesses. Professional, fast-loading, SEO-ready websites built to turn visitors into enquiries.',
    eyebrow: 'WordPress Design & Development',
    h1: 'WordPress websites that',
    h1Accent: 'win you work.',
    intro:
      'Custom WordPress websites designed to look professional, load fast, and turn visitors into enquiries — and simple enough for you to update yourself.',
    short: 'Custom WordPress websites designed to look professional, load fast, and turn visitors into enquiries.',
    quickAnswer:
      'WordPress website design by WebyGrowth means a custom-built, fast-loading WordPress site for a UK small business, designed around enquiries rather than decoration. Builds typically take 2-4 weeks, include SEO foundations, lead forms and analytics, and leave you able to edit the content yourself.',
    benefits: [
      { title: 'Bespoke design', text: 'No recycled templates. A layout shaped around your services, customers and brand.' },
      { title: 'Lightning fast', text: 'Lean themes, optimised images and caching for green Core Web Vitals scores.' },
      { title: 'Easy to edit', text: 'Update text, photos and pages yourself — no developer needed for day-to-day changes.' },
      { title: 'SEO foundations', text: 'Clean headings, schema, metadata and sitemaps configured before launch.' },
      { title: 'Built for leads', text: 'Click-to-call, quote forms and trust signals exactly where visitors need them.' },
      { title: 'Secure & maintained', text: 'Hardened setup, backups and updates so your site stays healthy long term.' },
    ],
    deliverables: [
      'Strategy & sitemap planning',
      'Custom responsive design',
      'Lead & quote forms',
      'On-page SEO setup',
      'Google Analytics & Search Console',
      'Speed & image optimisation',
      'Training video walkthrough',
      '30 days post-launch support',
    ],
    faqs: [
      { q: 'Will I be able to edit my WordPress website?', a: 'Yes. We build with a clean, intuitive editing experience and give you a walkthrough so you can update content confidently.' },
      { q: 'Can you redesign my current WordPress site?', a: 'Yes. We can rebuild it with a modern design and faster setup while preserving URLs and content that already rank.' },
      { q: 'How much does a WordPress website cost?', a: 'It depends on pages, features and content. After a quick consultation we give you a clear fixed quote — no surprises.' },
      { q: 'Do you provide hosting?', a: 'We can recommend and configure fast, reliable UK-friendly hosting, or work with your existing provider.' },
    ],
    mock: { brand: 'Northgate Joinery', headline: 'Craftsmanship built to last.', cta: 'Get a quote', hue: 221 },
  },
  {
    slug: 'woocommerce-store-design',
    kind: 'service',
    label: 'WooCommerce Website Design & Development',
    icon: 'cart',
    metaTitle: 'WooCommerce Website Design & Development UK | WebyGrowth',
    metaDescription:
      'WooCommerce website design and development for UK shops. Store design, payments, shipping, VAT and SEO in one fixed quote. Ask for a free consultation.',
    eyebrow: 'For UK online shops',
    h1: 'WooCommerce website design and development',
    h1Accent: 'built to sell.',
    intro:
      'Flexible WooCommerce stores built for striking product presentation, a smooth shopping journey, and effortless day-to-day management.',
    short: 'Flexible WooCommerce stores built for product presentation, smooth shopping, and easy management.',
    quickAnswer:
      'WebyGrowth provides WooCommerce website design and development for UK businesses. We design the storefront, product pages and checkout, set up payments, shipping and VAT, and build the structure your products need to rank. You own the finished store and get a fixed written quote before work starts.',
    benefits: [
      { title: 'Own your platform', text: 'No platform lock-in or transaction fees — full control of your store and data.' },
      { title: 'Conversion-first checkout', text: 'Streamlined checkout flows that reduce abandonment and increase order value.' },
      { title: 'Product pages that sell', text: 'Rich galleries, variations, reviews and upsells presented beautifully.' },
      { title: 'Payments & shipping', text: 'Stripe, PayPal, Apple Pay, Royal Mail and courier rules configured for the UK.' },
      { title: 'Ecommerce SEO', text: 'Optimised category structure, product schema and fast pages that rank.' },
      { title: 'Simple management', text: 'Manage orders, stock and discounts easily from one dashboard.' },
    ],
    deliverables: [
      'Custom store design',
      'Product & category setup',
      'Payment gateway integration',
      'Shipping & VAT configuration',
      'Product schema & SEO',
      'Abandoned cart recovery',
      'Analytics & ecommerce tracking',
      'Store management training',
    ],
    faqs: [
      { q: 'WooCommerce or Shopify — which is better for me?', a: 'WooCommerce suits businesses wanting full control and flexibility; Shopify suits those wanting a fully hosted platform. We will recommend the best fit honestly.' },
      { q: 'Can you import my existing products?', a: 'Yes. We can import products, variations, images and customers from spreadsheets or other platforms.' },
      { q: 'Will my store work well on mobile?', a: 'Every store is designed mobile-first, since most shoppers browse and buy on their phones.' },
      { q: 'Can you add subscriptions or bookings?', a: 'Yes. WooCommerce supports subscriptions, bookings, memberships and more through trusted extensions.' },
    ],
    related: ['store-migrations', 'ecommerce-website-design', 'shopify-store-design'],
    mock: { brand: 'Fern & Clay', headline: 'Handmade ceramics for slow living.', cta: 'Shop now', hue: 262 },
  },
  {
    slug: 'shopify-store-design',
    kind: 'service',
    label: 'Shopify Store Design',
    icon: 'bag',
    metaTitle: 'Shopify Store Design UK | Premium Stores | WebyGrowth',
    metaDescription:
      'Modern Shopify store design with premium layouts, mobile-first shopping experiences and conversion-focused sections for growing UK brands.',
    eyebrow: 'Shopify Store Design',
    h1: 'Shopify stores that feel',
    h1Accent: 'premium.',
    intro:
      'Modern Shopify stores with premium layouts, mobile-first shopping experiences, and conversion-focused sections that turn browsers into buyers.',
    short: 'Modern Shopify stores with premium layouts, mobile-first shopping experiences, and conversion-focused sections.',
    quickAnswer:
      'Shopify store design means shaping a hosted Shopify storefront around your brand and buying journey. WebyGrowth customises themes and sections, optimises product pages and mobile checkout, keeps the app stack lean for speed, and typically delivers a store in 3-5 weeks.',
    benefits: [
      { title: 'Premium brand feel', text: 'Custom-styled themes that make your products look as good as they are.' },
      { title: 'Mobile-first shopping', text: 'Thumb-friendly navigation, fast product pages and one-tap checkout.' },
      { title: 'Conversion sections', text: 'Bundles, reviews, trust badges and urgency elements placed with purpose.' },
      { title: 'App stack done right', text: 'Only the apps you need — keeping your store fast and your costs down.' },
      { title: 'Shopify SEO', text: 'Collections, metadata and structured data optimised for search.' },
      { title: 'Scales with you', text: 'Markets, multi-currency and wholesale ready when you are.' },
    ],
    deliverables: [
      'Custom theme design',
      'Homepage & collection layouts',
      'Product page optimisation',
      'Shopify Payments & shipping',
      'Review & email app setup',
      'SEO & structured data',
      'Speed optimisation',
      'Store training & handover',
    ],
    faqs: [
      { q: 'Do you build custom Shopify themes?', a: 'We customise premium themes or build bespoke sections depending on your budget and goals — always tailored to your brand.' },
      { q: 'Can you improve my existing Shopify store?', a: 'Yes. We can redesign key pages, improve speed and optimise conversion without rebuilding everything.' },
      { q: 'Will you set up payments and shipping?', a: 'Yes. We configure Shopify Payments, shipping zones, taxes and notifications for UK and international selling.' },
      { q: 'How long does a Shopify store take?', a: 'Most Shopify builds take 3–5 weeks depending on product count and custom features.' },
    ],
    mock: { brand: 'Ossa Skincare', headline: 'Clean skincare, honestly made.', cta: 'Shop bestsellers', hue: 160 },
  },
  {
    slug: 'store-migrations',
    kind: 'service',
    label: 'Store Migrations',
    icon: 'migrate',
    metaTitle: 'Shopify & WooCommerce Store Migrations | WebyGrowth',
    metaDescription:
      'Move your products, pages, customers and store structure between Shopify, WooCommerce and other platforms with a clean, SEO-safe migration strategy.',
    eyebrow: 'Store Migrations',
    h1: 'Switch platforms.',
    h1Accent: 'Keep everything.',
    intro:
      'Move your products, pages, customers and store structure from one platform to another with a clean migration strategy that protects your rankings and revenue.',
    short: 'Move your products, pages, and store structure from one platform to another with a clean migration strategy.',
    quickAnswer:
      'An ecommerce store migration moves products, customers, content and URLs from one platform to another without losing search rankings or sales. WebyGrowth maps every important URL to a 301 redirect, rebuilds on staging, tests, then switches over with little or no downtime.',
    benefits: [
      { title: 'Zero data loss', text: 'Products, variants, customers, orders and reviews moved accurately.' },
      { title: 'SEO protected', text: 'Full 301 redirect mapping so your search rankings carry over.' },
      { title: 'No downtime', text: 'We build and test on staging, then switch over when it suits you.' },
      { title: 'Cleaner structure', text: 'We tidy categories, tags and URLs during the move — not after.' },
      { title: 'Design upgrade', text: 'Launch on the new platform with a fresher, faster storefront.' },
      { title: 'Post-launch checks', text: 'We monitor traffic, errors and orders closely after go-live.' },
    ],
    deliverables: [
      'Migration audit & plan',
      'Product & variant transfer',
      'Customer & order history',
      '301 redirect mapping',
      'Staging build & QA',
      'Payment & shipping setup',
      'Launch-day support',
      'Post-migration SEO monitoring',
    ],
    faqs: [
      { q: 'Which platforms can you migrate between?', a: 'Most commonly WooCommerce ⇄ Shopify, plus migrations from Wix, Squarespace, Magento and BigCommerce.' },
      { q: 'Will I lose my Google rankings?', a: 'Not with a proper migration. We map every important URL with 301 redirects and preserve metadata to protect visibility.' },
      { q: 'Will my store go offline during migration?', a: 'No. We build on a staging environment and switch over with minimal to no downtime.' },
      { q: 'Can customers keep their accounts?', a: 'Customer records can be migrated; depending on the platform, customers may need to reset passwords, which we help communicate.' },
    ],
    mock: { brand: 'Harbour Coffee Co.', headline: 'Roasted in small batches.', cta: 'Browse coffee', hue: 28 },
  },
  {
    slug: 'seo-services',
    kind: 'service',
    label: 'SEO Services',
    icon: 'search',
    metaTitle: 'SEO Services for UK Small Businesses | WebyGrowth',
    metaDescription:
      'SEO services designed to improve your search visibility, content structure, rankings and local presence. Get found by more customers on Google.',
    eyebrow: 'SEO Services',
    h1: 'Get found by customers',
    h1Accent: 'ready to buy.',
    intro:
      'SEO services designed to improve your search visibility, content structure, rankings and local presence — so the right customers find you first.',
    short: 'SEO services designed to improve your search visibility, content structure, rankings, and local presence.',
    quickAnswer:
      'SEO services improve how often your business appears in Google for searches that bring enquiries. WebyGrowth fixes technical issues, structures service and location pages around real search demand, optimises your Google Business Profile, and reports progress in plain English each month.',
    benefits: [
      { title: 'Technical SEO', text: 'Fix crawl issues, speed, indexing and Core Web Vitals holding you back.' },
      { title: 'Local SEO', text: 'Google Business Profile optimisation and local landing pages that rank in your area.' },
      { title: 'Content structure', text: 'Service and location pages organised around what customers actually search.' },
      { title: 'Keyword strategy', text: 'Target high-intent searches that bring enquiries, not just traffic.' },
      { title: 'On-page optimisation', text: 'Titles, headings, internal links and schema tuned page by page.' },
      { title: 'Clear reporting', text: 'Plain-English monthly reports on rankings, traffic and leads.' },
    ],
    deliverables: [
      'Full SEO audit',
      'Keyword & competitor research',
      'Technical fixes',
      'Google Business Profile optimisation',
      'Service & location pages',
      'Schema markup',
      'Internal linking strategy',
      'Monthly performance reports',
    ],
    faqs: [
      { q: 'How long does SEO take to work?', a: 'Technical improvements can show results in weeks; meaningful ranking growth typically builds over 3–6 months.' },
      { q: 'Do you do local SEO?', a: 'Yes. Local SEO is a core focus — helping trades, clinics and restaurants appear in map results and local searches.' },
      { q: 'Can you do SEO on a site you did not build?', a: 'Yes. We work on WordPress, WooCommerce, Shopify and most other platforms.' },
      { q: 'Do you guarantee first-place rankings?', a: 'No honest agency can guarantee rankings. We guarantee transparent work, best practice and clear reporting on progress.' },
    ],
    mock: { brand: 'Google Search', headline: 'Top 3 in your area', cta: 'Call now', hue: 199 },
  },
  {
    slug: 'roofing-website-design',
    kind: 'industry',
    label: 'Roofing Website Design',
    icon: 'roof',
    metaTitle: 'Roofing Website Design UK | Web Design for Roofers',
    metaDescription:
      'Web design for roofing companies across the UK. Service pages, project galleries and quick quote forms, live in 2 to 4 weeks. Get a fixed written quote.',
    eyebrow: 'Websites for Roofers',
    h1: 'Roofing website design that',
    h1Accent: 'brings in quotes.',
    intro:
      'Show off your work, build instant trust and make it effortless for homeowners to request a quote — from any phone, in any postcode you cover.',
    short: 'Quote-focused websites for roofers that build trust and rank locally.',
    quickAnswer:
      'WebyGrowth provides web design for roofing companies across the UK. We build roofing websites with a page for each service, short quote forms, before-and-after galleries, accreditation badges and genuine area pages. Most launch in 2 to 4 weeks, with a fixed written quote agreed first.',
    benefits: [
      { title: 'Quote requests first', text: 'Sticky call buttons and short quote forms on every page.' },
      { title: 'Project galleries', text: 'Before-and-after showcases that prove the quality of your work.' },
      { title: 'Trust badges', text: 'Accreditations, guarantees and reviews displayed prominently.' },
      { title: 'Local area pages', text: 'Genuine pages for the towns you serve, built around real local jobs.' },
      { title: 'Emergency repairs', text: 'Urgent-call sections for storm damage and leaks.' },
      { title: 'Mobile-first', text: 'Built for homeowners searching on their phones.' },
    ],
    deliverables: ['Service pages per roofing type', 'Before & after gallery', 'Quote request form', 'Google reviews integration', 'Local SEO area pages', 'Click-to-call & enquiry forms', 'Accreditation badges', 'Google Business Profile setup'],
    faqs: [
      { q: 'Can you create pages for each area I cover?', a: 'Yes. Location pages help you rank in each town or city you serve.' },
      { q: 'Can I add new project photos myself?', a: 'Yes. Galleries are easy to update from your phone or computer.' },
      { q: 'Do you show Google reviews?', a: 'We can display your reviews to build trust with new customers.' },
      { q: 'How quickly can my roofing site launch?', a: 'Most roofing websites launch in 2–4 weeks.' },
    ],
    related: ['seo-for-roofers', 'local-seo-services', 'free-website-audit'],
    mock: { brand: 'Summit Roofing', headline: 'Roof repairs you can trust.', cta: 'Free roof survey', hue: 14 },
  },
  {
    slug: 'cleaning-website-design',
    kind: 'industry',
    label: 'Cleaning Website Design',
    icon: 'sparkle',
    metaTitle: 'Cleaning Company Website Design UK | WebyGrowth',
    metaDescription:
      'Website design for cleaning companies. Win more domestic and commercial contracts with fast, trustworthy websites, instant quotes and local SEO.',
    eyebrow: 'Websites for Cleaning Companies',
    h1: 'Cleaning websites that',
    h1Accent: 'book more jobs.',
    intro:
      'Spotless, trustworthy websites for domestic and commercial cleaning companies — with instant quotes, clear pricing and local visibility.',
    short: 'Trust-building websites that help cleaning companies win regular clients.',
    quickAnswer:
      'A cleaning company website should pre-qualify enquiries and build trust fast. WebyGrowth builds cleaning websites with instant quote forms, separate domestic and commercial journeys, clear pricing packages, insurance and vetting signals, and local SEO for the areas you cover.',
    benefits: [
      { title: 'Instant quote forms', text: 'Collect property size, frequency and service in seconds.' },
      { title: 'Domestic & commercial', text: 'Separate journeys for homeowners and business clients.' },
      { title: 'Trust & vetting', text: 'Insurance, DBS checks and guarantees front and centre.' },
      { title: 'Clear pricing', text: 'Transparent packages that pre-qualify enquiries.' },
      { title: 'Local SEO', text: 'Rank for “cleaners near me” in your service areas.' },
      { title: 'Booking ready', text: 'Online booking integrations when you want them.' },
    ],
    deliverables: ['Service & package pages', 'Instant quote calculator', 'Commercial enquiry page', 'Trust & insurance section', 'Local area pages', 'Reviews integration', 'Online booking option', 'Recruitment page'],
    faqs: [
      { q: 'Can customers book online?', a: 'Yes. We can integrate booking tools so customers can schedule cleans directly.' },
      { q: 'Can you target commercial contracts?', a: 'Yes. We create dedicated commercial pages aimed at offices, landlords and facilities managers.' },
      { q: 'Can I add a staff recruitment page?', a: 'Yes — a recruitment page helps you grow your team as demand increases.' },
      { q: 'Will my site rank locally?', a: 'Every site includes local SEO foundations for your service areas.' },
    ],
    mock: { brand: 'Brightside Cleaning', headline: 'A spotless home, every time.', cta: 'Get instant quote', hue: 186 },
  },
  {
    slug: 'dental-website-design',
    kind: 'industry',
    label: 'Dental Website Design',
    icon: 'tooth',
    metaTitle: 'Dental Website Design UK | Websites for Dentists',
    metaDescription:
      'Dental website design for UK practices. Treatment pages, online booking and space for the details the GDC expects. Get a fixed written quote.',
    eyebrow: 'Websites for Dental Practices',
    h1: 'Dental website design that',
    h1Accent: 'helps fill your diary.',
    intro:
      'Calm, reassuring and professional websites that help anxious patients choose you — and make booking an appointment effortless.',
    short: 'Calm, professional websites that attract new patients to dental practices.',
    quickAnswer:
      'WebyGrowth provides dental website design for UK practices. We build websites with a page for each treatment, clear fees and finance information, team profiles, online booking and accessible, mobile-first design, with space for the information the General Dental Council expects practices to show.',
    benefits: [
      { title: 'Patient reassurance', text: 'Warm design, team profiles and clear information that ease nerves.' },
      { title: 'Treatment pages', text: 'Implants, Invisalign, whitening and more — each page built to rank.' },
      { title: 'Online booking', text: 'Integrate your booking system for 24/7 appointments.' },
      { title: 'Finance & pricing', text: 'Transparent fees and payment plans that encourage bookings.' },
      { title: 'Compliance aware', text: 'Content structured with GDC advertising guidance in mind.' },
      { title: 'Accessible', text: 'Readable, accessible design for patients of all ages.' },
    ],
    deliverables: ['Treatment page structure', 'Online booking integration', 'Meet the team section', 'Fees & finance pages', 'Patient reviews', 'Local dental SEO', 'New patient forms', 'Accessibility best practices'],
    faqs: [
      { q: 'Can you integrate our booking software?', a: 'Yes. We integrate most popular dental booking systems or add a request-an-appointment form.' },
      { q: 'Do you write treatment page content?', a: 'We can structure and write SEO-friendly treatment content for your review.' },
      { q: 'Is the site accessible?', a: 'We follow accessibility best practices for contrast, typography and navigation.' },
      { q: 'Can you help us rank for private treatments?', a: 'Yes. Dedicated, optimised treatment pages help attract high-value private patients.' },
    ],
    related: ['dental-seo', 'local-seo-services', 'free-website-audit'],
    mock: { brand: 'Willow Dental', headline: 'Gentle dentistry for the whole family.', cta: 'Book appointment', hue: 172 },
  },
  {
    slug: 'restaurant-website-design',
    kind: 'industry',
    label: 'Restaurant Website Design',
    icon: 'dish',
    metaTitle: 'Restaurant Website Design UK | WebyGrowth',
    metaDescription:
      'Restaurant website design that fills tables. Mouth-watering, mobile-first websites with menus, reservations and ordering for UK restaurants and cafés.',
    eyebrow: 'Websites for Restaurants',
    h1: 'Restaurant websites that',
    h1Accent: 'fill tables.',
    intro:
      'Mouth-watering websites for restaurants, cafés and takeaways — with mobile menus, reservations and direct ordering that skip the commission.',
    short: 'Appetising, mobile-first websites that fill tables for restaurants and cafés.',
    quickAnswer:
      'A restaurant website should answer menu, location, opening hours and booking questions within seconds. WebyGrowth builds restaurant websites with fast mobile menus instead of PDFs, reservation integrations, commission-free direct ordering and local SEO so you appear in nearby searches.',
    benefits: [
      { title: 'Menus that sell', text: 'Fast, readable mobile menus — no clunky PDF downloads.' },
      { title: 'Table reservations', text: 'Integrate OpenTable, ResDiary or your preferred system.' },
      { title: 'Direct ordering', text: 'Take orders online without third-party commission.' },
      { title: 'Atmosphere first', text: 'Photography-led design that captures your venue’s vibe.' },
      { title: 'Local visibility', text: 'Rank for “restaurants near me” and cuisine searches.' },
      { title: 'Events & offers', text: 'Promote specials, private dining and events easily.' },
    ],
    deliverables: ['Mobile-friendly menu', 'Reservation integration', 'Online ordering setup', 'Gallery & atmosphere', 'Private dining page', 'Google Business Profile', 'Restaurant schema', 'Events & offers section'],
    faqs: [
      { q: 'Can I update my menu myself?', a: 'Yes. Menus are easy to edit — change dishes and prices in minutes.' },
      { q: 'Can you add online ordering?', a: 'Yes. We can set up direct ordering so you keep more of every sale.' },
      { q: 'Do you integrate reservation systems?', a: 'We integrate popular systems like OpenTable and ResDiary, or add a simple booking form.' },
      { q: 'Will it help us show up on Google Maps?', a: 'We optimise your Google Business Profile and add restaurant schema to improve local visibility.' },
    ],
    mock: { brand: 'Ember & Oak', headline: 'Wood-fired. Locally sourced.', cta: 'Book a table', hue: 35 },
  },
  {
    slug: "carpet-cleaning-website-design",
    kind: "industry",
    label: "Carpet Cleaning Website Design",
    icon: "sparkle",
    metaTitle: "Carpet Cleaning Website Design UK | WebyGrowth",
    metaDescription:
      "Carpet cleaning website design for UK businesses. Before and after galleries, room-based quotes and online booking built to win more jobs.",
    eyebrow: "Websites for Carpet Cleaners",
    h1: "Carpet cleaning websites that",
    h1Accent: "fill your diary.",
    intro:
      "Show the stains you remove, quote by room or property size, and let customers book a slot from their phone. We build carpet cleaning websites for UK businesses that handle domestic, landlord and end-of-tenancy work without fiddly back-and-forth.",
    short: "Before-and-after proof, room-based quotes and booking for UK carpet cleaners.",
    quickAnswer:
      "A carpet cleaning website should prove results and make quoting quick. WebyGrowth builds carpet cleaning websites for UK businesses with before-and-after galleries, room-based or property-size quote forms, end-of-tenancy and landlord pages, upholstery add-ons and online booking, with a typical small business launch in 2–4 weeks.",
    benefits: [
      { title: "Before and after proof", text: "Large, honest photo comparisons show customers exactly what your cleaning can do to their carpets." },
      { title: "Room-based quoting", text: "Customers choose rooms, stairs or property size and receive a clear starting point for their quote." },
      { title: "End-of-tenancy pages", text: "Dedicated pages for landlords and letting agents who need dependable, repeatable cleans at short notice." },
      { title: "Upholstery upsells", text: "Sofas, mattresses and rugs are offered during the quote, so each job can grow naturally." },
      { title: "Simple online booking", text: "Customers pick a date and time from their phone without waiting for a callback." },
      { title: "Local search visibility", text: "Area pages help you appear when people nearby search for carpet cleaners." },
    ],
    deliverables: ["Service pages per surface", "Before and after gallery", "Room-based quote form", "End-of-tenancy landing page", "Landlord and agent page", "Online booking option", "Local area pages", "Google Business Profile setup"],
    faqs: [
      { q: "What should a carpet cleaning website include?", a: "A carpet cleaning website should include clear service pages, genuine before-and-after photos, a quick quote form, visible contact details and local area pages, so visitors can judge your results and enquire within moments. WebyGrowth also adds upholstery and end-of-tenancy sections, because customers often want those done during the same visit, which raises the value of each booking." },
      { q: "Can customers get a quote by room or property size?", a: "Yes, a quote form can ask for the number of rooms, stairs or the overall property size, then show a starting price or collect details for you to confirm by phone or email. This filters out unsuitable enquiries before you reply. WebyGrowth builds the form to match how you actually price, so quotes stay fair, consistent and quick to produce." },
      { q: "Is it worth having a page for end-of-tenancy cleans?", a: "Yes, a dedicated end-of-tenancy page is worth having, because landlords and letting agents search with different words and need different reassurance from homeowners, such as short-notice availability and repeat bookings. A separate page also gives you another route into search results, which a single general service page cannot offer. WebyGrowth can add a landlord enquiry form alongside it." },
      { q: "How do before and after photos help a carpet cleaning business?", a: "Before-and-after photos help because customers can see the result for themselves instead of taking your word for it, which lowers the perceived risk of choosing you over a competitor. Use your own real jobs, with permission where a home is recognisable. WebyGrowth sets up galleries you can add to from your phone, so fresh examples go live quickly." },
      { q: "How long does a carpet cleaning website take to build?", a: "A typical carpet cleaning website takes 2–4 weeks from the first consultation to launch, depending on how many service pages and photos you have ready to supply. WebyGrowth begins with a free consultation, then agrees a fixed quote. Training and post-launch support are included, so you can manage galleries and prices yourself afterwards. We can also advise on which photos to gather first." },
    ],
    mock: { brand: "Fresh Fibre Carpet Care", headline: "Deep-clean carpets, booked in minutes.", cta: "Get a quote", hue: 186 },
  },
  {
    slug: "window-cleaning-website-design",
    kind: "industry",
    label: "Window Cleaning Website Design",
    icon: "sparkle",
    metaTitle: "Window Cleaning Website Design UK | WebyGrowth",
    metaDescription:
      "Window cleaning website design for UK businesses. Sign up regular rounds, quote from photos and promote gutter and pressure washing add-ons.",
    eyebrow: "Websites for Window Cleaners",
    h1: "Window cleaning websites that",
    h1Accent: "grow your rounds.",
    intro:
      "Turn passing enquiries into regular customers with a site that explains your rounds, takes photo-based quote requests and promotes gutter, fascia and pressure washing extras. We build window cleaning websites for UK businesses that want steady, repeat income.",
    short: "Websites for UK window cleaners that sign up rounds, quote from photos and sell add-ons.",
    quickAnswer:
      "A window cleaning website should turn one-off enquiries into regular rounds and sell extra services. WebyGrowth builds window cleaning websites for UK businesses with round sign-up forms, photo-based quote requests, gutter, fascia and pressure washing pages, insurance signals and local area pages, typically launching within 2–4 weeks.",
    benefits: [
      { title: "Round sign-up forms", text: "Customers choose a frequency and address, so regular work is easy to start and plan." },
      { title: "Quote from photos", text: "Visitors upload pictures of their windows, helping you price accurately before travelling anywhere." },
      { title: "Add-on service pages", text: "Gutters, fascias, softwash and pressure washing each get a page that can win its own searches." },
      { title: "Insurance and safety signals", text: "Show cover for working at height and your equipment, so cautious customers feel comfortable." },
      { title: "One-off and recurring jobs", text: "Separate paths explain how a first clean differs from an ongoing schedule." },
      { title: "Street-by-street visibility", text: "Area pages help neighbours find you, which suits a trade built on local rounds." },
    ],
    deliverables: ["Residential and commercial pages", "Round sign-up form", "Photo upload quote form", "Gutter and fascia pages", "Pressure washing page", "Insurance and trust section", "Local area pages", "Google Business Profile setup"],
    faqs: [
      { q: "How do I get regular window cleaning customers from my website?", a: "You get regular customers by making the recurring option obvious, with a simple sign-up form that asks for address, property type and preferred frequency, and by explaining how your rounds work. WebyGrowth builds these journeys so a first-time enquiry naturally becomes a scheduled customer, rather than a single job that you then have to win again." },
      { q: "Can people send photos of their windows for a quote?", a: "Yes, a quote form can let visitors upload photos of their property, so you can see the number of windows, access and general condition before you price the job. That saves wasted visits and reduces back-and-forth messages with customers. WebyGrowth builds the upload field to work smoothly on phones, where most photos are taken in the first place." },
      { q: "Should gutter cleaning and pressure washing have their own pages?", a: "Yes, each extra service should have its own page, because people search for gutter clearing, fascia cleaning or patio washing separately from windows, and each query has different pricing factors. A dedicated page can rank for those terms. It also lets you promote add-ons to existing round customers, increasing the value of each stop you make." },
      { q: "How can a window cleaning site show I am insured for working at height?", a: "Show your public liability cover clearly, with a short note on how you work at height and what equipment you use, such as water-fed poles or ladders, stating only what is genuinely true for your business. WebyGrowth places these trust signals near the quote form, where cautious customers are deciding whether to contact you. Keep any certificate details accurate and up to date." },
      { q: "How long will my window cleaning website take?", a: "Most window cleaning websites launch in 2–4 weeks from the free consultation, depending on how many services, areas and photos you provide for the site. WebyGrowth agrees a fixed quote first. Training and post-launch support are included, so you can update service areas, round availability and prices without needing to ask for help. We can also advise which service pages to prioritise first." },
    ],
    mock: { brand: "ClearView Window Care", headline: "Crystal clear windows, every four weeks.", cta: "Join our round", hue: 200 },
  },
  {
    slug: "plumber-website-design",
    kind: "industry",
    label: "Plumber Website Design",
    icon: "bolt",
    metaTitle: "Plumber Website Design UK | Plumbing Websites | WebyGrowth",
    metaDescription:
      "Plumber website design for UK plumbers and heating engineers. Click-to-call, clear service pages and local SEO to win more emergency and booked jobs.",
    eyebrow: "Websites for Plumbers",
    h1: "Plumber websites that",
    h1Accent: "get the call.",
    intro:
      "When a pipe bursts or the boiler fails, customers want a phone number within seconds. We build plumber websites for UK businesses with click-to-call first, clear service pages and trust signals that help you win both emergency and planned work.",
    short: "Call-first websites for UK plumbers, with clear services, trust signals and local SEO.",
    quickAnswer:
      "A plumber website should put the phone number first and prove you are safe to let into a home. WebyGrowth builds plumber websites for UK businesses with click-to-call buttons, separate emergency, boiler and bathroom pages, accreditation signals you genuinely hold, area coverage and local SEO, typically within 2–4 weeks.",
    benefits: [
      { title: "Click-to-call everywhere", text: "A persistent call button keeps your number one tap away on every page." },
      { title: "Emergency path first", text: "Burst pipes and leaks get a fast route to your phone, including out-of-hours details." },
      { title: "Accreditation signals", text: "Display Gas Safe registration and similar credentials, but only those your business genuinely holds." },
      { title: "Service split pages", text: "Boilers, bathrooms and leak repairs each have a page matching what customers type into search." },
      { title: "Clear area coverage", text: "List the towns and postcodes you cover, so people know straight away you can reach them." },
      { title: "Fast on mobile", text: "Pages load quickly on a phone signal, which matters when the problem is urgent." },
    ],
    deliverables: ["Emergency callout page", "Boiler service pages", "Bathroom installation page", "Leak repair page", "Click-to-call header", "Area coverage pages", "Trust and accreditation section", "Enquiry and quote forms"],
    faqs: [
      { q: "What makes a good plumber website?", a: "A good plumber website puts a tappable phone number above everything else, explains each service plainly, shows credentials you genuinely hold and lists the areas you cover, while loading fast on mobile. WebyGrowth builds plumbing sites around those priorities, because most visitors choose quickly, and many are dealing with an urgent problem at home. Clear, honest information beats clever design every time here." },
      { q: "Where should the phone number go on a plumbing website?", a: "Put the phone number in the header, visible without scrolling, as a tap-to-call button on mobile, and repeat it at the end of every page, because emergency visitors rarely read much before ringing. WebyGrowth also adds a sticky call bar, so your number stays reachable however far someone scrolls down the page. We test this layout on real phones before launch." },
      { q: "Can I show my Gas Safe registration on the website?", a: "Yes, if you are Gas Safe registered you should show it clearly, ideally with your registration number so customers can verify it on the official register before letting you in. Never display a badge you do not hold. WebyGrowth places genuine credentials near calls to action, where reassurance matters most to people deciding who to phone." },
      { q: "Should boilers, bathrooms and leaks have separate pages?", a: "Yes, separate pages work better, because each service has different search terms, pricing factors and customer worries, and a single crowded services page struggles to answer them all. A boiler page can cover replacements and servicing, while a leak page focuses on speed. WebyGrowth structures these pages so each can rank for its own searches." },
      { q: "How do I advertise out-of-hours plumbing on my site?", a: "State your out-of-hours availability plainly on the homepage and emergency page, including how customers reach you at night and whether call-out charges differ, and never promise response times you cannot meet. WebyGrowth can add an emergency banner you switch on or off, so the site always reflects your real availability on any given evening. Honest wording protects your reputation and saves wasted calls." },
    ],
    mock: { brand: "Tideway Plumbing and Heating", headline: "Leaks and boilers fixed, fast.", cta: "Call now", hue: 214 },
  },
  {
    slug: "electrician-website-design",
    kind: "industry",
    label: "Electrician Website Design",
    icon: "bolt",
    metaTitle: "Electrician Website Design UK | WebyGrowth",
    metaDescription:
      "Electrician website design for UK electricians. Showcase EICR, rewires and EV charger installs with clear trust signals and quote-ready forms.",
    eyebrow: "Websites for Electricians",
    h1: "Electrician websites that",
    h1Accent: "win safer, bigger jobs.",
    intro:
      "Customers are letting you into their homes and workplaces, so trust and clarity matter. We build electrician websites for UK businesses that explain EICR, rewires and EV charger installs plainly and make domestic and commercial enquiries easy.",
    short: "Trust-led websites for UK electricians covering EICRs, rewires, EV chargers and callouts.",
    quickAnswer:
      "An electrician website should explain each service plainly and show real credentials. WebyGrowth builds electrician websites for UK businesses with separate domestic and commercial journeys, EICR, rewire and EV charger pages, emergency callout details, accreditation signals you genuinely hold and local SEO, typically launching within 2–4 weeks.",
    benefits: [
      { title: "EICR and testing pages", text: "Explain what an electrical report involves, so landlords and homeowners know why to book." },
      { title: "Accreditation signals", text: "Show scheme membership you genuinely hold, such as a recognised competent person scheme." },
      { title: "Domestic and commercial paths", text: "Separate journeys speak to homeowners, landlords and businesses in the language each one uses." },
      { title: "EV charger installs", text: "A dedicated page captures growing searches and explains the installation process step by step." },
      { title: "Rewire and upgrade pages", text: "Describe scope, disruption and timescales honestly, helping customers plan before they enquire." },
      { title: "Emergency callout details", text: "Clear call-out information and a prominent phone number for faults and power loss." },
    ],
    deliverables: ["Domestic services pages", "Commercial services page", "EICR landing page", "Rewire and fuse board pages", "EV charger installation page", "Emergency callout section", "Accreditation and trust section", "Quote request forms"],
    faqs: [
      { q: "What should an electrician's website include?", a: "An electrician's website should include clear service pages, visible contact details, credentials you genuinely hold, project photos and a simple quote form, with domestic and commercial work separated. WebyGrowth builds these elements into every electrician site, so visitors can quickly judge whether you are properly qualified and then get in touch without hunting around. Honest, specific detail is more persuasive than vague claims." },
      { q: "Can I show NICEIC or NAPIT style accreditation on my website?", a: "Only if your business is actually registered with that scheme, in which case you should show the badge prominently alongside your registration details so customers can verify it. Never display one you do not hold. WebyGrowth places genuine credentials near quote forms and phone numbers, where they most reassure customers who are comparing electricians. Accurate wording protects you and reassures careful customers." },
      { q: "Is a separate page for EICR reports worthwhile?", a: "Yes, an EICR page is worthwhile, because landlords and homeowners search for it specifically and want to know what is inspected, how long it takes and what happens if faults are found. A focused page answers this clearly and captures enquiries. It also supports repeat work, since electrical reports are needed periodically rather than once." },
      { q: "How do I attract EV charger installation work online?", a: "Create a dedicated EV charger page that explains the survey, supply requirements, installation steps and typical timescales, and include a short enquiry form, while being honest about what depends on the property. WebyGrowth adds local SEO signals, so people searching for home charger installers in your area can find you. Clear detail helps customers trust you before they enquire." },
      { q: "How long does an electrician website take to build?", a: "Most electrician websites launch within 2–4 weeks of the free consultation, depending on how many services, photos and credentials you want to include on the site. WebyGrowth agrees a fixed quote first. Training and post-launch support are included, so you can add new projects and update your services yourself whenever you need to. We can also advise which pages to prioritise first." },
    ],
    mock: { brand: "Spark and Co Electrical", headline: "Safe, certified electrical work for your home.", cta: "Book a survey", hue: 44 },
  },
  {
    slug: "builder-website-design",
    kind: "industry",
    label: "Builder Website Design",
    icon: "roof",
    metaTitle: "Builder Website Design UK | WebyGrowth",
    metaDescription:
      "Builder website design for UK builders. Project galleries, extension and loft conversion pages and trust signals that help win high-value jobs.",
    eyebrow: "Websites for Builders",
    h1: "Builder websites that",
    h1Accent: "win bigger projects.",
    intro:
      "Extensions, loft conversions and renovations are big decisions, and homeowners judge you on proof. We build builder websites for UK businesses where project galleries lead, timelines are explained honestly and trust is built before the first call.",
    short: "Gallery-led websites for UK builders that explain projects and build trust for big jobs.",
    quickAnswer:
      "A builder website should let your finished projects do the selling and reassure clients spending large sums. WebyGrowth builds builder websites for UK businesses with project galleries, extension, loft conversion and renovation pages, planning and timeline guidance, trust signals and local SEO, typically launching within 2–4 weeks.",
    benefits: [
      { title: "Project galleries first", text: "Large, well-organised photos let prospective clients see the quality and scale of your work." },
      { title: "Service-specific pages", text: "Extensions, loft conversions and renovations each get a page that answers the questions clients ask." },
      { title: "Scale of work shown", text: "Add project size, duration and a short description, so visitors understand what was involved." },
      { title: "Planning and timelines", text: "Explain planning permission, typical stages and realistic timescales, which sets expectations early." },
      { title: "Trust for high-value jobs", text: "Insurance, guarantees and memberships you genuinely hold sit beside every enquiry form and project example." },
      { title: "Quality enquiries", text: "Forms ask about budget range and project type, so you spend time on suitable leads." },
    ],
    deliverables: ["Project gallery with filters", "Extension service page", "Loft conversion page", "Renovation page", "Planning and process guide", "Trust and insurance section", "Local area pages", "Project enquiry form"],
    faqs: [
      { q: "What should a builder's website look like?", a: "A builder's website should lead with large photos of finished projects, then explain your services, process and credentials in plain language, because visitors spending serious money want proof before they ring. WebyGrowth designs builder sites around the gallery, with clear service pages and a project enquiry form placed close to every example of your work." },
      { q: "How should a builder show project photos online?", a: "Organise projects by type, such as extensions, lofts and kitchens, and show several photos of each with a short note on scope and duration, using your own real work throughout. WebyGrowth builds galleries you can add to from your phone, so new projects appear soon after completion and the site never looks out of date." },
      { q: "Can I explain planning permission and timelines on my site?", a: "Yes, you should explain planning permission and timelines, because clients worry about delays and surprises, and early honesty builds trust before the first conversation even happens. Explain in general terms when planning permission or building regulations may apply, what stages a project usually follows and how long each tends to take, while noting every job differs. WebyGrowth structures this as a clear guide, which also helps you appear for informational searches." },
      { q: "How do builders build trust for high-value work online?", a: "Builders build trust by showing real completed projects, stating insurance and any memberships they genuinely hold, explaining their process and making contact simple, with reviews from real customers where available. WebyGrowth places these signals near enquiry forms, so reassurance arrives exactly when a client is deciding whether to get in touch with you. Specific detail is always more convincing than general claims." },
      { q: "How long does a builder website take to build?", a: "A typical builder website takes 2–4 weeks from the free consultation to launch, depending on how many projects and photos are ready to go on the site. WebyGrowth agrees a fixed quote first. Training and post-launch support are included, so you can keep adding finished projects to the gallery yourself as your work grows. We can also advise which projects to photograph first." },
    ],
    mock: { brand: "Oakhaven Builders", headline: "Extensions and lofts built properly.", cta: "Discuss your project", hue: 24 },
  },
  {
    slug: "beauty-salon-website-design",
    kind: "industry",
    label: "Beauty Salon Website Design",
    icon: "heart",
    metaTitle: "Beauty Salon Website Design UK | WebyGrowth",
    metaDescription:
      "Beauty salon website design for UK salons. Online booking, treatment menus, therapist profiles and gift vouchers that fill your appointment book.",
    eyebrow: "Websites for Beauty Salons",
    h1: "Beauty salon websites that",
    h1Accent: "fill your appointment book.",
    intro:
      "Clients want to see your treatments, meet your team and book a slot in a minute. We build beauty salon websites for UK businesses with online booking, clear menus, therapist profiles, gift vouchers and a gallery that reflects your Instagram.",
    short: "Booking-first websites for UK beauty salons with menus, profiles, vouchers and galleries.",
    quickAnswer:
      "A beauty salon website should make booking an appointment effortless. WebyGrowth builds beauty salon websites for UK businesses with online booking, clear treatment menus and prices, therapist profiles, galleries, gift vouchers, cancellation policies and Instagram integration, with a typical small business launch in 2–4 weeks.",
    benefits: [
      { title: "Online booking built in", text: "Clients choose a treatment, therapist and time without phoning or messaging during opening hours." },
      { title: "Clear treatment menus", text: "Treatments, durations and prices are easy to scan, reducing questions and no-shows." },
      { title: "Therapist profiles", text: "Introduce your team with photos and specialisms, so clients book people they feel comfortable with." },
      { title: "Gallery and Instagram", text: "Show your best work and link feeds, keeping the site fresh without extra effort." },
      { title: "Gift vouchers", text: "Sell vouchers online, which brings new clients and gives regulars an easy gift." },
      { title: "Cancellation policy clarity", text: "State deposits and cancellation terms plainly, protecting your time and avoiding awkward disputes." },
    ],
    deliverables: ["Online booking integration", "Treatment menu pages", "Price list", "Therapist profiles", "Photo gallery", "Gift voucher page", "Cancellation policy section", "Instagram feed integration"],
    faqs: [
      { q: "Does a beauty salon need online booking on its website?", a: "Yes, online booking is the most useful feature a salon site can have, because clients can book outside opening hours and you avoid phone interruptions during treatments. Most salons connect a booking system they already use. WebyGrowth integrates it into the site so the booking button appears on every page and works well on mobile." },
      { q: "How should a salon website display treatments and prices?", a: "Group treatments by category, such as nails, facials and waxing, then show the duration, price and a short description for each, with a book button alongside every treatment. Keep prices current. WebyGrowth builds menus you can edit yourself, so changing a price takes a minute rather than a support request to anyone. Clear menus also reduce questions and last-minute cancellations." },
      { q: "Should I put my therapists and stylists on the website?", a: "Yes, short profiles with a photo and specialisms help clients choose someone they trust and reduce anxiety about a first visit, especially for treatments that feel personal. Link each profile to booking where your system allows. WebyGrowth designs profile sections that stay easy to update as your team changes over time. Real photographs feel far warmer than stock images, so use your own." },
      { q: "Can I sell gift vouchers through my salon website?", a: "Yes, you can sell vouchers online, either through your booking system or an ecommerce add-on, so clients can buy a gift at any time without visiting the salon. Terms such as expiry should be stated clearly. WebyGrowth sets up the voucher page and links it from key places, especially before busy gifting seasons. Many clients buy vouchers for friends, so make the page easy to find." },
      { q: "How can I connect my Instagram to my salon website?", a: "You can embed a live feed or curated gallery on your website so new posts appear automatically, and link visitors to your profile so they can follow you. Keep your best work prominent. WebyGrowth sets this up so social content supports bookings, while the site still loads quickly on mobile. Consistent posting on Instagram then benefits both the feed and the site." },
    ],
    mock: { brand: "Lumi Beauty Studio", headline: "Treatments you will love, booked online.", cta: "Book now", hue: 330 },
  },
  {
    slug: "ecommerce-website-design",
    kind: "service",
    label: "Ecommerce Website Design",
    icon: "cart",
    metaTitle: "Ecommerce Website Design UK | WebyGrowth",
    metaDescription:
      "Ecommerce website design for UK businesses. We help you choose between WooCommerce and Shopify, then build a fast store that sells and ranks.",
    eyebrow: "Ecommerce Website Design",
    h1: "Online stores built to",
    h1Accent: "sell and rank.",
    intro:
      "Choosing a platform is the first big decision in any online store. We help you weigh WooCommerce against Shopify for your products, budget and team, then design and build a fast, search-friendly store with UK payments, shipping and VAT set up properly.",
    short: "Online stores for UK businesses, with honest advice on WooCommerce versus Shopify before we build.",
    quickAnswer:
      "Ecommerce website design in the UK means planning your product structure, checkout, payments, shipping, VAT and search visibility before any visual design begins. WebyGrowth builds WooCommerce and Shopify stores, advises which platform genuinely suits your business, and quotes a fixed price after a free consultation. Shopify builds typically take 3-5 weeks.",
    benefits: [
      { title: "Honest platform advice", text: "We recommend WooCommerce or Shopify based on your products and team, not on what is easier for us." },
      { title: "Structured catalogue", text: "Categories, filters and product pages organised around how customers search and shop, not how stock is stored." },
      { title: "Smooth checkout", text: "Short, clear checkout steps with guest ordering, so fewer shoppers abandon their basket before paying." },
      { title: "UK-ready setup", text: "Card payments, PayPal, shipping zones and VAT configured correctly for selling to UK and international customers." },
      { title: "Ecommerce SEO built in", text: "Clean URLs, category copy, product schema and fast pages so your store can be found." },
      { title: "Launch and support", text: "Testing, training and post-launch help so you can run the store confidently from day one." },
    ],
    deliverables: ["Platform recommendation", "Product and category structure", "Custom store design", "Checkout and payment setup", "Shipping and VAT configuration", "Product schema and SEO", "Speed and mobile optimisation", "Training and launch support"],
    faqs: [
      { q: "Should I choose WooCommerce or Shopify for my store?", a: "Choose Shopify if you want a hosted, low-maintenance store that is quick to launch, and WooCommerce if you need deep customisation or already run WordPress. Neither is better for everyone. We talk through your catalogue, budget and who will manage the store, then recommend one honestly, including when a simpler option would serve you better." },
      { q: "What affects the cost of an ecommerce website?", a: "The main cost drivers are the number of products and variants, how much custom design and functionality you need, and whether data must be migrated from an existing store. Third-party apps, plugins and platform fees also vary. WebyGrowth gives a fixed quote after a free consultation, so you know the build cost before committing to anything." },
      { q: "How long does it take to build an online store?", a: "A Shopify store typically takes 3-5 weeks, depending on product count and any custom features, while WooCommerce builds vary with how bespoke the requirements are. The biggest delays usually come from product data and photography arriving late. WebyGrowth agrees a timeline during the free consultation and tells you what we need from you and when." },
      { q: "Can you move my existing store to a new platform?", a: "Yes, WebyGrowth migrates products, customers and content between WooCommerce, Shopify and other platforms, and the aim is always to protect your search rankings and sales throughout the move. We map every important old URL to its new address with 301 redirects, build on a staging site first, and test orders and payments before the switch. Our store migrations service covers this in detail." },
      { q: "Can I manage the store myself once it is live?", a: "Yes, both Shopify and WooCommerce are designed so non-technical owners can add products, change prices, process orders and edit pages without needing a developer for everyday tasks. We include training and post-launch support with every build, and we structure the store so everyday updates are simple. You can ask WebyGrowth for help with bigger changes whenever you need it." },
      { q: "Will my online store be set up to rank on Google?", a: "Yes, every WebyGrowth store is built with SEO foundations, including clean category and product URLs, unique page titles, product schema, fast loading and mobile-first layouts. That gives search engines a clear structure to understand. Rankings cannot be guaranteed, and meaningful movement usually takes 3-6 months, so we also offer ongoing SEO if you want to push further." },
    ],
    mock: { brand: "Marlowe & Finch", headline: "Everyday homeware, delivered across the UK", cta: "Shop the range", hue: 268 },
  },
  {
    slug: "website-redesign",
    kind: "service",
    label: "Website Redesign",
    icon: "layers",
    metaTitle: "Website Redesign Services UK | WebyGrowth",
    metaDescription:
      "Website redesign services for UK businesses with an underperforming site, protecting your rankings with URL mapping and 301 redirects.",
    eyebrow: "Website Redesign",
    h1: "A redesign that fixes the site,",
    h1Accent: "not your rankings.",
    intro:
      "If your current website looks dated, loads slowly or fails to bring enquiries, a redesign can help. We assess what is working first, keep the content that earns traffic, and rebuild the rest with a safe migration plan so your search visibility is protected.",
    short: "Redesign an underperforming website without losing the rankings and traffic it has already earned.",
    quickAnswer:
      "A website redesign rebuilds the design, structure and speed of an existing site to bring in more enquiries or sales. WebyGrowth audits first, keeps the pages that earn traffic, maps every old URL to its new one with 301 redirects, and typically completes a redesign in 2-4 weeks, so rankings are protected.",
    benefits: [
      { title: "Audit before redesign", text: "We check what works first, so you only change what is actually holding the site back." },
      { title: "Rankings protected", text: "Every important old URL is mapped to a new one with 301 redirects, so search visibility carries over." },
      { title: "Content that earns kept", text: "Pages and copy already attracting visitors are preserved and improved rather than thrown away." },
      { title: "Faster on mobile", text: "Mobile-first layouts and speed work aimed at Google's Core Web Vitals thresholds." },
      { title: "Conversion-focused layout", text: "Clearer calls to action, shorter forms and better page flow to turn visitors into enquiries." },
      { title: "Safe launch process", text: "Staging build, full testing and post-launch monitoring so go-live causes minimal disruption." },
    ],
    deliverables: ["Existing site audit", "Redesign strategy and sitemap", "URL mapping and 301 redirects", "Content review and retention", "Mobile-first design", "Speed optimisation", "Staging build and testing", "Post-launch monitoring"],
    faqs: [
      { q: "Will I lose my Google rankings if I redesign my website?", a: "Not if the redesign is handled carefully, although a short-lived wobble is possible whenever URLs or content change on an established website, and it should settle quickly. The protection comes from keeping the pages that already rank, mapping every old URL to its new address with 301 redirects, and checking indexing after launch. WebyGrowth builds this safeguarding into every redesign." },
      { q: "How long does a website redesign take?", a: "Most small business redesigns take 2-4 weeks from an agreed plan to launch, depending on page count, how much new content is needed and how quickly feedback comes back. Larger sites or ecommerce stores can take longer. Delays almost always come from late content, so WebyGrowth sets out a clear schedule and what we need from you at the free consultation." },
      { q: "Can you keep the content we already have?", a: "Yes, and in most cases we should keep it, because pages that already attract visitors, enquiries or links are valuable and worth protecting during a redesign. They usually need a tidier structure, clearer headings and updated details rather than a full rewrite. We review your content in the audit and tell you plainly what to keep, improve or retire before design begins." },
      { q: "Do we need to change platform to get a redesign?", a: "No, a redesign does not require a new platform, and if your current one is sound we can redesign on it, whether that is WordPress, WooCommerce or Shopify. We only suggest moving when the platform itself causes problems, such as slow speeds, limited control or high running costs. If a move is justified, WebyGrowth explains why and manages the migration." },
      { q: "What happens to our old URLs after the redesign?", a: "Every old URL that has traffic, rankings or backlinks is redirected to the most relevant new page using a permanent 301 redirect, so visitors and search engines land in the right place. WebyGrowth builds a URL map before development begins, tests the redirects on staging, and checks for errors in the weeks after launch. Anything with no value is removed cleanly, never left as a broken page." },
      { q: "How disruptive is the launch to our business?", a: "Launch is usually uneventful, because the new site is built and tested on a staging copy while your live site keeps running normally for customers. The switch itself is planned for a quiet time and normally takes a short window. Afterwards we monitor for broken links, forms and indexing issues, and WebyGrowth stays available on WhatsApp if anything looks wrong." },
    ],
    mock: { brand: "Hartley Home Improvements", headline: "Quality extensions, delivered on time", cta: "Get a quote", hue: 208 },
  },
  {
    slug: "local-seo-services",
    kind: "service",
    label: "Local SEO Services",
    icon: "pin",
    metaTitle: "Local SEO Services UK | WebyGrowth",
    metaDescription:
      "Local SEO services for UK service businesses: Google Business Profile, map pack, proper area pages, citations and reviews, reported in plain English.",
    eyebrow: "Local SEO Services",
    h1: "Be found by customers",
    h1Accent: "searching near you.",
    intro:
      "If customers search for your trade plus a town and choose from the first few results, local SEO decides whether they see you. We improve your Google Business Profile, local pages, citations and reviews, then report progress honestly, without promising impossible rankings.",
    short: "Local SEO for UK service businesses: Business Profile, area pages, citations, reviews and clear reporting.",
    quickAnswer:
      "Local SEO services help a UK business appear in Google's map pack and local search results when nearby customers look for its services. WebyGrowth optimises your Google Business Profile, builds genuine service and area pages, tidies citations, plans review collection, and reports in plain English. Rankings cannot be guaranteed, and meaningful movement takes 3-6 months.",
    benefits: [
      { title: "Google Business Profile", text: "Categories, services, photos, posts and descriptions optimised so your listing is complete and competitive." },
      { title: "Map pack visibility", text: "Work focused on the signals that help you appear in the local map results." },
      { title: "Genuine area pages", text: "Useful service and location pages written for each area, never thin duplicated copies." },
      { title: "Consistent citations", text: "Name, address and phone details matched across directories so Google trusts your business information." },
      { title: "Review strategy", text: "A simple process for asking happy customers for reviews, plus advice on replying to them." },
      { title: "Plain-English reporting", text: "Clear monthly updates on visibility, calls and enquiries, written without confusing jargon or padding." },
    ],
    deliverables: ["Local SEO audit", "Google Business Profile optimisation", "Service page improvements", "Area page strategy", "Citation clean-up", "Review request process", "Local link building", "Monthly plain-English reports"],
    faqs: [
      { q: "How long does local SEO take to show results?", a: "Small improvements such as a tidier Google Business Profile can appear within weeks, but meaningful ranking movement usually takes 3-6 months and depends on competition in your area. Anyone promising first place in days is not being honest. WebyGrowth sets realistic expectations at the start and reports progress monthly so you can judge the work." },
      { q: "What does a local SEO service actually include?", a: "Local SEO typically covers Google Business Profile optimisation, service and area page improvements, citation and name-address-phone consistency, a review strategy, local link building and regular reporting that shows what was done. WebyGrowth begins with an audit to find your biggest gaps and prioritises those first. The exact scope is agreed in a fixed quote after a free consultation." },
      { q: "How is local SEO different from general SEO?", a: "General SEO aims to rank your pages nationally or for broad topics, while local SEO targets customers searching in or near a specific place, often through the Google map pack. It adds signals such as your Business Profile, reviews and local citations. Most service businesses benefit from both working together, with local work taking priority." },
      { q: "Can you work with businesses outside your area?", a: "Yes, WebyGrowth works with businesses across the UK and does not claim a local office in any town, so your location is not a barrier to getting started. We hold consultations by phone, email and video call. The work focuses on your service areas, your competitors and the towns where your customers are actually searching." },
      { q: "Do we need a new website before starting local SEO?", a: "Not always, because if your current site is fast, mobile-friendly and has clear service pages for each thing you offer, local SEO can usually start straight away. If it is slow, thin or poorly structured, fixing that first tends to get better results. WebyGrowth reviews your site in the audit and tells you honestly which route makes sense." },
      { q: "How will we know whether local SEO is working?", a: "You receive plain-English reports covering Google Business Profile views and actions, calls, enquiries, rankings for agreed searches and the work completed that month, so you can see exactly what you are paying for. We focus on enquiries rather than vanity numbers. If something is not moving, WebyGrowth explains why and what we plan to change next." },
    ],
    mock: { brand: "Brightside Cleaning Services", headline: "Trusted local cleaners, rated by neighbours", cta: "Request a quote", hue: 150 },
  },
  {
    slug: 'seo-for-roofers',
    kind: 'service',
    label: 'SEO for Roofers',
    icon: 'roof',
    metaTitle: 'SEO for Roofers UK | Roofing SEO Services | WebyGrowth',
    metaDescription:
      'SEO for roofers across the UK. Google Business Profile, service and area pages, reviews and monthly reports in plain English. Ask for a free audit.',
    eyebrow: 'Roofing SEO services',
    h1: 'SEO for roofers who want',
    h1Accent: 'more quote requests.',
    intro:
      'Homeowners search for a roofer when they need one. We help your firm show up for the jobs and towns you want, then make it easy for them to call.',
    short: 'SEO for roofing companies: Google Business Profile, service pages, reviews and local links.',
    quickAnswer:
      'SEO for roofers helps a roofing company appear on Google when local homeowners search for repairs, flat roofs or a new roof. WebyGrowth improves your Google Business Profile, service and area pages, reviews and local links, then reports on calls and enquiries. Movement usually takes 3 to 6 months.',
    benefits: [
      { title: 'Map results', text: 'A complete, accurate Google Business Profile that gives you a better chance in local results.' },
      { title: 'Pages per job', text: 'A strong page for repairs, flat roofs, re-roofing and the other work you want more of.' },
      { title: 'Honest area pages', text: 'Pages built around real local jobs, never one page copied across twenty towns.' },
      { title: 'More reviews', text: 'A simple routine for asking every customer, with no scripts and no incentives.' },
      { title: 'Local links', text: 'Suppliers, trade bodies and local groups that already know your firm.' },
      { title: 'Enquiries counted', text: 'Monthly reports on calls, forms and messages, in plain English.' },
    ],
    deliverables: ['Roofing SEO audit', 'Google Business Profile optimisation', 'Service page improvements', 'Area page plan', 'Technical fixes', 'Review request process', 'Local link building', 'Monthly plain-English report'],
    faqs: [
      { q: 'Do you guarantee first place on Google for roofers?', a: 'No. Nobody controls Google\'s results, so WebyGrowth does not guarantee rankings for any roofing company. We agree the work in writing, carry it out and report on calls and enquiries each month, so you can judge whether it is paying for itself.' },
      { q: 'Can you do roofing SEO on my existing website?', a: 'Yes. We work on WordPress, WooCommerce, Shopify and most other platforms, so many roofers can keep the website they have. If the site is too slow or limited to improve, we will show you why in the free audit before suggesting a rebuild.' },
      { q: 'Do you work with roofers across the UK?', a: 'Yes. WebyGrowth works with roofing companies across England, Scotland, Wales and Northern Ireland, with consultations by phone, email and video call. The research and pages focus on the towns you cover and the firms you compete with there.' },
      { q: 'Is SEO better than buying leads for a roofing company?', a: 'They do different jobs. Bought leads can bring work this week, but the same lead is often sold to several firms and stops when you stop paying. SEO takes months to build and brings enquiries addressed to you alone. Many roofers use bought leads while their SEO grows.' },
    ],
    related: ['roofing-website-design', 'local-seo-services', 'free-website-audit'],
    mock: { brand: 'Summit Roofing', headline: 'Flat roof replacement in your area.', cta: 'Get a quote', hue: 14 },
  },
  {
    slug: 'dental-seo',
    kind: 'service',
    label: 'Dental SEO',
    icon: 'tooth',
    metaTitle: 'Dental SEO Services UK | SEO for Dentists | WebyGrowth',
    metaDescription:
      'Dental SEO for UK practices. Treatment pages, Google Business Profile, reviews and reporting, written with GDC advertising guidance in mind. Free audit.',
    eyebrow: 'SEO for dentists',
    h1: 'Dental SEO that helps',
    h1Accent: 'local patients find you.',
    intro:
      'Patients compare practices before they book. We help yours appear for the treatments you want to grow, with pages that answer their questions and respect GDC guidance.',
    short: 'SEO for dental practices: treatment pages, Google Business Profile, reviews and clear reporting.',
    quickAnswer:
      'Dental SEO helps a dental practice appear on Google when local patients search for a dentist or a treatment such as implants or aligners. WebyGrowth improves treatment pages, your Google Business Profile, reviews and technical SEO, with GDC advertising guidance in mind. Movement usually takes 3 to 6 months.',
    benefits: [
      { title: 'Treatment pages', text: 'One clear page for each treatment you want to grow, approved by your clinicians.' },
      { title: 'Local visibility', text: 'A complete Google Business Profile with correct hours, services and booking link.' },
      { title: 'GDC aware', text: 'Titles and wording planned around the advertising guidance before anything goes live.' },
      { title: 'Genuine reviews', text: 'A simple process for asking patients, and replies that never confirm who was treated.' },
      { title: 'Technical fixes', text: 'Indexing, speed, schema and mobile problems found and corrected.' },
      { title: 'Patient enquiries', text: 'Reports built around enquiries by treatment, not a list of keywords.' },
    ],
    deliverables: ['Dental SEO audit', 'Treatment page plan', 'Treatment content for your approval', 'Google Business Profile optimisation', 'Review request process', 'Technical fixes and schema', 'Local citations', 'Monthly plain-English report'],
    faqs: [
      { q: 'Do you guarantee new patients from dental SEO?', a: 'No. WebyGrowth does not guarantee patient numbers or rankings, because Google decides positions and patients decide who treats them. We agree the work in writing and report on enquiries every month, so your practice can see what the investment is bringing in.' },
      { q: 'Who writes and approves the treatment pages?', a: 'WebyGrowth plans and drafts treatment pages, and a clinician at your practice checks and approves them before they go live. The practice stays responsible for clinical accuracy and for meeting GDC and advertising rules, so we build approval time into the schedule.' },
      { q: 'Does dental SEO work for NHS and private practices?', a: 'Yes. The method suits both, but the priorities differ. Private practices usually focus on treatment pages. NHS and mixed practices also need a clear statement of whether they are taking NHS patients, because it is one of the first things people want to know.' },
      { q: 'Can you improve our SEO without replacing our website?', a: 'Yes, in most cases. We work on WordPress and most other platforms. If your current system will not let us edit titles, add treatment pages or fix speed, we will explain that in the free audit so you can decide what to do next.' },
    ],
    related: ['dental-website-design', 'local-seo-services', 'free-website-audit'],
    mock: { brand: 'Willow Dental', headline: 'Dental implants, explained clearly.', cta: 'Book a consultation', hue: 172 },
  },
  {
    slug: "free-website-audit",
    kind: "service",
    label: "Free Website Audit",
    icon: "search",
    metaTitle: "Free Website Audit for UK Businesses | WebyGrowth",
    metaDescription:
      "Request a free website audit covering SEO, speed, mobile experience and conversions. Get a plain-English list of what to fix first. No obligation.",
    eyebrow: "Free Website Audit",
    h1: "Find out what your website",
    h1Accent: "is missing.",
    intro:
      "Not sure why your website is not bringing in enquiries? We review how easily customers find it, how quickly it loads, how it works on mobile and how well it converts, then send a plain-English summary of what to fix first.",
    short: "A free, no-obligation review of your website with a plain-English list of what to fix first.",
    quickAnswer:
      "A free website audit is a no-obligation review of how well your site can be found, how fast and usable it is, and how well it turns visitors into enquiries. WebyGrowth checks indexing, speed, mobile experience, content, conversion path and competitors, then sends a plain-English summary of what to fix first, in priority order.",
    benefits: [
      { title: "Findability check", text: "We look at indexing, titles, structure and search visibility to see what Google can and cannot find." },
      { title: "Speed and Vitals", text: "Loading, responsiveness and layout stability measured against the thresholds Google publishes for real visitors." },
      { title: "Mobile experience", text: "We review how your site works on a phone, where most local customers browse." },
      { title: "Content and structure", text: "Whether your pages answer customer questions clearly and are organised in a sensible, easy-to-follow way." },
      { title: "Conversion path", text: "How easy it is to call, message or request a quote from each key page." },
      { title: "Competitor comparison", text: "A look at how nearby competitors present themselves, so you see where you stand." },
    ],
    deliverables: ["Findability and indexing review", "Core Web Vitals check", "Mobile experience review", "Content and structure review", "Conversion path review", "Competitor comparison", "Prioritised fix list", "Plain-English summary"],
    faqs: [
      { q: "Is the free website audit really free?", a: "Yes, the audit is genuinely free and carries no obligation to buy anything or sign up, whether or not you ever work with us afterwards. WebyGrowth does not charge for it, ask for card details or require you to sign anything. You receive the findings either way, and you are welcome to hand the fix list to your own developer." },
      { q: "How long does the website audit take to come back?", a: "We aim to send your audit summary within a few working days of receiving your request, although timing can vary with the size of your site and how busy we are. If anything will take longer, we tell you upfront rather than leaving you waiting. Message us on WhatsApp on +44 7460 610320 for an update." },
      { q: "What do you need from us to run the audit?", a: "Usually just your website address and a short note about what you want the site to achieve, such as more calls, more bookings or more online orders. Knowing your main services and the areas you cover helps us compare you with the right competitors. We do not need any passwords for a standard audit, and it takes you only a few minutes." },
      { q: "Will we be pressured into buying something after the audit?", a: "No, you will not be pressured, because the audit is a genuine review rather than a sales pitch, and you can use the findings however you like, including passing them to another developer. If you would like help fixing what we found, WebyGrowth can discuss a fixed quote after a free consultation, but a polite no is perfectly fine." },
      { q: "Do we have to be an existing client to request an audit?", a: "No, the free audit is open to any UK business with a website, whether or not we built it and whether or not you ever work with us. It works on WordPress, WooCommerce, Shopify and most other platforms. You simply request it using the enquiry form at /contact/, by email to hello@webygrowth.com or on WhatsApp." },
      { q: "What if our website is already in good shape?", a: "Then we will tell you so, because an audit can simply confirm that your site is sound and highlight only a few small improvements worth making. WebyGrowth would rather give you an honest result than invent problems to sell a service. Even a clean report helps by showing where you can stop worrying and focus elsewhere." },
    ],
    mock: { brand: "Your Business Website", headline: "See what is holding your website back", cta: "Request audit", hue: 42 },
  },
];

export const SERVICES = PAGES.filter((p) => p.kind === 'service');
export const INDUSTRIES = PAGES.filter((p) => p.kind === 'industry');
