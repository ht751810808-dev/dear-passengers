import Image from 'next/image';
import type { Guide } from './PlatformGuide';

const terms = {
  ja: ['1月', '2月', '3月', 'ソロ', 'オンライン協力', 'ストア', '開発元', '対応OS'],
  ko: ['1월', '2월', '3월', '혼자 플레이', '온라인 협동', '상점', '개발사', '운영 체제'],
  en: ['JAN', 'FEB', 'MAR', 'Solo', 'Online co-op', 'Store', 'Developer', 'Platform'],
  fr: ['JANV.', 'FÉVR.', 'MARS', 'Solo', 'Coop en ligne', 'Boutique', 'Studio', 'Plateforme'],
  es: ['ENE', 'FEB', 'MAR', 'Individual', 'Coop. en línea', 'Tienda', 'Estudio', 'Plataforma'],
  it: ['GEN', 'FEB', 'MAR', 'Singolo', 'Co-op online', 'Negozio', 'Studio', 'Piattaforma'],
  'pt-BR': ['JAN', 'FEV', 'MAR', 'Solo', 'Coop. online', 'Loja', 'Estúdio', 'Plataforma'],
};

function Seat({ x }: { x: number }) {
  return <g transform={'translate(' + x + ',44)'} fill="#ffcc72" stroke="#14233a" strokeWidth="4">
    <rect x="-28" y="4" width="56" height="72" rx="15" fill="#86ced3" />
    <circle cy="19" r="14" />
    <path d="M-21 66v-8a21 21 0 0 1 42 0v8Z" />
    <path d="M-24 60 22 43" stroke="#14233a" strokeWidth="7" />
  </g>;
}

/** Explanatory diagrams, distinct from the game artwork and external store interfaces. */
export default function GuideFigures({ index, caption, lang }: { index: number; caption: string; lang: Guide['lang'] }) {
  const labels = terms[lang];
  return (
    <figure className="guide-figure">
      {index === 0
        ? <Image src="/images/dear-passengers-unity-flight.webp" width={1920} height={897} alt={caption} />
        : <svg role="img" aria-label={caption} viewBox="0 0 660 202" xmlns="http://www.w3.org/2000/svg"
            fill="#fffdf7" fontSize="23" fontWeight="700" textAnchor="middle">
            <rect width="660" height="202" fill="#14233a" />
            {index === 1 && <g textAnchor="start">
              <rect x="32" y="26" width="596" height="150" rx="16" fill="#fff9e9" />
              <path d="M378 26v150" stroke="#698290" strokeDasharray="5 5" strokeWidth="2" />
              <g fill="#14233a">
                <text x="57" y="76">Dear Passengers</text>
                <text x="57" y="132" fontSize="38">FLEXUS</text>
                <text x="397" y="76">Steam App ID</text>
                <text x="395" y="132" fill="#ac352b" fontFamily="monospace" fontSize="45">4534960</text>
              </g>
            </g>}
            {index === 2 && <g>
              <text x="330" y="48" fontSize="26">Steam · Windows · 2027</text>
              <path stroke="#a1bbc8" strokeWidth="4" strokeDasharray="5 6" d="M65 115H595" />
              {labels.slice(0,3).map((m,i) => <g key={m} transform={'translate(' + (135+i*195) + ',0)'}>
                <rect x="-78" y="76" width="156" height="89" rx="9" fill="#fff9e9"/>
                <path d="M-78 89H78" stroke="#ec4f3f" strokeWidth="12" />
                <text y="141" fill="#14233a" fontSize="29">{m}</text>
              </g>)}
            </g>}
            {index === 3 && <g>
              <path stroke="#9ba9b8" strokeDasharray="8 9" d="M206 28V174"/>
              {[107,285,377,469,561].map(x => <Seat key={x} x={x} />)}
              <text x="107" y="163">{labels[3]}</text>
              <text x="423" y="163">{labels[4]} · 2–4</text>
            </g>}
            {index === 4 && <g>
              <path d="M112 67H550" stroke="#82cdd1" strokeWidth="3" strokeDasharray="6 6" />
              {['Steam', 'FLEXUS', 'Windows'].map((name,i) => <g key={name} transform={'translate(' + (110+220*i) + ',0)'}>
                <circle cy="67" r="31" fill="#f0c75e" />
                <text y="76" fill="#14233a" fontSize="26">0{i+1}</text>
                <text y="132" fill="#aecad8" fontSize="21">{labels[i+5]}</text>
                <text y="166" fontSize="26">{name}</text>
              </g>)}
            </g>}
          </svg>}
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
