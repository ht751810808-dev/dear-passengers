// Check the exported, reader-visible translations, excluding Next's serialized data.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const read = path => readFileSync(path, 'utf8');
const { facts, sources } = JSON.parse(read('data/game-facts.json'));
const errors = [];
const pages = new Map();
for (const [, url] of read('out/sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const route = new URL(url).pathname;
  const html = read(join('out', route, 'index.html')).replaceAll('&amp;', '&');
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? '';
  const body = main.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
    .replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');
  const links = new Set([...main.matchAll(/<a\b[^>]*\shref="([^"]+)"/gi)].map(match => match[1]));
  const translations = new Map();
  for (const [tag] of html.matchAll(/<link\b[^>]*\brel="alternate"[^>]*>/gi)) {
    const lang = tag.match(/hreflang="([^"]+)"/i)?.[1];
    if (lang && lang !== 'x-default') translations.set(lang, new URL(tag.match(/href="([^"]+)"/i)[1]).pathname);
  }
  if (!body.trim() || /\[\[|↗/.test(body)) errors.push(route + ' empty or unresolved text');
  pages.set(route, { body, links, translations });
}

function group(route, minimum) {
  const { translations } = pages.get(route);
  if (translations.size < minimum) errors.push(route + ' missing translations');
  return translations;
}

const releases = group('/dear-passengers-release-date/', 14);
const homes = group('/', 10);
const news = group('/dear-passengers-news/', 7);
const players = group('/dear-passengers-player-count/', 10);
const demos = group('/dear-passengers-demo/', 9);
const llms = read('out/llms.txt');
const ps5Guides = group('/dear-passengers-ps5/', 7);
if (ps5Guides.get('fr') !== '/fr/dear-passengers-ps5/' ||
    !llms.includes('https://dearpassengers.net/fr/dear-passengers-ps5/')) {
  errors.push('French PS5 guide missing from the PS5 translations or llms.txt');
}
const release = facts['release.window'].value;
const ranking = facts['interest.topWishlistsSnapshot'];
if (release !== 'Q1 2027' || facts['release.exactDate'].value !== null ||
    facts['multiplayer.maximumPlayers'].value !== 4 || facts['interest.wishlists'].value !== 'Over 3 million' ||
    ranking.status !== 'observed' || !ranking.value.startsWith('No. 2 on 2026-12-27 ')) {
  errors.push('Release facts changed. Review the matching translations and update this audit.');
}

const quarter = /Q1|الربع الأول|první čtvrtletí|erste[sn]? Quartal|primer trimestre|janvier et mars|primo trimestre|ပထမသုံးလပတ်|primeiro trimestre|первый квартал|ilk çeyre|第一季度|第1四半期|1\s*분기/i;
for (const route of releases.values()) {
  const lead = pages.get(route).body.slice(0, 650);
  if (!/2027|၂၀၂၇|٢٠٢٧/.test(lead) || !quarter.test(lead)) errors.push(route + ' release window');
  if (!llms.includes('https://dearpassengers.net' + route)) errors.push(route + ' missing from llms.txt');
}
for (const route of players.values()) {
  if (!/four|4 人|أربعة|čtyři|vier|cuatro|လေးဦး|quatro|четыр[её]х|dört/i.test(pages.get(route).body.slice(0, 800))) {
    errors.push(route + ' co-op limit');
  }
}
for (const route of demos.values()) {
  const { body, links } = pages.get(route);
  if (!/Steam/.test(body) || !/Discord|Playtest/i.test(body) ||
      ![...links].some(link => link.includes('/app/4534960/'))) errors.push(route + ' demo or test sources');
}

// Use a country's release guide when it has no dedicated home page.
const landing = [...releases].map(([lang, route]) => homes.get(lang) ?? route);
const reports = new Set([...landing, ...news.values(), '/dear-passengers-steam/', '/zh-cn/dear-passengers-steam/']);
const total = /3 million|300\s*[万만]|3 ملايين|3 သန်း|3 миллион|3 milion|drei Millionen|tres millones|três milhões|üç milyon/i;
const second = /No\. 2|第 2|2\s*[位위]|المركز الثاني|2\. místě|Platz 2|segundo puesto|deuxième place|secondo posto|အဆင့် 2|2º lugar|2-е место|ikinci sıra/i;
for (const route of reports) {
  const { body, links } = pages.get(route);
  if (!total.test(body) || !second.test(body) || !/27.{0,17}2026|2026.{0,16}27|December 27, 2026/.test(body)) {
    errors.push(route + ' missing wishlist milestone or dated ranking');
  }
  for (const key of ['games-gathering-kyiv', 'steam-top-wishlists']) {
    if (!links.has(sources[key].url)) errors.push(route + ' missing source ' + key);
  }
}
if (errors.length) throw new Error(errors.join('\n'));
console.log('Release audit passed for ' + releases.size + ' languages, ' + reports.size +
  ' wishlist reports, ' + players.size + ' co-op guides and ' + demos.size + ' demo guides.');
