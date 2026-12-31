import type { Metadata } from 'next';
import Image from 'next/image';
import FAQ, { type FaqItem } from './FAQ';
import Header from './Header';
import Footer from './Footer';
import GuideCheck from './GuideCheck';
import GuideFigures from './GuideFigures';

type GuideLink = [label: string, href: string];
type Row = [string, string, string];
export type Guide = {
  lang: 'en' | 'fr' | 'pt-BR' | 'es' | 'it' | 'ja' | 'ko';
  kind: 'ps5' | 'release' | 'price' | 'roblox';
  path: string;
  title: string;
  description: string;
  heading: string;
  eyebrow: string;
  intro: string;
  imageAlt: string;
  stats: [string, string][];
  primary: GuideLink;
  secondary: GuideLink;
  table: { title: string; headers: Row; rows: Row[] };
  sections: { id: string; title: string; paragraphs: string[]; link?: GuideLink; caption?: string }[];
  faq: FaqItem[];
  sources: GuideLink[];
  related: GuideLink[];
};

const origin = 'https://dearpassengers.net';
const review = '2026-12-31';
const families = {
  'ps5': {
    'en': '/dear-passengers-ps5/',
    'fr': '/fr/dear-passengers-ps5/',
    'de': '/de/dear-passengers-ps5/',
    'tr': '/tr/dear-passengers-ps5/',
    'it': '/it/dear-passengers-ps5/',
    'es': '/es/dear-passengers-ps5/',
    'pt-BR': '/pt-br/dear-passengers-ps5/'
  },
  'price': {
    'en': '/dear-passengers-price/',
    'es': '/es/precio-de-dear-passengers/',
    'cs': '/cs/cena-dear-passengers/',
    'it': '/it/prezzo-di-dear-passengers/',
    'tr': '/tr/dear-passengers-parali-mi/',
    'pt-BR': '/pt-br/dear-passengers-preco/'
  },
  'release': {
    'en': '/dear-passengers-release-date/',
    'ar': '/ar/dear-passengers-release/',
    'de': '/de/dear-passengers-release/',
    'tr': '/tr/dear-passengers-cikis-tarihi/',
    'pt-BR': '/pt-br/dear-passengers-data-de-lancamento/',
    'es': '/es/dear-passengers-fecha-de-lanzamiento/',
    'my-MM': '/my/dear-passengers-release-date/',
    'ru': '/ru/dear-passengers-data-vyhoda/',
    'cs': '/cs/dear-passengers-datum-vydani/',
    'it': '/it/dear-passengers-data-di-uscita/',
    'zh-CN': '/zh-cn/dear-passengers-release-date/',
    'fr': '/fr/dear-passengers-date-de-sortie/',
    'ja': '/ja/dear-passengers-release-date/',
    'ko': '/ko/dear-passengers-release-date/'
  },
  'roblox': {
    'en': '/dear-passengers-roblox/'
  }
};
const publicationDates: Record<string, string> = {
  [families.ps5.fr]: '2026-12-31',
  [families.release.ja]: '2026-12-31',
  [families.release.ko]: '2026-12-31',
};
const published = (g: Guide) => publicationDates[g.path] ?? '2026-12-27';
const copy = {
  ja: ['目次', '発表内容の比較', 'Steam・Robloxのリンクを確認', 'よくある質問', '出典', '関連ガイド', '確認日', 'ホーム（英語）', ''],
  ko: ['목차', '발표 내용 비교', 'Steam 및 Roblox 링크 확인', '자주 묻는 질문', '출처', '관련 가이드', '확인일', '홈(영어)', ''],
  en: ['On this page', 'Compare games', 'Check a listing', 'Questions', 'Sources', 'Related guides', 'Checked', 'Home', 'Platforms'],
  it: ['In questa guida', 'Confronto', 'Verifica link Steam e Roblox', 'Domande frequenti', 'Fonti', 'Altre guide', 'Verificato il', 'Home (EN)', 'Data di uscita'],
  es: ['En esta guía', 'Comparativa', 'Verifica enlaces de Steam y Roblox', 'Preguntas frecuentes', 'Fuentes', 'Guías relacionadas', 'Revisado el', 'Inicio', 'Fecha de lanzamiento'],
  'pt-BR': ['Neste guia', 'Comparação', 'Confira links da Steam e do Roblox', 'Perguntas frequentes', 'Fontes', 'Guias relacionados', 'Verificado em', 'Início', 'Data de lançamento'],
  fr: ['Dans ce guide', 'Repères', 'Vérifier un lien Steam ou Roblox', 'Questions fréquentes', 'Sources', 'Guides associés', 'Vérifié le', 'Accueil (EN)', 'Date de sortie sur PC'],
};
const locale = { en: 'en_US', it: 'it_IT', es: 'es_ES', 'pt-BR': 'pt_BR', fr: 'fr_FR', ja: 'ja_JP', ko: 'ko_KR' };
const hero = '/images/hero-bg.webp';

