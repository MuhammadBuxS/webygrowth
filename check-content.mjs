// Validates blog frontmatter + internal links against the built site.
import fs from 'node:fs';
import path from 'node:path';

const BLOG = 'src/content/blog';
const DIST = 'dist';

const builtPaths = new Set();
(function walk(dir, base = '') {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory()) walk(path.join(dir, e.name), `${base}/${e.name}`);
    else if (e.name === 'index.html') builtPaths.add(`${base}/`);
    else if (!e.name.startsWith('_')) builtPaths.add(`${base}/${e.name}`);
  }
})(DIST);

const fm = (src) => {
  const m = src.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return null;
  const out = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^(\w+):\s*(.*)$/);
    if (kv) out[kv[1]] = kv[2].replace(/^["']|["']$/g, '');
  }
  out._raw = m[1];
  out._body = src.slice(m[0].length);
  return out;
};

// Search phrases that belong to service pages. A guide must not claim one (see CONTENT-PLAN.md).
const SERVICE_KEYWORDS = new Map(Object.entries({
  '/roofing-website-design/': ['roofing website design', 'roofing web design', 'web design for roofers', 'web design for roofing companies'],
  '/seo-for-roofers/': ['seo for roofers', 'roofing seo', 'roofing seo services'],
  '/dental-website-design/': ['dental website design', 'dental website design uk', 'dental web design'],
  '/dental-seo/': ['dental seo', 'dental seo uk', 'dental seo services', 'seo for dentists'],
  '/woocommerce-store-design/': ['woocommerce website design', 'woocommerce web design', 'woocommerce store design', 'woocommerce development', 'woocommerce web development', 'woocommerce website development'],
}).flatMap(([page, phrases]) => phrases.map((k) => [k, page])));

const scheduled = new Set(fs.readdirSync(BLOG).filter((f) => {
  const d = fs.readFileSync(path.join(BLOG, f), 'utf8').match(/^pubDate:\s*(\S+)/m);
  return d && Date.parse(d[1]) > Date.now();
}).map((f) => `/blog/${f.replace(/\.md$/, '')}/`));

const issues = [];
const notes = [];
const titles = new Map();
const keywords = new Map();
const rows = [];

for (const file of fs.readdirSync(BLOG).filter((f) => f.endsWith('.md'))) {
  const slug = file.replace(/\.md$/, '');
  const src = fs.readFileSync(path.join(BLOG, file), 'utf8');
  const f = fm(src);
  if (!f) { issues.push(`${slug}: frontmatter did not parse`); continue; }

  const metaTitle = f.metaTitle || f.title;
  const renderedTitle = metaTitle.length > 47 ? metaTitle : `${metaTitle} | WebyGrowth`;
  const words = f._body.replace(/\|/g, ' ').split(/\s+/).filter(Boolean).length;
  const faqCount = (f._raw.match(/^\s+- q:/gm) || []).length;
  const links = [...f._body.matchAll(/\]\((\/[^)]*)\)/g)].map((m) => m[1]);
  const uniqueLinks = [...new Set(links)];
  const h1 = (f._body.match(/^# /gm) || []).length;
  const h2 = (f._body.match(/^## /gm) || []).length;

  rows.push({ slug, t: renderedTitle.length, d: (f.description || '').length, words, faqCount, links: uniqueLinks.length, date: f.pubDate });

  if (renderedTitle.length > 60) issues.push(`${slug}: rendered title ${renderedTitle.length} chars — "${renderedTitle}"`);
  if (!f.description) issues.push(`${slug}: no description`);
  else if (f.description.length > 160) issues.push(`${slug}: description ${f.description.length} chars`);
  else if (f.description.length < 70) issues.push(`${slug}: description only ${f.description.length} chars`);
  if (h1) issues.push(`${slug}: ${h1} H1 in body (template renders the title)`);
  if (h2 < 4) issues.push(`${slug}: only ${h2} H2 headings`);
  if (words < 1200) issues.push(`${slug}: ${words} words (thin)`);
  if (faqCount < 4) issues.push(`${slug}: ${faqCount} FAQs`);
  if (uniqueLinks.length < 4) issues.push(`${slug}: only ${uniqueLinks.length} internal links`);
  if (!f.keyword) issues.push(`${slug}: no keyword set`);
  const owner = SERVICE_KEYWORDS.get((f.keyword || '').toLowerCase());
  if (owner) issues.push(`${slug}: targets "${f.keyword}", which belongs to ${owner}`);
  if (!f.relatedService) issues.push(`${slug}: no relatedService`);

  titles.set(f.title, [...(titles.get(f.title) || []), slug]);
  if (f.keyword) keywords.set(f.keyword.toLowerCase(), [...(keywords.get(f.keyword.toLowerCase()) || []), slug]);

  for (const l of uniqueLinks) {
    const normalised = l.endsWith('/') || l.includes('.') || l.includes('#') ? l : `${l}/`;
    const clean = normalised.split('#')[0];
    if (scheduled.has(clean)) notes.push(`${slug}: links to scheduled post ${l} (points at /blog/ until it publishes)`);
    else if (!builtPaths.has(clean)) issues.push(`${slug}: link ${l} does not exist`);
  }
}

for (const [t, s] of titles) if (s.length > 1) issues.push(`duplicate title "${t}": ${s.join(', ')}`);
for (const [k, s] of keywords) if (s.length > 1) issues.push(`two posts target "${k}": ${s.join(', ')} (cannibalisation)`);

// Every internal link in the built pages must resolve.
for (const p of builtPaths) {
  if (!p.endsWith('/')) continue;
  const html = fs.readFileSync(path.join(DIST, p, 'index.html'), 'utf8');
  for (const l of new Set([...html.matchAll(/href="(\/[^"#?]*)/g)].map((m) => m[1]))) {
    if (!builtPaths.has(l) && !fs.existsSync(path.join(DIST, l))) issues.push(`${p}: broken link ${l}`);
  }
}

rows.sort((a, b) => (a.date || '').localeCompare(b.date || ''));
console.log('slug'.padEnd(46), 'date'.padEnd(11), 'T'.padStart(3), 'D'.padStart(4), 'words'.padStart(6), 'faq'.padStart(4), 'links'.padStart(6));
for (const r of rows) {
  console.log(r.slug.padEnd(46), String(r.date).padEnd(11), String(r.t).padStart(3), String(r.d).padStart(4),
    String(r.words).padStart(6), String(r.faqCount).padStart(4), String(r.links).padStart(6));
}
console.log(`\n${rows.length} posts checked`);
console.log(`\n=== ISSUES (${issues.length}) ===`);
issues.forEach((i) => console.log('-', i));
if (notes.length) console.log(`\n${notes.length} links wait for scheduled posts (expected)`);
