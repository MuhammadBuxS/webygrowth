export type Sector = { name: string; text: string; href: string };
export type WhyPoint = { title: string; text: string };
export type LocationFaq = { q: string; a: string };

export type LocationPage = {
  slug: string;
  city: string;
  region: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  h1Accent: string;
  intro: string;
  /** Answer-first summary written to be quoted by search engines and AI assistants. */
  quickAnswer: string;
  localContext: string[];
  sectors: Sector[];
  areas: string[];
  whyPoints: WhyPoint[];
  faqs: LocationFaq[];
};

export const LOCATIONS: LocationPage[] = [
  {
    "slug": "web-design-london",
    "city": "London",
    "region": "Greater London",
    "metaTitle": "Web Design London | Small Business Websites",
    "metaDescription": "WebyGrowth works with London small businesses on WordPress, WooCommerce and Shopify websites built for local search. Free consultation, fixed quote.",
    "h1": "Web design for London businesses",
    "h1Accent": "built to win enquiries",
    "intro": "WebyGrowth works with London businesses to build fast, mobile-first websites with SEO structure built in from day one. We build on WordPress, WooCommerce and Shopify for trades, clinics, restaurants and online brands across the capital, from first consultation to post-launch support, with a fixed quote and no obligation.",
    "quickAnswer": "WebyGrowth is a UK web design and SEO agency that works with small businesses across London. We build WordPress, WooCommerce and Shopify websites, typically in 2-4 weeks, with SEO foundations, mobile-first design and enquiry forms included. Consultations happen by phone, email and video call, and quotes are fixed after a free consultation.",
    "localContext": [
      "London is the most crowded local search market in the UK. A roofer, cleaner or dentist is rarely up against one or two rivals; it is dozens, all chasing the same borough names. A website here needs clear service pages, area-specific content and fast loading on mobile, because the first screen is often all a searcher gives you before moving on.",
      "Searches in London are usually more specific than the city name alone. People type a service plus a borough or neighbourhood, such as Croydon, Hackney or Richmond, and Google treats those as separate local markets. One generic London page rarely covers it. Distinct, genuinely useful pages for the areas you actually serve tend to work better than a long list of place names.",
      "Expectations of design quality are high. Londoners often compare several businesses before enquiring, frequently on a phone during a commute, and they look for clear service descriptions, recent photos, visible reviews and an obvious way to get in touch. Restaurants and online brands are judged on polish as much as content, so a dated or slow site can lose the enquiry before you ever hear about it."
    ],
    "sectors": [
      {
        "name": "Roofing",
        "text": "Roofers need borough-level service pages, clear emergency and repair information and quote forms that work on a phone, so homeowners can enquire quickly.",
        "href": "/roofing-website-design/"
      },
      {
        "name": "Cleaning companies",
        "text": "Domestic and commercial cleaners need separate pages for each service, clear coverage areas and simple booking or quote forms for busy clients.",
        "href": "/cleaning-website-design/"
      },
      {
        "name": "Dental practices",
        "text": "Practices need clear treatment pages, easy appointment requests and a calm, trustworthy design that reassures new private patients.",
        "href": "/dental-website-design/"
      },
      {
        "name": "Restaurants",
        "text": "Restaurants need fast menus, booking links, up-to-date opening hours and strong photography that holds up on mobile.",
        "href": "/restaurant-website-design/"
      },
      {
        "name": "Builders",
        "text": "Builders need project galleries, service pages for extensions and refurbishments, and a straightforward way for homeowners to request a quote.",
        "href": "/builder-website-design/"
      },
      {
        "name": "Ecommerce brands",
        "text": "Online brands need fast product pages, clean checkout and SEO-ready category structure on WooCommerce or Shopify.",
        "href": "/ecommerce-website-design/"
      }
    ],
    "areas": [
      "Camden",
      "Islington",
      "Hackney",
      "Croydon",
      "Richmond",
      "Wandsworth",
      "Greenwich",
      "Westminster",
      "Lambeth",
      "Ealing",
      "Barnet",
      "Bromley",
      "Kensington and Chelsea",
      "Tower Hamlets"
    ],
    "whyPoints": [
      {
        "title": "Borough-level SEO structure",
        "text": "We plan service and area pages around how Londoners actually search, so each page earns its place instead of repeating the same text."
      },
      {
        "title": "Design that earns trust",
        "text": "Clean, modern layouts with clear calls to action meet the higher design expectations that London customers bring when they are comparing several businesses."
      },
      {
        "title": "Fast on mobile",
        "text": "Every build is mobile-first and speed-optimised against Google's Core Web Vitals thresholds, which matters when people browse on the move."
      },
      {
        "title": "Fixed quote, no obligation",
        "text": "After a free consultation you receive a fixed quote, with SEO foundations, forms, analytics, training and post-launch support all included."
      }
    ],
    "faqs": [
      {
        "q": "Do I need to meet in person to work with WebyGrowth in London?",
        "a": "No, you do not need to meet in person. WebyGrowth works with London businesses by phone, email and video call, so the consultation and the whole project fit around your working day without travel. We agree the scope, share designs for feedback and walk through the finished site with you on screen. Many owners find this quicker than arranging diaries for site meetings."
      },
      {
        "q": "How long does a website take for a London business?",
        "a": "A typical small business website for a London company takes 2-4 weeks from the agreed brief to launch, and Shopify builds usually take 3-5 weeks. Timing depends mainly on how quickly content, photos and feedback arrive and how many service or borough pages you need. Large catalogues or migrations can take longer, and your fixed quote includes a realistic timeline."
      },
      {
        "q": "How does local SEO work for a London business?",
        "a": "Local SEO in London means building pages and signals that tell Google which services you offer and which areas you cover, then supporting them with a well-kept Google Business Profile. Because competition is intense, a page per service and per genuine service area usually helps more than one London page. Meaningful ranking movement typically takes 3-6 months, and nobody can honestly guarantee a position."
      },
      {
        "q": "Can you build pages for individual London boroughs?",
        "a": "Yes. WebyGrowth can build separate pages for the boroughs and neighbourhoods you genuinely serve, such as Croydon, Hackney or Wandsworth, each with its own useful content rather than swapped place names. That helps searchers and avoids thin, duplicate pages that Google may ignore. We agree the area list with you in the consultation, based on where you actually take work."
      },
      {
        "q": "How much does a website cost for a London business?",
        "a": "WebyGrowth gives a fixed quote after a free, no-obligation consultation rather than publishing a price list. The figure depends on the number of pages, whether you need a store, bookings or quote forms, and how much content must be written. We quote the same way for businesses wherever they are in the UK, and you see the full price before work starts."
      }
    ]
  },
  {
    "slug": "web-design-manchester",
    "city": "Manchester",
    "region": "Greater Manchester",
    "metaTitle": "Web Design Manchester | Websites for Local Businesses",
    "metaDescription": "WebyGrowth works with Manchester businesses on WordPress, WooCommerce and Shopify websites with SEO built in. Free consultation and a fixed quote.",
    "h1": "Web design for Manchester businesses",
    "h1Accent": "that get found",
    "intro": "WebyGrowth works with businesses in Manchester and across Greater Manchester to build websites that turn searches into enquiries. From independent restaurants and online shops to electricians and dental practices, we build on WordPress, WooCommerce and Shopify with SEO foundations and support after launch.",
    "quickAnswer": "WebyGrowth is a UK web design and SEO agency that works with businesses across Manchester and Greater Manchester. We build WordPress, WooCommerce and Shopify websites in typically 2-4 weeks, with mobile-first design, SEO foundations and enquiry forms included. Consultations are held by phone, email and video call, with a fixed quote after a free consultation.",
    "localContext": [
      "Manchester has a strong independent streak. Neighbourhoods such as the Northern Quarter, Ancoats and Chorlton support independent shops, cafes, bars and restaurants that compete on personality as much as price. For these businesses a website has to carry that character, with real photography, a clear menu or product range and details that make a first visit easy to plan.",
      "Ecommerce and professional services have grown alongside the city's hospitality scene, so many Manchester businesses now sell online or win clients through search before ever meeting them. That raises the bar for product pages, checkout speed and clear service descriptions. A site that loads slowly on a phone or hides its contact details is easy for a competitor down the road to beat.",
      "Tradespeople in Manchester rarely work in one postcode. Electricians, builders and cleaners often serve a commuter belt reaching Stockport, Bolton, Salford, Altrincham and beyond, so one page saying Manchester is not enough. Customers tend to check that you cover their town, look at past work and expect a quick way to ask for a quote, which is what the site must make easy."
    ],
    "sectors": [
      {
        "name": "Restaurants and bars",
        "text": "Independent venues need menus that load fast, booking links, clear opening hours and photography that reflects the atmosphere of the place.",
        "href": "/restaurant-website-design/"
      },
      {
        "name": "Ecommerce",
        "text": "Independent brands need quick product pages, simple checkout and category structure that helps shoppers and search engines find stock.",
        "href": "/ecommerce-website-design/"
      },
      {
        "name": "Cleaning companies",
        "text": "Cleaners need clear service pages, coverage across Greater Manchester towns and quick quote forms for homes and offices.",
        "href": "/cleaning-website-design/"
      },
      {
        "name": "Electricians",
        "text": "Electricians need trust signals such as accreditations, clear service lists and a phone-friendly way to request a callback or quote.",
        "href": "/electrician-website-design/"
      },
      {
        "name": "Dental practices",
        "text": "Practices need clear treatment information, easy appointment requests and a reassuring design for new patients choosing between local options.",
        "href": "/dental-website-design/"
      },
      {
        "name": "Builders",
        "text": "Builders need project galleries, service pages by type of work and area pages covering the towns around Manchester.",
        "href": "/builder-website-design/"
      }
    ],
    "areas": [
      "Northern Quarter",
      "Ancoats",
      "Chorlton",
      "Didsbury",
      "Salford",
      "Stockport",
      "Altrincham",
      "Sale",
      "Bolton",
      "Bury",
      "Oldham",
      "Rochdale",
      "Trafford",
      "Wigan"
    ],
    "whyPoints": [
      {
        "title": "Built for independents",
        "text": "We design sites that carry the personality of independent shops, cafes and practices, rather than generic templates that look like everyone else."
      },
      {
        "title": "Covers the wider area",
        "text": "Area pages for towns across Greater Manchester help trades and service businesses show up in the places where their customers actually search."
      },
      {
        "title": "Ecommerce done properly",
        "text": "WooCommerce and Shopify builds with fast product pages, clear checkout and SEO-ready categories, plus store migrations when you outgrow a platform."
      },
      {
        "title": "Support after launch",
        "text": "Training and post-launch support are included, so you can update your own content with confidence and get help when something needs changing."
      }
    ],
    "faqs": [
      {
        "q": "Does WebyGrowth have an office in Manchester?",
        "a": "WebyGrowth works with businesses across Manchester and Greater Manchester but does not run a Manchester office. Everything is handled by phone, email and video call, from the free consultation to design reviews and launch. That keeps projects moving without anyone travelling, and it means we can work with businesses in Salford, Stockport or Bolton in exactly the same way."
      },
      {
        "q": "What can a Manchester independent shop or restaurant expect from you?",
        "a": "You can expect a website that reflects your venue or brand, built mobile-first with fast loading, clear opening hours and booking or checkout set up properly. WebyGrowth plans the structure around what customers search for, then designs pages that feel like your business. Training is included, so you can update menus, products and offers yourself after launch."
      },
      {
        "q": "How long will a Manchester business website take?",
        "a": "A small business website usually takes 2-4 weeks from agreed brief to launch, and a Shopify store typically takes 3-5 weeks. The main variable is how quickly you can supply photos, text and feedback. If you are moving an existing shop between platforms, we assess the catalogue first and give a realistic timeline in your fixed quote."
      },
      {
        "q": "How do I rank for towns around Manchester, not just the city?",
        "a": "You rank for surrounding towns by giving each one a genuinely useful page, rather than repeating the same text with a different name. WebyGrowth plans area pages for places you really serve, such as Stockport or Altrincham, and links them to your service pages and Google Business Profile. Meaningful movement typically takes 3-6 months, and results cannot be guaranteed."
      },
      {
        "q": "How is pricing worked out for a Manchester website?",
        "a": "WebyGrowth provides a fixed quote after a free consultation, so you know the full cost before any work begins. There is no published price list because projects differ: a five-page restaurant site is very different from a store with hundreds of products. The quote covers SEO foundations, forms, analytics, training and post-launch support. You see it before committing."
      }
    ]
  },
  {
    "slug": "web-design-birmingham",
    "city": "Birmingham",
    "region": "West Midlands",
    "metaTitle": "Web Design Birmingham | Websites for Trades and Services",
    "metaDescription": "WebyGrowth works with Birmingham and West Midlands businesses on fast, SEO-ready WordPress and ecommerce websites. Free consultation, fixed quote.",
    "h1": "Web design for Birmingham businesses",
    "h1Accent": "that win local work",
    "intro": "WebyGrowth works with businesses in Birmingham and across the West Midlands to build practical, fast websites that bring in enquiries. We focus on trades, service companies, restaurants and dental practices, building on WordPress and WooCommerce with SEO structure included from the start and support after launch.",
    "quickAnswer": "WebyGrowth is a UK web design and SEO agency that works with businesses in Birmingham and across the West Midlands. We build WordPress, WooCommerce and Shopify websites, typically in 2-4 weeks, with SEO foundations, mobile-first design and enquiry forms included. Consultations happen by phone, email and video call, and quotes are fixed after a free consultation.",
    "localContext": [
      "Birmingham has a long manufacturing and trades heritage, and that shows in the number of builders, roofers, plumbers and other contractors working across the city. Many are established, referral-driven firms whose reputation is strong offline but whose websites have not kept pace. A modern site that shows past work and makes quoting easy often converts that reputation into new enquiries.",
      "The city's service economy is large and varied, covering restaurants, dental practices, cleaning firms and professional services spread across very different neighbourhoods. Customers in Birmingham search by area, so a search for a plumber in Sutton Coldfield differs from one in Moseley or Solihull. Pages written for the districts you genuinely cover help you appear for those local searches.",
      "Birmingham trades rarely stay inside the city boundary. Work comes from suburbs and neighbouring towns such as Walsall, Dudley, Wolverhampton and Solihull, so firms need to show clearly where they operate. Homeowners tend to check for local reviews, evidence of finished jobs and a straightforward way to ask for a quote, and they usually do it on a phone."
    ],
    "sectors": [
      {
        "name": "Builders",
        "text": "Builders need project galleries, service pages for extensions and renovations and area pages covering Birmingham suburbs and nearby towns.",
        "href": "/builder-website-design/"
      },
      {
        "name": "Roofing",
        "text": "Roofers need clear repair and replacement pages, proof of completed work and quick quote forms for homeowners across the West Midlands.",
        "href": "/roofing-website-design/"
      },
      {
        "name": "Plumbers",
        "text": "Plumbers need prominent contact details, clear emergency and boiler service information and area pages for the districts they cover.",
        "href": "/plumber-website-design/"
      },
      {
        "name": "Cleaning companies",
        "text": "Cleaners need distinct pages for domestic, commercial and specialist work, plus coverage details that make quoting simple.",
        "href": "/cleaning-website-design/"
      },
      {
        "name": "Restaurants",
        "text": "Restaurants need menus that load quickly, clear booking options and photography that suits the neighbourhood and cuisine.",
        "href": "/restaurant-website-design/"
      },
      {
        "name": "Dental practices",
        "text": "Practices need clear treatment pages, easy appointment requests and a reassuring design for new patients across the city.",
        "href": "/dental-website-design/"
      }
    ],
    "areas": [
      "Edgbaston",
      "Moseley",
      "Sutton Coldfield",
      "Solihull",
      "Harborne",
      "Digbeth",
      "Jewellery Quarter",
      "Erdington",
      "Kings Heath",
      "Walsall",
      "Dudley",
      "Wolverhampton",
      "West Bromwich",
      "Coventry"
    ],
    "whyPoints": [
      {
        "title": "Practical, trade-ready sites",
        "text": "Sites built around quote requests, service lists and finished-job galleries, because that is what most Birmingham homeowners look for before calling."
      },
      {
        "title": "Suburb and town coverage",
        "text": "We plan area pages for the districts and West Midlands towns you actually serve, giving each page content that is genuinely useful."
      },
      {
        "title": "Modernising established firms",
        "text": "If your reputation is stronger than your website, we rebuild it with clean design, speed and structure that reflects the quality of your work."
      },
      {
        "title": "Clear fixed pricing",
        "text": "A free consultation leads to a fixed quote covering SEO foundations, forms, analytics, training and post-launch support, with no surprises."
      }
    ],
    "faqs": [
      {
        "q": "Do you need to visit my Birmingham business?",
        "a": "No visit is needed. WebyGrowth works with Birmingham and West Midlands businesses by phone, email and video call, from the first consultation through to launch. You can send photos and project examples digitally, and we review designs with you on screen. That keeps things efficient for owners who are out on jobs or serving customers all day."
      },
      {
        "q": "Can a website help a trades business that already gets work by referral?",
        "a": "Yes, because referrals usually check you online before ringing. A clear website with finished-job photos, service details and a simple quote form turns a recommendation into an enquiry, and it also lets you appear for searches from people who have no personal referral. WebyGrowth builds trade sites around exactly that behaviour, with SEO foundations from day one."
      },
      {
        "q": "How long does a trades or service website take in Birmingham?",
        "a": "A typical small business website takes 2-4 weeks from agreed brief to launch. Trades sites are often at the quicker end because the structure is clear: services, areas, gallery and quote form. The main delay is usually gathering photos and text. Your fixed quote, issued after a free consultation, includes a timeline based on what the project needs."
      },
      {
        "q": "How do I show up for areas like Solihull or Sutton Coldfield?",
        "a": "You show up by giving each area you genuinely serve a useful page, linked to the relevant service and supported by your Google Business Profile. WebyGrowth plans these pages carefully so each has distinct content instead of repeated text. Local SEO is gradual: meaningful ranking movement typically takes 3-6 months, and no honest agency can promise a specific position."
      },
      {
        "q": "What does a Birmingham website cost?",
        "a": "WebyGrowth gives a fixed quote after a free, no-obligation consultation, rather than a published price list. The cost depends on pages, features such as booking or ecommerce, and how much writing is needed. You see the full figure up front, and it includes SEO foundations, mobile-first design, speed optimisation, analytics, training and post-launch support. Nothing is hidden."
      }
    ]
  },
  {
    "slug": "web-design-leeds",
    "city": "Leeds",
    "region": "West Yorkshire",
    "metaTitle": "Web Design Leeds | Websites for Local Businesses",
    "metaDescription": "WebyGrowth works with Leeds and West Yorkshire businesses on SEO-ready WordPress and ecommerce websites. Free consultation and a fixed quote.",
    "h1": "Web design for Leeds businesses",
    "h1Accent": "that bring in enquiries",
    "intro": "WebyGrowth works with businesses in Leeds and across West Yorkshire to build clear, fast websites that turn local searches into enquiries. We build on WordPress, WooCommerce and Shopify for professional services, dental practices, trades, restaurants and online shops, with SEO structure and post-launch support included.",
    "quickAnswer": "WebyGrowth is a UK web design and SEO agency that works with businesses in Leeds and across West Yorkshire. We build WordPress, WooCommerce and Shopify websites, typically in 2-4 weeks, with SEO foundations, mobile-first design and enquiry forms included. Consultations happen by phone, email and video call, with a fixed quote after a free consultation.",
    "localContext": [
      "Leeds is a major professional services and retail centre for Yorkshire, and many firms here sell on credibility. Accountants, solicitors, consultants and clinics are chosen after prospective clients have checked several sites, so clear service pages, named expertise and straightforward contact options matter. A site that looks vague or out of date can quietly lose work to a competitor that explains itself better.",
      "Hospitality in Leeds has grown steadily, from city-centre restaurants to neighbourhood venues in places like Headingley, Chapel Allerton and Roundhay. Diners often decide on a phone, scanning menus, photos and booking options in a few seconds. Venues benefit from fast pages, current menus and clear opening hours, while online shops in the city need the same speed and clarity at checkout.",
      "Leeds is also a base for trades and cleaning firms working across a wide area, from Horsforth and Otley to Wakefield, Harrogate and Bradford. Customers want to see that you cover their town, read recent reviews and request a quote without fuss. Separate, useful pages for each area give those searchers a reason to choose you and help search engines understand your coverage."
    ],
    "sectors": [
      {
        "name": "Dental practices",
        "text": "Practices need clear treatment pages, easy appointment requests and a reassuring design that helps new patients choose between local options.",
        "href": "/dental-website-design/"
      },
      {
        "name": "Professional services",
        "text": "Accountants, solicitors and consultants need credibility-led pages, clear service explanations and easy ways to book a call.",
        "href": "/wordpress-website-design/"
      },
      {
        "name": "Cleaning companies",
        "text": "Cleaners need clear service pages, coverage across Leeds and nearby towns and quick quote forms for homes and offices.",
        "href": "/cleaning-website-design/"
      },
      {
        "name": "Roofing",
        "text": "Roofers need repair and replacement pages, finished-job photos and area pages covering the towns around Leeds.",
        "href": "/roofing-website-design/"
      },
      {
        "name": "Restaurants",
        "text": "Restaurants need fast menus, booking links and strong photography that works for diners browsing on their phones.",
        "href": "/restaurant-website-design/"
      },
      {
        "name": "Ecommerce",
        "text": "Online shops need quick product pages, simple checkout and SEO-ready categories on WooCommerce or Shopify.",
        "href": "/ecommerce-website-design/"
      }
    ],
    "areas": [
      "Headingley",
      "Chapel Allerton",
      "Roundhay",
      "Horsforth",
      "Otley",
      "Morley",
      "Pudsey",
      "Wetherby",
      "Harrogate",
      "Wakefield",
      "Bradford",
      "Kirkstall",
      "Adel",
      "Garforth"
    ],
    "whyPoints": [
      {
        "title": "Design that builds trust",
        "text": "Professional firms and clinics get layouts that explain services clearly, show named expertise and build trust before the first conversation takes place."
      },
      {
        "title": "Coverage across West Yorkshire",
        "text": "Area pages for towns across West Yorkshire help trades and cleaners appear where their customers search, without thin, repeated text."
      },
      {
        "title": "Fast and mobile first",
        "text": "Every site is built mobile-first and optimised against Core Web Vitals, which suits diners and shoppers browsing on their phones."
      },
      {
        "title": "Support after launch",
        "text": "Training and ongoing support are included, so you can keep content current and ask for help whenever something needs changing."
      }
    ],
    "faqs": [
      {
        "q": "Is WebyGrowth based in Leeds?",
        "a": "WebyGrowth works with businesses in Leeds and across West Yorkshire but does not have a Leeds office. Consultations, design reviews and launch checks all happen by phone, email and video call. This keeps projects simple to schedule around a working day, and it means we work the same way with a firm in Wakefield as with one in the city centre."
      },
      {
        "q": "Can you build a website for a professional services firm in Leeds?",
        "a": "Yes. WebyGrowth builds WordPress sites for accountants, consultants and similar firms, focused on clear service pages, named expertise and easy contact routes. Clients usually research several firms first, so the site needs to explain what you do plainly and look credible. We plan the structure around the searches your clients actually make, then design to match."
      },
      {
        "q": "How long does a Leeds business website take?",
        "a": "A typical small business website takes 2-4 weeks from agreed brief to launch, and Shopify stores usually take 3-5 weeks. Progress depends mostly on how quickly content and feedback arrive. If you have a large service list or many locations, we say so in the consultation and build that into the timeline stated on your fixed quote."
      },
      {
        "q": "How does local SEO work for Leeds and Yorkshire towns?",
        "a": "Local SEO for Leeds means giving Google clear signals about your services and the towns you cover, through useful service pages, area pages and a maintained Google Business Profile. If you serve Harrogate, Wakefield or Otley as well, each needs its own page with distinct content. Meaningful movement typically takes 3-6 months, and rankings can never be guaranteed."
      },
      {
        "q": "How do you price websites for Leeds businesses?",
        "a": "WebyGrowth gives a fixed quote after a free consultation, not a published price list. A single-location practice site and a multi-service firm with a shop attached need very different work, so the quote reflects your actual pages and features. It includes SEO foundations, mobile-first design, forms, analytics, training and post-launch support, and you see it before committing."
      }
    ]
  },
  {
    "slug": "web-design-bristol",
    "city": "Bristol",
    "region": "South West",
    "metaTitle": "Web Design Bristol | Websites for Independent Businesses",
    "metaDescription": "WebyGrowth works with Bristol and South West businesses on WordPress, WooCommerce and Shopify websites with SEO built in. Free consultation.",
    "h1": "Web design for Bristol businesses",
    "h1Accent": "with real character",
    "intro": "WebyGrowth works with businesses in Bristol and across the South West to build websites that reflect what makes them different. From independent restaurants and salons to builders, cleaners and online brands, we build on WordPress, WooCommerce and Shopify with SEO structure included and support after launch.",
    "quickAnswer": "WebyGrowth is a UK web design and SEO agency that works with businesses in Bristol and across the South West. We build WordPress, WooCommerce and Shopify websites, typically in 2-4 weeks, with SEO foundations, mobile-first design and enquiry forms included. Consultations happen by phone, email and video call, and quotes are fixed after a free consultation.",
    "localContext": [
      "Bristol has a distinctive independent and creative business culture. Cafes, restaurants, studios and small brands in areas such as Stokes Croft, Southville and Clifton rely on identity as much as location. A generic template undersells them. The site needs to show the personality customers already like, with real photography and honest descriptions, while still being quick and easy to use on a phone.",
      "Many Bristol customers care about how a business operates, from sourcing and packaging to local employment and environmental practices. If that matters to your brand, say so plainly on the site rather than burying it. Online brands in particular benefit from clear product information, straightforward delivery and returns details, and a checkout that does not get in the way of a considered purchase.",
      "Trades, cleaning firms and salons in Bristol often work beyond the city, into Bath, Keynsham, Portishead, Clevedon and South Gloucestershire. Customers tend to check coverage, read reviews and look for finished work before they enquire. Separate pages for the places you really serve, plus a well-kept Google Business Profile, help you appear for those local searches and make enquiring simple."
    ],
    "sectors": [
      {
        "name": "Restaurants and cafes",
        "text": "Independent venues need menus that load fast, clear booking options and photography that captures the atmosphere on a phone screen.",
        "href": "/restaurant-website-design/"
      },
      {
        "name": "Ecommerce",
        "text": "Independent and sustainability-minded brands need clear product information, simple checkout and delivery details that build confidence.",
        "href": "/ecommerce-website-design/"
      },
      {
        "name": "Cleaning companies",
        "text": "Cleaners need clear service pages, coverage across Bristol and nearby towns and simple quote forms for homes and offices.",
        "href": "/cleaning-website-design/"
      },
      {
        "name": "Builders",
        "text": "Builders need project galleries, service pages for extensions and renovations and area pages for Bristol and surrounding towns.",
        "href": "/builder-website-design/"
      },
      {
        "name": "Beauty salons",
        "text": "Salons need clear treatment menus, easy booking requests and imagery that conveys the feel of the space.",
        "href": "/beauty-salon-website-design/"
      },
      {
        "name": "Roofing",
        "text": "Roofers need repair and replacement pages, finished-job photos and clear coverage across Bristol and the South West.",
        "href": "/roofing-website-design/"
      }
    ],
    "areas": [
      "Clifton",
      "Redland",
      "Bedminster",
      "Southville",
      "Stokes Croft",
      "Montpelier",
      "Easton",
      "Filton",
      "Henleaze",
      "Keynsham",
      "Portishead",
      "Clevedon",
      "Thornbury",
      "Bath"
    ],
    "whyPoints": [
      {
        "title": "Sites with personality",
        "text": "We design around your brand rather than a stock layout, so independent businesses look like themselves and stand out from chains."
      },
      {
        "title": "Honest, clear messaging",
        "text": "We help you present sourcing, values and everyday practices plainly and honestly, which suits customers who check how a business operates."
      },
      {
        "title": "South West coverage",
        "text": "Area pages for the towns around Bristol help trades and service firms appear in searches well beyond the city itself."
      },
      {
        "title": "Training and support",
        "text": "Training and post-launch support are included, so you can keep menus, products and offers up to date without relying on anyone."
      }
    ],
    "faqs": [
      {
        "q": "Do you have a Bristol studio I can visit?",
        "a": "WebyGrowth works with Bristol and South West businesses but does not have a Bristol studio or office. Consultations, design reviews and launch walkthroughs take place by phone, email and video call. Most clients find this easier than travelling, and it keeps the process quick whether you are in Clifton, Bedminster or a town further out."
      },
      {
        "q": "Can you help a small independent brand stand out in Bristol?",
        "a": "Yes. WebyGrowth designs websites around your own brand rather than a generic template, using your photography, tone and values. For independent brands this matters because customers often choose on character. We combine that with SEO structure and fast mobile performance, so the site both looks distinctive and gets found by people searching for what you offer."
      },
      {
        "q": "How long does a Bristol business website take?",
        "a": "A typical small business website takes 2-4 weeks from agreed brief to launch, and a Shopify build usually takes 3-5 weeks. Most delays come from waiting on photography and written content, so we advise on preparing these early. Your fixed quote, given after a free consultation, includes a timeline suited to the size of your project."
      },
      {
        "q": "How can my Bristol business appear in searches for nearby towns?",
        "a": "You appear by creating useful pages for the towns you genuinely serve, such as Keynsham or Portishead, and linking them to your services and Google Business Profile. WebyGrowth plans each page with distinct content so it is not a copy of the Bristol page. Local SEO is gradual, with meaningful movement typically taking 3-6 months and no guaranteed results."
      },
      {
        "q": "What will a Bristol website cost?",
        "a": "WebyGrowth gives a fixed quote after a free, no-obligation consultation, not a published price list. A salon booking site and an online shop with a large catalogue need very different work, so the quote reflects your needs. It includes SEO foundations, mobile-first design, forms, analytics, training and post-launch support, and you see it before committing to anything."
      }
    ]
  },
  {
    "slug": "web-design-kent",
    "city": "Kent",
    "region": "South East",
    "metaTitle": "Web Design Kent | Websites for Local Businesses",
    "metaDescription": "WebyGrowth works with businesses across Kent on WordPress, WooCommerce and Shopify websites built for local search. Free consultation, fixed quote.",
    "h1": "Web design for Kent businesses",
    "h1Accent": "serving several towns",
    "intro": "WebyGrowth works with businesses across Kent, from commuter towns to the coast, to build websites that help customers in several towns find and contact them. We build on WordPress, WooCommerce and Shopify for trades, cleaners, restaurants and clinics, with SEO structure included and support after launch.",
    "quickAnswer": "WebyGrowth is a UK web design and SEO agency that works with businesses across Kent. We build WordPress, WooCommerce and Shopify websites, typically in 2-4 weeks, with SEO foundations, mobile-first design and enquiry forms included. Consultations happen by phone, email and video call, and quotes are fixed after a free consultation.",
    "localContext": [
      "Kent is a county rather than a single city, so most businesses serve several towns at once. A builder based near Maidstone may take work in Tonbridge, Sevenoaks and Ashford, while a cleaner in Canterbury might cover the surrounding villages. A single page naming one town does not reflect that, so the site needs a clear structure of services and genuinely distinct area pages.",
      "Commuter towns such as Sevenoaks, Tunbridge Wells and Dartford have steady demand for home improvement, from extensions and roofing to cleaning and maintenance. Homeowners often research before ringing, checking reviews, previous projects and whether you cover their address. A website that answers those questions quickly and offers an easy quote request can set you apart from firms with little online presence.",
      "The Kent coast brings a different pattern. Margate, Whitstable, Folkestone and Deal have hospitality businesses that depend on visitors as well as locals, and menus, opening hours and booking options need to be current and quick on a phone. Seasonal demand also means a good website works when you are too busy to answer every call."
    ],
    "sectors": [
      {
        "name": "Roofing",
        "text": "Roofers need repair and replacement pages, finished-job photos and clear coverage across Kent towns, with quote forms that work on a phone.",
        "href": "/roofing-website-design/"
      },
      {
        "name": "Builders",
        "text": "Builders need project galleries, extension and renovation pages and area pages for the several towns they take work in.",
        "href": "/builder-website-design/"
      },
      {
        "name": "Cleaning companies",
        "text": "Cleaners need clear service pages, coverage details for each town and simple quote forms for homes and businesses.",
        "href": "/cleaning-website-design/"
      },
      {
        "name": "Restaurants",
        "text": "Coastal and town restaurants need current menus, booking options and clear opening hours that suit both locals and visitors.",
        "href": "/restaurant-website-design/"
      },
      {
        "name": "Dental practices",
        "text": "Practices need clear treatment pages, easy appointment requests and a reassuring design for patients choosing locally.",
        "href": "/dental-website-design/"
      },
      {
        "name": "Window cleaning",
        "text": "Window cleaners need clear round and coverage information, simple price enquiries and pages for each town they serve.",
        "href": "/window-cleaning-website-design/"
      }
    ],
    "areas": [
      "Canterbury",
      "Maidstone",
      "Ashford",
      "Tunbridge Wells",
      "Sevenoaks",
      "Dartford",
      "Medway",
      "Margate",
      "Whitstable",
      "Folkestone",
      "Dover",
      "Faversham",
      "Tonbridge",
      "Sittingbourne"
    ],
    "whyPoints": [
      {
        "title": "Built for multi-town coverage",
        "text": "We structure sites with service pages and distinct area pages, so firms covering several Kent towns are found in each one."
      },
      {
        "title": "Home improvement focus",
        "text": "Layouts for roofers, builders and cleaners put galleries, services and quote forms front and centre for homeowners who are comparing several firms."
      },
      {
        "title": "Coast and town hospitality",
        "text": "Fast menus, current opening hours and booking links help restaurants serve local regulars and seasonal visitors alike, on any device."
      },
      {
        "title": "Fixed quote, ongoing help",
        "text": "A free consultation leads to a fixed quote, with training and post-launch support included once the site is live, so nothing is left to chance."
      }
    ],
    "faqs": [
      {
        "q": "Do you have an office in Kent?",
        "a": "WebyGrowth works with businesses across Kent but does not have a Kent office. Consultations, design reviews and launch checks take place by phone, email and video call, which suits owners who are out on jobs or running a venue. The process is identical whether your business is in Canterbury, Dartford or on the coast. Nothing changes between towns."
      },
      {
        "q": "How should a Kent business with customers in several towns set up its website?",
        "a": "Set it up with clear service pages plus a separate, genuinely useful page for each town you serve, rather than one page listing every place name. WebyGrowth plans this structure at the start, so Maidstone, Ashford or Sevenoaks customers each find relevant content. It helps visitors and avoids thin duplicate pages that search engines tend to ignore."
      },
      {
        "q": "How long does a website take for a Kent trades business?",
        "a": "A typical small business website takes 2-4 weeks from agreed brief to launch. Trades sites are often straightforward in structure, covering services, areas, a gallery and a quote form, so progress mostly depends on how quickly photos and text arrive. Your fixed quote, issued after a free consultation, states the timeline for your specific project."
      },
      {
        "q": "How does local SEO work across Kent?",
        "a": "Local SEO in Kent means showing Google which services you offer and which towns you cover, using service pages, area pages and a well-maintained Google Business Profile. Because county-wide searches are split by town, covering the places you genuinely serve matters. Meaningful ranking movement typically takes 3-6 months, and WebyGrowth cannot promise a particular position."
      },
      {
        "q": "What does a Kent business website cost?",
        "a": "WebyGrowth gives a fixed quote after a free, no-obligation consultation rather than a published price list. A window cleaner's site and a restaurant with online booking need different work, so the quote reflects your pages and features. It includes SEO foundations, mobile-first design, forms, analytics, training and post-launch support, and you see the full figure before starting."
      }
    ]
  },
  {
    "slug": "web-design-edinburgh",
    "city": "Edinburgh",
    "region": "Scotland",
    "metaTitle": "Web Design Edinburgh | Websites for Local Businesses",
    "metaDescription": "WebyGrowth works with Edinburgh businesses on fast WordPress, WooCommerce and Shopify websites built for local search. Free consultation and a fixed quote.",
    "h1": "Web design for Edinburgh businesses",
    "h1Accent": "built for festival season and beyond",
    "intro": "WebyGrowth works with businesses across Edinburgh to build quick, mobile-first websites with SEO structure included from the start. From Leith restaurants to Morningside dental practices and online brands, we handle strategy, design, build and post-launch support, with a free consultation and a fixed quote before any commitment.",
    "quickAnswer": "WebyGrowth is a UK web design and SEO agency that works with businesses across Edinburgh and the Lothians. We build WordPress, WooCommerce and Shopify sites, usually in 2-4 weeks, with SEO foundations, mobile-first layouts and enquiry forms included. Consultations take place by phone, email and video call, and every quote is fixed after a free consultation.",
    "localContext": [
      "Edinburgh's economy leans heavily on visitors, and that shapes how local websites need to behave. Restaurants, bars, salons and guesthouses see demand rise sharply around the festivals and summer months, then settle again. A site that loads quickly, shows current opening hours and makes booking or enquiring obvious is far better placed to catch those peaks than a dated one.",
      "Many Edinburgh searches are tied to a neighbourhood rather than the whole city. People look for a dentist in Morningside, a bar in Leith or a cleaner in Stockbridge, and Google reads each as its own local picture. Pages written for the areas you genuinely serve, with useful detail rather than swapped place names, give your business a clearer chance of appearing.",
      "Customers here tend to research before they commit, comparing reviews, photos and prices across several tabs. Alongside tourism sit professional services, technology firms and tradespeople working on older, often listed, buildings. Each needs a site that explains what they do plainly, shows real work and makes the next step, whether a booking, a quote or a call, easy to take."
    ],
    "sectors": [
      {
        "name": "Restaurants",
        "text": "Edinburgh restaurants and bars need quick menus, booking links, accurate opening hours and photography that holds up on a phone, especially when visitors search on the move.",
        "href": "/restaurant-website-design/"
      },
      {
        "name": "Beauty salons",
        "text": "Salons need clear treatment lists, easy online booking requests and a polished look that matches the experience clients expect in the room.",
        "href": "/beauty-salon-website-design/"
      },
      {
        "name": "Builders",
        "text": "Builders working on period and traditional properties need project galleries, clear service pages and a simple quote form that suits careful, well-researched enquiries.",
        "href": "/builder-website-design/"
      },
      {
        "name": "Dental practices",
        "text": "Practices need clear treatment pages, straightforward appointment requests and a calm design that reassures new private patients before they get in touch.",
        "href": "/dental-website-design/"
      },
      {
        "name": "Ecommerce brands",
        "text": "Edinburgh makers and online brands need fast product pages, a smooth checkout and sensible category structure on WooCommerce or Shopify.",
        "href": "/ecommerce-website-design/"
      },
      {
        "name": "Cleaning companies",
        "text": "Domestic, commercial and holiday-let cleaners need separate service pages, clear coverage areas and simple quote or booking forms.",
        "href": "/cleaning-website-design/"
      }
    ],
    "areas": [
      "Leith",
      "Stockbridge",
      "Morningside",
      "Newington",
      "Marchmont",
      "New Town",
      "Old Town",
      "Portobello",
      "Corstorphine",
      "Murrayfield",
      "Bruntsfield",
      "Gorgie",
      "Musselburgh",
      "Dalkeith"
    ],
    "whyPoints": [
      {
        "title": "Neighbourhood-aware SEO",
        "text": "We plan service and area pages around how people in Edinburgh really search, from Leith to Morningside, so each page has its own purpose."
      },
      {
        "title": "Ready for seasonal peaks",
        "text": "Fast, mobile-first builds with clear booking and enquiry routes help your site cope when festival and summer demand arrives."
      },
      {
        "title": "Design that supports careful buyers",
        "text": "Clear layouts, real photography and visible proof points suit customers who compare several businesses before choosing one."
      },
      {
        "title": "Fixed quote, ongoing support",
        "text": "After a free consultation you get a fixed quote covering SEO foundations, forms, analytics, training and post-launch support."
      }
    ],
    "faqs": [
      {
        "q": "Can you build my Edinburgh website without us meeting?",
        "a": "Yes. WebyGrowth works with Edinburgh businesses entirely by phone, email and video call, so there is no need to travel or find a meeting room. We agree the brief, share designs for feedback and walk you through the finished site on screen. Most owners find it easier to fit around service, shifts and busy periods than a series of in-person meetings."
      },
      {
        "q": "How long will my Edinburgh business website take?",
        "a": "Most small business websites take 2-4 weeks from the agreed brief to launch, and Shopify stores usually take 3-5 weeks. The main factors are how quickly you supply photos, text and feedback, and how many pages you need. If you want the site live before a busy season, tell us at the start and we will plan the timeline around it."
      },
      {
        "q": "How does local SEO work for an Edinburgh business?",
        "a": "Local SEO means building clear service and area pages, keeping your Google Business Profile accurate and making sure your details are consistent online. In Edinburgh, searches often include a neighbourhood such as Leith or Stockbridge, so area-focused pages help where you genuinely work. Meaningful ranking movement typically takes 3-6 months, and no one can honestly guarantee a specific position."
      },
      {
        "q": "What does a website cost for an Edinburgh business?",
        "a": "WebyGrowth does not publish a price list. After a free, no-obligation consultation you receive a fixed quote, so you know the full cost before work begins. The figure depends on page count, whether you need online sales, bookings or quote forms, and how much content must be written. Edinburgh businesses are quoted exactly as they would be anywhere else in the UK."
      },
      {
        "q": "Do you cover Edinburgh's surrounding towns as well?",
        "a": "Yes. WebyGrowth works with businesses across Edinburgh and the surrounding area, including Musselburgh, Dalkeith and the wider Lothians. If you serve several towns, we can build a separate, useful page for each place you really cover rather than one thin list. We agree the areas with you in the consultation, based on where you take work."
      }
    ]
  },
  {
    "slug": "web-design-glasgow",
    "city": "Glasgow",
    "region": "Scotland",
    "metaTitle": "Web Design Glasgow | Websites for Local Businesses",
    "metaDescription": "WebyGrowth works with Glasgow trades, retailers and online brands on fast WordPress, WooCommerce and Shopify sites built for local search. Fixed quotes.",
    "h1": "Web design for Glasgow businesses",
    "h1Accent": "built to win work across the city",
    "intro": "WebyGrowth works with businesses across Glasgow and the surrounding area to build fast, mobile-first websites with SEO structure built in from day one. We build on WordPress, WooCommerce and Shopify for roofers, builders, plumbers, restaurants and online brands, with a free consultation and a fixed quote before you commit to anything.",
    "quickAnswer": "WebyGrowth is a UK web design and SEO agency that works with businesses across Glasgow and the west of Scotland. We build WordPress, WooCommerce and Shopify websites, typically in 2-4 weeks, with SEO foundations, mobile-first design and enquiry forms included. Consultations happen by phone, email and video call, and quotes are fixed after a free consultation.",
    "localContext": [
      "Glasgow is Scotland's largest commercial centre, and its trades and home-improvement market spreads across a wide urban area. Roofers, builders, plumbers and cleaners often take work in many districts, not just one postcode. A website for them needs to make that coverage clear, with service pages that explain what is offered and where, rather than a single page trying to do everything.",
      "Search behaviour here is often district-based. People look for a plumber in the West End, a roofer in the Southside or a builder in Giffnock, and Google treats each as its own local market. Genuinely useful pages for the areas you serve, written with real detail, tend to work better than a long list of place names pasted into a footer.",
      "Glasgow also has a strong independent retail and hospitality scene, along with growing online brands. Customers compare options quickly, usually on a phone, so speed and clarity matter. Scotland has its own planning and building standards systems, which trades businesses may want to reflect in their service descriptions, and we can build those explanations into the right pages."
    ],
    "sectors": [
      {
        "name": "Roofing",
        "text": "Roofers need district-level service pages, clear repair and emergency information and quote forms that work on a phone, so homeowners can enquire quickly.",
        "href": "/roofing-website-design/"
      },
      {
        "name": "Builders",
        "text": "Builders need project galleries, pages for extensions and refurbishments, and a simple way for homeowners across several districts to request a quote.",
        "href": "/builder-website-design/"
      },
      {
        "name": "Plumbing",
        "text": "Plumbers need clear service pages, visible contact options and coverage information that shows which parts of the city and surrounding area they reach.",
        "href": "/plumber-website-design/"
      },
      {
        "name": "Cleaning companies",
        "text": "Domestic and commercial cleaners need separate pages for each service, clear coverage areas and quick quote or booking forms.",
        "href": "/cleaning-website-design/"
      },
      {
        "name": "Restaurants",
        "text": "Restaurants and bars need fast menus, booking links, accurate opening hours and strong photography that holds up on mobile.",
        "href": "/restaurant-website-design/"
      },
      {
        "name": "Ecommerce brands",
        "text": "Glasgow online brands need quick product pages, a clean checkout and SEO-ready category structure on WooCommerce or Shopify.",
        "href": "/ecommerce-website-design/"
      }
    ],
    "areas": [
      "West End",
      "Southside",
      "Merchant City",
      "Finnieston",
      "Partick",
      "Shawlands",
      "Pollokshields",
      "Dennistoun",
      "Giffnock",
      "Bearsden",
      "Paisley",
      "Clydebank",
      "East Kilbride",
      "Hamilton"
    ],
    "whyPoints": [
      {
        "title": "Built for multi-district coverage",
        "text": "We structure service and area pages so businesses working across many parts of Glasgow can show exactly where they operate."
      },
      {
        "title": "Clear, quote-ready layouts",
        "text": "Straightforward pages and phone-friendly forms make it easy for homeowners and customers to get in touch without hunting for details."
      },
      {
        "title": "Fast on mobile",
        "text": "Every build is mobile-first and speed-optimised against Google's Core Web Vitals thresholds, which matters for people searching on the move."
      },
      {
        "title": "Fixed quote, no obligation",
        "text": "After a free consultation you receive a fixed quote, with SEO foundations, forms, analytics, training and post-launch support all included."
      }
    ],
    "faqs": [
      {
        "q": "Do I have to meet you to get a website for my Glasgow business?",
        "a": "No. WebyGrowth works with Glasgow businesses by phone, email and video call, so you can run the project around site visits, shifts and customers. We agree the scope, share designs for feedback and talk you through the finished website on screen. There is no travel and no need to block out a day for meetings."
      },
      {
        "q": "How long does a Glasgow business website usually take?",
        "a": "A typical small business website takes 2-4 weeks from the agreed brief to launch, while Shopify stores usually take 3-5 weeks. Timing depends mostly on how quickly photos, text and feedback arrive and how many service or district pages you need. Your fixed quote includes a realistic timeline, so you know what to expect before work begins."
      },
      {
        "q": "What does local SEO involve for a Glasgow trades business?",
        "a": "It means clear pages for each service, pages for the districts you genuinely cover and a well-kept Google Business Profile with consistent details. Because Glasgow customers often search by district, such as the West End or Southside, area pages can help. Meaningful ranking movement typically takes 3-6 months, and nobody can honestly promise a particular position."
      },
      {
        "q": "How much will a website cost for my Glasgow company?",
        "a": "WebyGrowth gives a fixed quote after a free, no-obligation consultation rather than publishing a price list. The cost depends on the number of pages, whether you need a store, bookings or quote forms and how much content needs writing. You see the full figure before work starts, and there are no surprise extras added along the way."
      },
      {
        "q": "Can you cover towns around Glasgow as well as the city itself?",
        "a": "Yes. WebyGrowth works with businesses across Glasgow and nearby towns such as Paisley, Clydebank, East Kilbride and Hamilton. If you take work in several of them, we can build a separate, useful page for each area you really serve instead of one thin list. We agree the coverage list with you during the free consultation, based on where you really take work."
      }
    ]
  }
];