export function guideMetadata(g: Guide): Metadata {
  const family = families[g.kind];
  const image = { url: hero, width: 1920, height: 1024, alt: g.imageAlt };
  return {
    title: { absolute: g.title }, description: g.description,
    alternates: { canonical: g.path, languages: { ...family, 'x-default': family.en } },
    openGraph: {
      url: origin + g.path, siteName: 'DearPassengers.net', locale: locale[g.lang], type: 'article',
      title: g.title, description: g.description, images: [image], publishedTime: published(g), modifiedTime: review,
    },
    twitter: { card: 'summary_large_image', title: g.title, description: g.description, images: [image] },
  };
}

function Reference({ item: [label, href], className }: { item: GuideLink; className?: string }) {
  const prefix = href.split('/')[1];
  const hrefLang = href.startsWith('/') ? ({ 'pt-br': 'pt-BR', es: 'es', it: 'it', fr: 'fr', ja: 'ja', ko: 'ko' }[prefix] ?? 'en') : undefined;
  return <a href={href} hrefLang={hrefLang} className={className}>{label}</a>;
}

function StructuredData({ value }: { value: Record<string, unknown> }) {
  const json = JSON.stringify({ '@context': 'https://schema.org', ...value }).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export default function PlatformGuide({ guide: g }: { guide: Guide }) {
  const [contents, compare, check, questions, sources, related, checked, home, parent] = copy[g.lang];
  const base = g.lang === 'pt-BR' ? '/pt-br/' : g.lang === 'es' ? '/es/' : '/';
  const crumbs: GuideLink[] = [[home, base]];
  if (parent && g.kind !== 'release') crumbs.push([parent, g.lang === 'en' ? '/dear-passengers-platforms/' : families.release[g.lang]]);
  const date = new Intl.DateTimeFormat(g.lang, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(review));
  const editorial = { '@type': 'Organization', name: 'DearPassengers.net', url: origin + '/' };
  return (
    <div lang={g.lang} className="guide-edition">
      <StructuredData value={{ '@type': 'Article', headline: g.heading, description: g.description, inLanguage: g.lang,
        mainEntityOfPage: origin + g.path, datePublished: published(g), dateModified: review, author: editorial, publisher: editorial,
        image: origin + hero, citation: g.sources.map(([, url]) => url).filter(url => url.startsWith('https://')) }} />
      <StructuredData value={{ '@type': 'BreadcrumbList', itemListElement: [...crumbs, [g.heading, g.path]].map(([name, href], index) =>
        ({ '@type': 'ListItem', position: index + 1, name, item: origin + href })) }} />
      <StructuredData value={{ '@type': 'FAQPage', mainEntity: g.faq.map(({ question, answer }) =>
        ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) }} />
      <Header locale={g.lang} />
      <main id="main-content">
        <article>
          <header className="article-hero guide-cover">
            <Image src={hero} alt={g.imageAlt} fill priority sizes="100vw" />
            <div className="hero-shade" />
            <div className="container article-hero-content">
              <nav className="breadcrumbs" aria-label={home}>
                {crumbs.map(item => <span key={item[1]}><Reference item={item} /> / </span>)}{g.eyebrow}
              </nav>
              <h1>{g.heading}</h1>
              <p>{g.intro}</p>
              <div className="hero-actions">
                <Reference className="button" item={g.primary} />
                <Reference className="button button-ghost" item={g.secondary} />
              </div>
              <dl className="guide-facts">
                {g.stats.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}
              </dl>
              <div className="guide-date">DearPassengers.net · {checked} <time dateTime={review}>{date}</time></div>
            </div>
          </header>
          <div className="container article-layout">
            <nav className="article-toc" aria-label={contents}>
              <p>{contents}</p>
              <a href="#comparison">{compare}</a>
              <a href="#check">{check}</a>
              {g.sections.map(s => <a href={'#' + s.id} key={s.id}>{s.title}</a>)}
              <a href="#faq">{questions}</a>
              <a href="#sources">{sources}</a>
            </nav>
            <div className="article-prose prose">
              <section id="comparison">
                <h2>{g.table.title}</h2>
                <table className="guide-comparison" aria-label={g.table.title}>
                  <thead><tr>{g.table.headers.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead>
                  <tbody>{g.table.rows.map(([term, a, b]) => <tr key={term}>
                    <th scope="row">{term}</th>
                    <td data-label={g.table.headers[1]}>{a}</td>
                    <td data-label={g.table.headers[2]}>{b}</td>
                  </tr>)}</tbody>
                </table>
                <GuideCheck guideKind={g.kind} lang={g.lang} title={check} />
              </section>
              {g.sections.map((s, i) => (
                <section id={s.id} key={s.id}>
                  <h2>{s.title}</h2>
                  {s.paragraphs.map((p, n) => <p key={n}>{p}</p>)}
                  {s.caption && <GuideFigures index={i} lang={g.lang} caption={s.caption} />}
                  {s.link && <Reference item={s.link} className="guide-jump" />}
                </section>
              ))}
              <section id="faq"><h2>{questions}</h2><FAQ items={g.faq} /></section>
              <section id="sources">
                <h2>{sources}</h2>
                <ul>{g.sources.map(item => <li key={item[1]}><Reference item={item} /></li>)}</ul>
              </section>
              <section id="related">
                <h2>{related}</h2>
                <ul>{g.related.map(item => <li key={item[1]}><Reference item={item} /></li>)}</ul>
              </section>
            </div>
          </div>
        </article>
      </main>
      <Footer locale={g.lang} />
    </div>
  );
}
