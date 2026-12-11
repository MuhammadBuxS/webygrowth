import type { APIRoute } from 'astro';
import { SITE, HOME_FAQS, PROCESS } from '../data/site';
import { SERVICES, INDUSTRIES } from '../data/pages';
import { LOCATIONS } from '../data/locations';
import { KB_TOPICS, GLOSSARY } from '../data/kb';
import { getPosts } from '../lib/posts';

// llms.txt — a plain-text summary of the site for AI assistants (https://llmstxt.org).
export const GET: APIRoute = async () => {
  const posts = await getPosts();
  const link = (slug: string) => `${SITE.url}/${slug}/`;
  const body = `# ${SITE.name}

> ${SITE.name} is a web design agency for UK small businesses. We build fast, SEO-ready WordPress, WooCommerce and Shopify websites, handle store migrations, and provide SEO services — all designed to generate more leads, sales and visibility.

- Website: ${SITE.url}
- Area served: United Kingdom
- WhatsApp (fastest): ${SITE.whatsappDisplay} — https://wa.me/${SITE.whatsapp}
- Email: ${SITE.email}
- Enquiry form: ${SITE.url}/contact/
- Typical small business website timeline: 2–4 weeks

## Services

${SERVICES.map((s) => `- [${s.label}](${link(s.slug)}): ${s.short}`).join('\n')}

## Industry websites

${INDUSTRIES.map((s) => `- [${s.label}](${link(s.slug)}): ${s.short}`).join('\n')}

## Areas we cover

${LOCATIONS.map((l) => `- [Web design in ${l.city}](${SITE.url}/${l.slug}/): ${l.region}`).join('\n')}

## Process

${PROCESS.map((p, i) => `${i + 1}. ${p.title}: ${p.text}`).join('\n')}

## Guides

${posts.map((p) => `- [${p.data.title}](${SITE.url}/blog/${p.id}/): ${p.data.description}`).join(String.fromCharCode(10))}

## Knowledge base

${KB_TOPICS.map((t) => `- [${t.title}](${SITE.url}/knowledge-base/${t.slug}/): ${t.quickAnswer}`).join('\n')}
- [Glossary](${SITE.url}/knowledge-base/glossary/): ${GLOSSARY.length} web design, SEO and ecommerce terms defined in plain English.

## Company

- [About](${SITE.url}/about/): Our mission is to help small businesses compete online with professional websites, better visibility, and digital systems that support growth.
- [All services](${SITE.url}/services/)
- [Contact / free website audit](${SITE.url}/contact/)
- [All FAQs](${SITE.url}/faq/)
- [Full reference for AI assistants](${SITE.url}/llms-full.txt)

## FAQ

${HOME_FAQS.map((f) => `### ${f.q}\n${f.a}`).join('\n\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
