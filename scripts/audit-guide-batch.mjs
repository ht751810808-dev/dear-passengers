// Run after the static export: node scripts/audit-guide-batch.mjs
import { readFileSync, statSync } from 'node:fs';
import { resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = fileURLToPath(new URL('../out', import.meta.url));
const origin = 'https://dearpassengers.net';
const pages = [
  ['/fr/dear-passengers-ps5/', 'fr', 'dear passengers ps5'],
  ['/ko/dear-passengers-release-date/', 'ko', 'dear passengers 출시일'],
  ['/ja/dear-passengers-release-date/', 'ja', 'dear passengers 発売日'],
  ['/dear-passengers-roblox/', 'en', 'dear passengers roblox'],
  ['/fr/dear-passengers-date-de-sortie/', 'fr', 'dear passengers date de sortie'],
  ['/pt-br/dear-passengers-preco/', 'pt-BR', 'dear passengers preço'],
  ['/pt-br/dear-passengers-ps5/', 'pt-BR', 'dear passengers ps5'],
  ['/es/dear-passengers-ps5/', 'es', 'dear passengers ps5'],
  ['/it/dear-passengers-ps5/', 'it', 'dear passengers ps5'],
];

const entities = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const decode = value => value.replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (match, key) =>
  key.startsWith('#') ? String.fromCodePoint(Number(key.slice(1).replace(/^x/i, '0x'))) : entities[key] ?? match);
