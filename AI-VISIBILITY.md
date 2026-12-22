# Getting WebyGrowth suggested by AI assistants

When someone asks ChatGPT, Copilot, Perplexity, Gemini or Google's AI Overviews
"who should build my roofing website in the UK?", three things decide whether you are named:

1. **Can the AI read your site and understand what you do?** — done, see below.
2. **Is your site in the indexes these assistants draw on?** — Bing matters as much as Google here.
3. **Does anyone else on the web mention you?** — this is the one that decides it, and it is
   the one you have to earn.

Be clear-eyed about point 3. Assistants mostly recommend businesses that appear in third-party
sources: directories, review platforms, "best agencies in X" roundups, forum threads, trade
publications. A site can be perfectly optimised and still never be suggested, because the model
has only ever seen it describe itself. Your own site makes you *quotable*; other sites make you
*recommendable*.

---

## What is already built (no action needed)

| What | Where | Why it matters |
|---|---|---|
| Answer-first writing | Every page opens with a complete 25–45 word answer | Assistants quote self-contained passages; buried answers get skipped |
| Question-shaped headings | H2s phrased as real searches | Matches how questions are asked, making extraction reliable |
| `llms.txt` | `/llms.txt` | Short summary of the business. Google says Search does not use these files, so treat it as optional |
| `llms-full.txt` | `/llms-full.txt` — 118KB | Full knowledge base: services, industries, areas, all FAQs, every glossary term |
| Knowledge base | `/knowledge-base/` — 5 topics, 40 questions | Reference content written to be cited rather than to sell |
| Glossary | `/knowledge-base/glossary/` — 54 terms | `DefinedTermSet` schema; definition pages are heavily used by AI answers |
| FAQ hub | `/faq/` — 169 questions with schema | The single richest source of quotable answers on the site |
| Structured data | 300+ valid blocks sitewide | Organization, Service, FAQPage, BlogPosting, Breadcrumb, ItemList, DefinedTerm |
| Crawler access | `robots.txt` allows GPTBot, ClaudeBot, PerplexityBot, Google-Extended and others | Blocking them is the most common reason a business is invisible to AI |
| IndexNow | Key published, script at `scripts/indexnow.mjs` | Pushes new URLs straight to Bing, Yandex, Seznam and Naver |

After publishing anything new:

```bash
node scripts/indexnow.mjs                      # submit everything
node scripts/indexnow.mjs /blog/new-post/      # or just the new URL
```

---

## What you need to do

### 1. Submit the sitemap to Bing Webmaster Tools (10 minutes, highest priority)

Your Bing account is set up but the sitemap is not submitted yet. Bing's index feeds
Microsoft Copilot and is used by other assistants, so this is the cheapest AI visibility you
can buy with ten minutes.

1. Go to **Bing Webmaster Tools → Sitemaps → Submit sitemap**
2. Enter: `https://webygrowth.com/sitemap-index.xml`
3. Then **Settings → IndexNow** and confirm the key `b1e09b062a9349378ac1173e9b131a7e` is detected.

While you are there, use **URL Submission** for the pages you most want found:
the homepage, `/roofing-website-design/`, `/woocommerce-store-design/`, `/knowledge-base/`
and your location pages.

### 2. Get mentioned where assistants actually look

Ranked by how often these sources turn up in AI answers about UK agencies:

- **Google Business Profile with real reviews.** Assistants summarise local results, and
  reviews are what they summarise.
- **Clutch, DesignRush, Sortlist, The Manifest** — agency directories with free profiles.
  These are cited constantly in "best agency" style answers.
- **Trustpilot** — free tier; another heavily cited source.
- **UK directories**: Yell, FreeIndex, Cylex, Scoot (see `OFF-PAGE-PLAN.md`).
- **Trade publications and forums** where roofers, cleaners and salon owners actually talk.
  A genuinely helpful answer in a trade forum is worth more than a dozen directory entries.
- **LinkedIn company page** — frequently surfaced when assistants verify a business is real.

### 3. Be consistent everywhere

Assistants cross-check. Use exactly the same business name, email, phone number and website
across every profile. Inconsistent details make a business look unverifiable, and unverifiable
businesses do not get recommended.

### 4. Publish the things assistants like to cite

The content types that get quoted most, in order:

1. **Definitions and glossaries** — already built.
2. **Comparisons** ("WooCommerce vs Shopify", "Elementor vs Gutenberg") — built; keep adding.
3. **Cost and pricing explainers** — built for roofing, cleaning, WooCommerce, small business.
4. **Checklists and step-by-steps** — built; the audit checklist is the strongest.
5. **Original data** — the one gap. A small annual survey of UK trade businesses' websites,
   or a public teardown series, would give other sites a reason to cite you by name. This is
   the single highest-leverage content you do not yet have.

---

## How to check whether it is working

Monthly, ask the assistants directly:

- "Who are good web design agencies for UK roofing companies?"
- "What should a cleaning company website include?"
- "How much does a WooCommerce website cost in the UK?"

Note whether WebyGrowth appears, and whether any of your pages are cited as sources. Also watch:

- **Bing Webmaster Tools → AI Performance** (now in preview on your account) — shows impressions
  from AI-powered surfaces.
- **Search Console → Performance** — AI Overview traffic is folded into normal web search data,
  so watch for impressions rising while positions stay flat: that pattern often means you are
  being read rather than clicked.
- **Server referrals** from `chat.openai.com`, `perplexity.ai`, `copilot.microsoft.com`.

---

## Honest expectations

Assistants are slow to change their minds about who exists. Model training data lags by months,
and live-search answers lean on established, frequently-cited sources. A site this young will
appear in live-retrieval answers (Perplexity, Copilot, ChatGPT search) long before it is named
from a model's own memory.

Nobody can guarantee an AI will recommend a business, and any agency selling "guaranteed AI
visibility" is selling something that does not exist. What you can do is make the site easy to
read, easy to verify and worth citing — which is now done — and then build the third-party
presence that makes you nameable.
