/**
 * In-depth sections for the priority service pages, keyed by page slug.
 *
 * Each heading is a question buyers search for, and the first paragraph answers it in full.
 * Paragraphs, list items and table cells may contain inline HTML links.
 * Facts about WebyGrowth must match WRITING-BRIEF.md. Rules set by others are linked to their source.
 */
export type DeepSection = {
  q: string;
  paras: string[];
  table?: { head: string[]; rows: string[][] };
  list?: string[];
  after?: string;
};

const GDC = 'https://gdc-uk.org/standards-guidance/standards-and-guidance/gdc-guidance-for-dental-professionals/guidance-on-advertising';

export const DEEP: Record<string, DeepSection[]> = {
  'roofing-website-design': [
    {
      q: 'What pages does a roofing website need?',
      paras: [
        'A roofing website needs one page for each job you want more of, a small number of genuine area pages, a project gallery and a short quote form. A homeowner with a leak and a homeowner planning a new roof ask different questions, so they need different pages.',
      ],
      table: {
        head: ['Page', 'Who lands on it', 'What it has to show'],
        rows: [
          ['Roof repairs and leaks', 'Someone with a problem today', 'Phone number at the top, areas covered, honest response times'],
          ['Flat roofing', 'A homeowner comparing materials', 'The systems you fit, how long they last, photos of finished roofs'],
          ['Re-roofing', 'Someone planning a large spend', 'Stages of the job, what changes the price, scaffolding and waste, guarantees'],
          ['Chimneys, leadwork and guttering', 'Someone with a small job', 'Clear scope and photos. Small jobs often lead to larger ones'],
          ['Area pages', 'Someone checking you cover their town', 'Real jobs from that area and the roof types you see there'],
          ['Projects', 'Someone deciding whether to trust you', 'Before and after photos, the problem, the fix and the location'],
        ],
      },
      after: 'Start with the two or three jobs that earn you the most. See <a href="/blog/best-roofing-websites/">what the best roofing websites have in common</a> and check yours against the list.',
    },
    {
      q: 'How much does a roofing website cost?',
      paras: [
        'WebyGrowth gives roofers a fixed written quote after a free consultation, so you know the full cost before any work starts. The main things that change the price are the number of service and area pages, who writes the content and whether you want ongoing SEO.',
        'To get an accurate quote quickly, send us these four things:',
      ],
      list: [
        'The jobs you want more of, in order',
        'The towns you cover and are happy to travel to',
        'Your current website address, if you have one',
        'Whether you have photos of finished work',
      ],
      after: 'For typical UK market prices, read <a href="/blog/roofing-website-cost-uk/">how much a roofing website costs in the UK</a>.',
    },
    {
      q: 'How long does a roofing website take to build?',
      paras: [
        'Most roofing websites launch in 2 to 4 weeks. Planning and page structure come first, then design, then the build and testing, then launch.',
        'Photos are the usual cause of delay. If you photograph your next few jobs before, during and after, you will have most of what the site needs.',
      ],
    },
    {
      q: 'Is a website builder enough for a roofing company?',
      paras: [
        'A website builder is enough if you are newly trading, most of your work comes from recommendations and you need a simple page to send people to. A custom site makes more sense once you want to be found for several services in several towns.',
        'We compare both options in <a href="/blog/roofing-website-builder-vs-custom-website/">roofing website builder or custom website</a>.',
      ],
    },
    {
      q: 'Will a new website get my roofing company onto Google?',
      paras: [
        'A well-structured website gives Google something to rank, but the site alone is rarely enough. Reviews, your Google Business Profile and links from other websites also decide who appears, and movement usually takes 3 to 6 months.',
        'If you already have a decent site, you may need SEO rather than a rebuild. See <a href="/seo-for-roofers/">SEO for roofers</a>.',
      ],
    },
  ],

  'dental-website-design': [
    {
      q: 'What must a UK dental practice website show?',
      paras: [
        `The General Dental Council sets out information that dental practice websites must display. This list summarises its <a href="${GDC}" rel="noopener">guidance on advertising</a>. Check the current version before you publish, because the practice is responsible for compliance.`,
      ],
      list: [
        'The name and geographic address of the practice',
        'Contact details, including an email address and telephone number',
        "The GDC's address and contact details, or a link to its website",
        'The complaints procedure, and who patients can contact if they are not satisfied, for NHS and private treatment',
        'The date the website was last updated',
        'For each dental professional named: their qualification, the country it comes from and their GDC registration number',
      ],
      after: 'The guidance also limits the word "specialist" to dentists on a GDC specialist list, and rules out comparing your team\'s skills or qualifications with those of other dental professionals. We plan space for all of this at the start. This is a summary, not legal advice.',
    },
    {
      q: 'What pages does a dental website need to win private patients?',
      paras: [
        'A dental website needs a separate page for each treatment you want to grow, plus fees, team and new patient pages. Patients research implants, aligners and whitening separately, and each brings its own worries.',
      ],
      table: {
        head: ['Page', "The patient's question", 'What answers it'],
        rows: [
          ['Dental implants', 'Is it right for me, and what will it cost in total?', 'Suitability, stages, what the fee includes, finance, who treats you'],
          ['Aligners and orthodontics', 'How long will it take?', 'Typical process, check-up schedule, retainers, payment options'],
          ['Emergency appointments', 'Can you see me today?', 'Phone number first, opening hours, what to do out of hours'],
          ['Nervous patients', 'Will I be judged or rushed?', 'What happens at a first visit, in plain words, with team photos'],
          ['Fees', 'Can I afford this?', 'Clear prices or ranges, and what changes them'],
          ['New patients', 'Are you taking patients, NHS or private?', 'A direct answer, then a booking or enquiry form'],
        ],
      },
    },
    {
      q: 'Can you connect our online booking system?',
      paras: [
        'Yes. We integrate most popular dental booking systems, or add a request-an-appointment form if yours has no website integration. Tell us which system you use and we will confirm what is possible before you accept the quote.',
        'Keep enquiry forms short. Ask for a name, contact details and the treatment of interest. Medical history belongs in your practice system, not a website form.',
      ],
    },
    {
      q: 'How much does a dental website cost and how long does it take?',
      paras: [
        'WebyGrowth gives dental practices a fixed written quote after a free consultation. The price depends on the number of treatment pages, booking integration and who writes the content. A typical small business website takes 2 to 4 weeks, and practices with many treatments or several clinicians reviewing content should allow longer.',
        'The step that takes longest is usually clinical sign-off. Choose one person to approve treatment pages before the project starts.',
      ],
    },
    {
      q: 'Does a dental website include SEO?',
      paras: [
        'Every build includes the foundations: page structure, titles, schema, speed and mobile layout. Ranking for competitive treatments in your town needs ongoing work on content, reviews and your Google Business Profile. That is covered by our <a href="/dental-seo/">dental SEO service</a>.',
      ],
    },
  ],

  'woocommerce-store-design': [
    {
      q: 'What does WooCommerce website development include?',
      paras: [
        'WooCommerce website development covers everything that makes a store work: the theme, product structure, payments, shipping, VAT, speed, testing and launch. Design decides how the store looks and how shoppers move through it. WebyGrowth handles both.',
      ],
      table: {
        head: ['Part of the build', 'What we do', 'What goes wrong when it is skipped'],
        rows: [
          ['Store design', 'Home, category, product, basket and checkout layouts, mobile first', 'Shoppers cannot find or compare products on a phone'],
          ['Product structure', 'Categories, attributes, variations and imports', 'Filters break and every later change takes longer'],
          ['Payments', 'Gateways such as Stripe and PayPal, plus Apple Pay', 'Failed orders that nobody notices'],
          ['Shipping and VAT', 'Zones, rates, classes and tax settings for the UK', 'Wrong delivery charges at checkout'],
          ['Search', 'Category structure, titles and product schema', 'Google finds products but not the categories people search for'],
          ['Speed', 'Lean theme, image sizes and caching that leaves the basket alone', 'Slow category pages and stale baskets'],
        ],
      },
      after: 'For the full build process, read <a href="/blog/woocommerce-website-development/">how a WooCommerce website is built</a>.',
    },
    {
      q: 'How much does a WooCommerce website cost?',
      paras: [
        'WebyGrowth gives a fixed written quote for each WooCommerce store after a free consultation. The main things that change the price are how many products you have, how many variations they carry, your shipping rules and the systems the store must connect to.',
        'WooCommerce itself is free. You still pay for hosting, any paid extensions, payment processing fees and maintenance, so ask every supplier for the yearly running cost as well as the build price.',
      ],
    },
    {
      q: 'Should I choose WooCommerce or Shopify?',
      paras: [
        'Choose WooCommerce if you want control of the code and hosting, already use WordPress or have unusual product rules. Choose Shopify if you want hosting, security and checkout managed for you. We build both, so we will tell you if WooCommerce is the wrong fit.',
      ],
      table: {
        head: ['Your situation', 'Better fit'],
        rows: [
          ['You already have a WordPress site that ranks', 'WooCommerce'],
          ['Guides and buying advice bring you customers', 'WooCommerce'],
          ['You need custom quotes, bookings or complex options', 'WooCommerce'],
          ['Nobody on your team wants to manage updates or hosting', 'Shopify'],
          ['You sell a simple range and want to start quickly', 'Shopify'],
        ],
      },
      after: 'Read the full <a href="/blog/woocommerce-vs-shopify-uk/">WooCommerce and Shopify comparison</a>, or see our <a href="/shopify-store-design/">Shopify store design</a> service.',
    },
    {
      q: 'What should be tested before a WooCommerce store goes live?',
      paras: ['Place real orders from start to finish on a phone before launch. Whoever builds your store, ask to see each of these checks passed:'],
      list: [
        'A live card payment, then a refund of that payment',
        'A declined card, to check the shopper sees a clear message',
        'Delivery charges for mainland UK, the Highlands, Northern Ireland and any excluded areas',
        'VAT shown correctly on the product, basket, checkout and order email',
        'A variation that is out of stock',
        'Order emails arriving for both you and the customer',
        'Old product and category addresses redirecting to the new ones, if you are replacing a store',
      ],
    },
    {
      q: 'Can you improve or take over an existing WooCommerce store?',
      paras: [
        'Yes. We redesign and improve existing WooCommerce stores, including speed, structure and checkout, and we protect the rankings you already have. Start with a <a href="/free-website-audit/">free website audit</a> so you know whether you need fixes or a rebuild.',
        'Moving from another platform? See <a href="/store-migrations/">store migrations</a>.',
      ],
    },
  ],

  'seo-for-roofers': [
    {
      q: 'Which roofing searches are worth targeting?',
      paras: [
        'Target searches that name a job and a place, because those come from homeowners ready to ask for a quote. Broad words such as "roofing" bring students, suppliers and people hundreds of miles away.',
      ],
      table: {
        head: ['Search type', 'Example', 'What wins it'],
        rows: [
          ['Urgent', 'emergency roof repair near me', 'Google Business Profile, reviews and a phone number that gets answered'],
          ['Planned job', 'flat roof replacement in your town', 'A detailed service page with photos and what affects the price'],
          ['Checking you out', 'your company name plus "reviews"', 'Recent reviews and a website that matches your profile'],
          ['Research', 'how long does a flat roof last', 'A short, clear guide that links to your service page'],
        ],
      },
    },
    {
      q: 'What do you do first when you start SEO for a roofing company?',
      paras: ['We start with an audit, fix what blocks enquiries, then build pages and reputation. The exact scope is agreed in a fixed quote, but the order rarely changes:'],
      list: [
        'Audit your website, Google Business Profile and the roofers who outrank you',
        'Fix indexing, speed and mobile problems, and make every page easy to call from',
        'Correct your profile: category, services, areas and photos',
        'Improve or write a page for each job you want more of',
        'Set up a simple way to ask every customer for a review',
        'Earn local links and listings, then report on calls and enquiries each month',
      ],
    },
    {
      q: 'What will you need from me?',
      paras: [
        'We need job photos, quick answers about how you work and a habit of asking customers for reviews. Nobody outside your firm can supply those, and they separate a roofer Google trusts from a page of generic text.',
        'One finished job a week, with three photos, the town and a line about the problem, is enough to build strong project and area pages.',
      ],
    },
    {
      q: 'How much does SEO for roofers cost?',
      paras: [
        'WebyGrowth quotes roofing SEO after a free audit, because a firm covering one town with a sound website needs far less work than one covering a county with no service pages. You get the scope and the fixed cost in writing before you decide.',
        'Before you sign with any SEO company, ask what work is done each month, who owns the pages they write and what happens to them if you leave.',
      ],
    },
    {
      q: 'Can I do roofing SEO myself?',
      paras: [
        'Yes, and you should do some of it whoever you hire. Completing your Google Business Profile, asking for reviews and photographing jobs cost nothing but time. Our <a href="/blog/roofing-seo-guide/">roofing SEO guide</a> shows you how.',
        'Bring in help when you need new pages written, technical faults fixed or no longer have the hours. If the website itself is the problem, look at <a href="/roofing-website-design/">roofing website design</a> first.',
      ],
    },
  ],

  'dental-seo': [
    {
      q: 'What does a dental SEO service include?',
      paras: ['Dental SEO brings together treatment pages, your Google Business Profile, reviews and technical fixes so patients nearby find your practice. The work follows the treatments you want to grow.'],
      table: {
        head: ['Area of work', 'What we do', 'What you see change'],
        rows: [
          ['Treatment pages', 'Plan, write and improve a page for each priority treatment', 'Impressions for treatment and town searches'],
          ['Google Business Profile', 'Correct categories, services, hours, photos and booking link', 'Profile views, calls and direction requests'],
          ['Reviews', 'A simple request process and advice on replies that protect confidentiality', 'Steady, genuine reviews'],
          ['Technical SEO', 'Indexing, speed, mobile layout and schema', 'More pages indexed, fewer errors'],
          ['Reporting', 'Monthly report in plain English', 'Enquiries by source, not rankings alone'],
        ],
      },
    },
    {
      q: 'How do GDC rules affect dental SEO?',
      paras: [
        `Everything on your website counts as advertising, so SEO pages have to follow the GDC's <a href="${GDC}" rel="noopener">guidance on advertising</a> too. This catches out general agencies in three places:`,
      ],
      list: [
        'Page titles such as "specialist orthodontist in your town" are only suitable if the dentist is on the GDC specialist list',
        "Wording that compares your team's skills or qualifications with those of other dental professionals is not allowed",
        'Any clinician named on a treatment page needs their qualification, its country of origin and GDC registration number shown',
      ],
      after: 'We draft pages with these points in mind and your practice approves the clinical content. Check the current guidance before publishing. This is not legal advice.',
    },
    {
      q: 'Which treatments should a practice target first?',
      paras: [
        'Start where three things meet: you have appointments available, the treatment is worth the effort and the practices ranking for it locally have weak pages. The most valuable treatment is often the most competitive, so pair it with an easier one.',
        'A practice might build its implants page for the long term while improving emergency and nervous patient pages, where a clear answer and a good profile have a better chance of bringing calls sooner.',
      ],
    },
    {
      q: 'How do we know dental SEO is bringing patients?',
      paras: [
        'Count new patient enquiries by treatment and by source, then follow them through to booked appointments. Rankings and traffic explain why enquiries move, but they are not the result.',
        'Ask reception to record "How did you find us?" for every new patient from the first day. It takes seconds and shows calls that no analytics tool will catch.',
      ],
    },
    {
      q: 'How much does dental SEO cost and how long does it take?',
      paras: [
        'WebyGrowth gives a fixed quote after a free audit, based on the number of treatments, the areas you serve and the state of your current website. Meaningful movement usually takes 3 to 6 months, and competitive treatments in large towns take longer. We do not guarantee rankings.',
        'To do some of the work in-house, start with our <a href="/blog/dental-seo-uk/">dental SEO guide</a>. If your website is slow or hard to update, see <a href="/dental-website-design/">dental website design</a>.',
      ],
    },
  ],
};