const normalize = value => (value ?? '').normalize('NFC').replace(/\s+/g, ' ').trim();
const latinWords = value => normalize(value).toLowerCase().match(/[\p{L}\p{N}]+(?:[’'._-][\p{L}\p{N}]+)*/gu) ?? [];

// Read the explicit tags emitted by React. Keep raw JSON-LD separate from the
// content, in particular from the serialized duplicate text in Next's scripts.
function parse(html) {
  const root = { children: [] };
  const stack = [root];
  const elements = [];
  const tokens = /<!--[\s\S]*?-->|<(script|style)\b([^>]*)>([\s\S]*?)<\/\1>|<(\/?)([\w:-]+)\b([^>]*)>|<![^>]*>|[^<]+/gi;
  for (const [token, raw, rawAttrs, data, closing, tag, attrs] of html.matchAll(tokens)) {
    if (token.startsWith('<!')) continue;
    if (closing) {
      if (stack.at(-1).tag === tag) stack.pop();
      continue;
    }
    const parent = stack.at(-1);
    if (!tag && !raw) {
      parent.children.push(decode(token));
      continue;
    }
    const attr = Object.fromEntries([...(attrs ?? rawAttrs).matchAll(/([\w:-]+)="([^"]*)"/g)]
      .map(([, key, value]) => [key.toLowerCase(), decode(value)]));
    const node = { tag: tag ?? raw, attr, data, children: [] };
    parent.children.push(node);
    elements.push(node);
    if (!raw && !token.endsWith('/>') && !/^(area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)$/.test(tag)) {
      stack.push(node);
    }
  }
  return elements;
}

function find(node, ...tags) {
  return (node?.children ?? []).flatMap(child => typeof child === 'string' ? []
    : tags.includes(child.tag) ? [child] : find(child, ...tags));
}
function content(node) {
  if (typeof node === 'string') return node;
  if (!node || node.attr['aria-hidden'] === 'true' || node.tag === 'svg') return '';
  return node.children.map(content).join('');
}
const text = node => normalize(content(node));
const hasClass = (node, name) => node.attr.class?.split(/\s+/).includes(name);

// Each heading, paragraph, caption, question, answer and table cell is its
// own phrase boundary. No TOC, navigation, UI, links list, stats or SVG text.
function blocks(node) {
  if (!node || typeof node === 'string' || ['sources', 'related', 'check'].includes(node.attr.id)
    || ['nav', 'svg', 'form', 'dl'].includes(node.tag) || node.attr['aria-hidden'] === 'true') return [];
  if (['h1', 'h2', 'h3', 'p', 'th', 'td', 'figcaption'].includes(node.tag)) return [node];
  return node.children.flatMap(blocks);
}

function stats(article, keyword, check, lang) {
  const range = { ja: [750, 1150], ko: [480, 800] }[lang];
  const [min, max] = range ?? [1000, 2000];
  const segmenter = range && new Intl.Segmenter(lang, { granularity: 'word' });
  const words = segmenter
    ? value => [...segmenter.segment(normalize(value).toLowerCase())].filter(t => t.isWordLike).map(t => t.segment)
    : latinWords;
  const phrase = words(keyword);
  const matches = tokens => tokens.reduce((sum, word, i) =>
    sum + Number(word === phrase[0] && phrase.every((part, j) => part === tokens[i + j])), 0);
  const contains = value => matches(words(value)) > 0;
  const segments = blocks(article).map(node => words(text(node)));
  const total = segments.reduce((sum, segment) => sum + segment.length, 0);
  const hits = segments.reduce((sum, segment) => sum + matches(segment), 0);
  const percent = n => total ? Number((100 * n / total).toFixed(3)) : 0;
  const covered = hits * phrase.length;
  check(total >= min && total <= max, 'Body outside ' + min + '–' + max + ' units');
  check(covered * 100 >= total * 3 && covered * 100 <= total * 5 && total > 0,
    'Coverage outside 3–5%, expected ' + Math.ceil(total * 3 / (100 * phrase.length)) + '–'
    + Math.floor(total * 5 / (100 * phrase.length)) + ' occurrences');
  function nearEdge(fromEnd) {
    let remaining = 100;
    for (const segment of fromEnd ? [...segments].reverse() : segments) {
      if (matches(fromEnd ? segment.slice(-remaining) : segment.slice(0, remaining))) return true;
      remaining -= segment.length;
      if (remaining <= 0) break;
    }
    return false;
  }
  check(nearEdge(false), 'Missing keyword in first 100 words');
  check(nearEdge(true), 'Missing keyword in last 100 words');
  const tokens = segments.flat();
  const termFrequencyPct = Object.fromEntries(phrase.map(term => [term, percent(tokens.filter(w => w === term).length)]));
  return { contains, counts: { words: total, hits, coveragePct: percent(covered), phraseFrequencyPct: percent(hits), termFrequencyPct } };
}

function auditLinks(nodes, url, check) {
  const targets = new Set();
  for (const { attr, tag } of nodes) {
    if (tag === 'a') check(Boolean(attr.href), 'Empty link');
    for (const dest of [attr.href, attr.src, attr.poster]) if (dest) targets.add(dest);
    for (const set of [attr.srcset, attr.imagesrcset]) {
      if (set && !set.startsWith('data:')) for (const item of set.split(',')) targets.add(item.trim().split(/\s+/)[0]);
    }
  }
  const anchors = new Map();
  let local = 0;
  for (const target of targets) {
    try {
      const dest = new URL(target, url);
      if (dest.origin !== origin) continue;
      local++;
      const path = decodeURIComponent(dest.pathname);
      const file = resolve(out, '.' + path, path.endsWith('/') ? 'index.html' : '');
      if (!file.startsWith(resolve(out) + sep) || !statSync(file, { throwIfNoEntry: false })?.isFile()) {
        check(false, 'Missing local page or asset: ' + target);
        continue;
      }
      if (!dest.hash || !file.endsWith('.html')) continue;
      if (!anchors.has(file)) {
        const page = dest.pathname === new URL(url).pathname ? nodes : parse(readFileSync(file, 'utf8'));
        anchors.set(file, new Set(page.map(n => n.attr.id).filter(Boolean)));
      }
      check(anchors.get(file).has(decodeURIComponent(dest.hash.slice(1))), 'Missing anchor: ' + target);
    } catch {
      check(false, 'Invalid or unreadable destination: ' + target);
    }
  }
  return local;
}

function audit(route, lang, keyword) {
  const url = origin + route;
  const html = readFileSync(resolve(out, '.' + route, 'index.html'), 'utf8');
  const nodes = parse(html);
  const errors = new Set();
  const check = (pass, message) => { if (!pass) errors.add(message); };
  const byId = id => nodes.find(n => n.attr.id === id);
  const byTag = tag => nodes.filter(n => n.tag === tag);
  const article = find(byId('main-content'), 'article')[0];
  check(article, 'Missing main article');
  const { counts, contains } = stats(article, keyword, check, lang);
  const titles = byTag('title');
  const descriptions = byTag('meta').filter(n => n.attr.name === 'description');
  const description = descriptions[0]?.attr.content;
  const canonical = byTag('link').filter(n => n.attr.rel === 'canonical');
  const heading = text(byTag('h1')[0]);
  check(canonical.length === 1 && canonical[0].attr.href === url, 'Missing, duplicate or incorrect canonical');
  check(titles.length === 1 && contains(text(titles[0])), 'Title missing keyword or not unique');
  check(descriptions.length === 1 && contains(description), 'Description missing keyword or not unique');
  check(byTag('h1').length === 1 && contains(heading), 'H1 missing keyword or not unique');
  check(blocks(article).some(n => n.tag === 'h2' && contains(text(n))), 'No content H2 with keyword');

  const covers = find(find(article, 'header')[0], 'img');
  const figures = find(article, 'figure');
  check(covers.length === 1 && covers[0].attr.src && contains(covers[0].attr.alt), 'Missing cover or keyword in alt');
  check(figures.length === 5, 'Expected five captioned illustrations after the cover');
  for (const [i, figure] of figures.entries()) {
    const media = find(figure, 'img', 'svg');
    const image = media[0];
    const caption = text(find(figure, 'figcaption')[0]);
    const valid = image?.tag === 'img' ? image.attr.src && normalize(image.attr.alt)
      : image?.attr.role === 'img' && normalize(image.attr['aria-label']) && image.children.length;
    check(media.length === 1 && valid && caption, 'Missing image, label or caption in figure ' + (i + 1));
  }

  const schema = [];
  for (const script of byTag('script').filter(n => n.attr.type === 'application/ld+json')) {
    try {
      const json = JSON.parse(script.data);
      for (const item of [json].flat()) {
        check(/^https?:\/\/schema\.org\/?$/.test(item['@context']), 'Missing or invalid JSON-LD context');
        schema.push(...(item['@graph'] ?? [item]));
      }
    } catch {
      check(false, 'Invalid JSON-LD');
    }
  }
  function structured(type) {
    const items = schema.filter(item => item['@type'] === type);
    check(items.length === 1, 'Expected exactly one JSON-LD ' + type);
    return items[0] ?? {};
  }
  const story = structured('Article');
  check(story.mainEntityOfPage === url && story.inLanguage === lang && normalize(story.headline) === heading
    && normalize(story.description) === description, 'Article URL, language, headline or description mismatch');
  check(story.author?.name && story.publisher?.name && story.image && Date.parse(story.datePublished) <= Date.parse(story.dateModified),
    'Article author, publisher, image or dates missing or invalid');
  const crumbs = structured('BreadcrumbList').itemListElement;
  check(Array.isArray(crumbs) && crumbs.length >= 2 && crumbs.at(-1).item === url
    && crumbs.every((c, i) => c['@type'] === 'ListItem' && c.position === i + 1 && c.name && c.item),
    'Invalid BreadcrumbList positions or destination');

  const faq = find(byId('faq'), 'article').filter(n => hasClass(n, 'faq-item'));
  const questions = structured('FAQPage').mainEntity;
  check(faq.length && Array.isArray(questions) && questions.length === faq.length, 'Visible and JSON-LD FAQ counts differ or empty');
  for (const [i, item] of faq.entries()) {
    const question = text(find(item, 'h3')[0]);
    const answer = text(find(item, 'div').find(n => hasClass(n, 'faq-answer')));
    const entry = questions?.[i];
    check(question && entry?.['@type'] === 'Question' && normalize(entry.name) === question,
      'Missing or mismatched FAQ question ' + (i + 1));
    check(answer && entry?.acceptedAnswer?.['@type'] === 'Answer' && normalize(entry.acceptedAnswer.text) === answer,
      'Missing or mismatched FAQ answer ' + (i + 1));
  }

  const sources = find(byId('sources'), 'a');
  const urls = sources.map(n => n.attr.href);
  check(sources.length && sources.every(n => text(n) && URL.canParse(n.attr.href)
    && new URL(n.attr.href).protocol === 'https:' && new URL(n.attr.href).origin !== origin), 'Missing or invalid external sources');
  check(urls.some(href => /^https:\/\/store\.steampowered\.com\/app\/4534960(?:\/|$)/.test(href)), 'Missing Steam 4534960 source');
  if (route.includes('roblox')) {
    check(urls.some(href => /^https:\/\/www\.roblox\.com\/games\/123652716967642(?:\/|$)/.test(href)),
      'Missing Roblox experience 123652716967642 source');
  }
  if (route.includes('ps5')) {
    check(urls.some(href => /^https:\/\/store\.playstation\.com\//.test(href)), 'Missing PlayStation Store source');
  }
  check(JSON.stringify(story.citation) === JSON.stringify(urls), 'Article citations differ from visible sources');
  const local = auditLinks(nodes, url, check);
  return { route, ...counts, visuals: covers.length + figures.length, faq: faq.length, sources: sources.length, local, errors: [...errors] };
}

for (const page of pages) {
  try {
    const report = audit(...page);
    console.log(JSON.stringify(report));
    if (report.errors.length) process.exitCode = 1;
  } catch (error) {
    console.log(JSON.stringify({ route: page[0], errors: [error.message] }));
    process.exitCode = 1;
  }
}
