'use client';

import { useState } from 'react';
import type { Guide } from './PlatformGuide';

const games = {
  flexus: ['4534960', 'FLEXUS · Dear Passengers', 'https://store.steampowered.com/app/4534960/Dear_Passengers/'],
  buckle: ['5604610', 'Bonkworks · ALL PASSENGERS BUCKLE UP', 'https://store.steampowered.com/app/5604610/'],
  demo: ['5734740', 'Bonkworks · ALL PASSENGERS BUCKLE UP Demo', 'https://store.steampowered.com/app/5734740/'],
  chaos: ['5303060', 'FLYFISH · Dear Passengers: Airline Chaos', 'https://steamcommunity.com/app/5303060/'],
  roblox: ['123652716967642', 'SurvivalMbGames · Dear Passengers Chaos', 'https://www.roblox.com/games/123652716967642/Dear-Passengers-Chaos'],
} as const;

type Match = keyof typeof games | 'unknown';
function identify(input: string): Match {
  const raw = input.trim();
  const numeric = Object.keys(games).find(key => games[key as keyof typeof games][0] === raw);
  if (numeric) return numeric as keyof typeof games;
  let url: URL;
  try { url = new URL(raw); } catch { return 'unknown'; }
  if (url.protocol !== 'https:' || url.username || url.password || url.port) return 'unknown';
  if (['store.steampowered.com', 'steamcommunity.com'].includes(url.hostname)) {
    const app = url.pathname.match(/^\/app\/(\d+)(?:\/|$)/)?.[1];
    if (app === games.flexus[0]) return 'flexus';
    if (app === games.buckle[0]) return 'buckle';
    if (app === games.demo[0]) return 'demo';
    if (app === games.chaos[0]) return 'chaos';
  }
  if (['www.roblox.com', 'roblox.com'].includes(url.hostname) &&
      /^\/(?:[a-z]{2}(?:-[a-z]{2})?\/)?games\/123652716967642(?:\/|$)/i.test(url.pathname)) return 'roblox';
  return 'unknown';
}

const wording = {
  ja: ['Steam・Roblox のリンクまたは数字の ID', '確認する', 'ID の例', '一致する作品がありません。リンク全体か下の ID を入力してください。', 'Windows 版は2027年第1四半期を予定しています。', '別作品のコミュニティです。販売ページは現在確認できません。', '別の作者による Roblox の作品です。', '掲載ページを見る', 'この端末で照合します。入力したリンクは開きません。'],
  ko: ['Steam 또는 Roblox 주소나 숫자 ID', '확인', 'ID 예시', '일치하는 게임이 없습니다. 전체 주소나 아래 ID를 입력하세요.', 'Windows PC용으로 2027년 1분기 출시 예정입니다.', '다른 게임의 커뮤니티입니다. 현재 판매 페이지는 찾을 수 없습니다.', '다른 제작자의 Roblox 게임입니다.', '페이지 보기', '이 기기에서만 확인하며 입력한 주소를 열지 않습니다.'],
  en: ['Steam or Roblox link, or numeric ID', 'Check', 'Try an ID', 'No match. Use a full Steam or Roblox link or one of the IDs below.', 'Windows PC · Planned for Q1 2027.', 'Historical Steam community page for a different game. Its store listing is unavailable.', 'A separate Roblox experience with its own creator.', 'View listing', 'The check compares the address locally. It never opens your link.'],
  fr: ['Lien Steam ou Roblox, ou identifiant numérique', 'Vérifier', 'Essayer un numéro', 'Aucune correspondance. Collez le lien complet ou essayez un des numéros proposés.', 'PC Windows · Sortie prévue au premier trimestre 2027.', 'Communauté d’un autre jeu. Sa fiche de vente est introuvable.', 'Expérience Roblox créée par une autre équipe.', 'Ouvrir la fiche', 'La comparaison se fait sur votre appareil, sans ouvrir le lien saisi.'],
  it: ['Link di Steam o Roblox o ID numerico', 'Verifica', 'Prova un ID', 'Nessuna corrispondenza. Usa il link completo o uno dei codici suggeriti qui sotto.', 'PC Windows · Uscita prevista nel primo trimestre 2027.', 'Pagina della comunità di un altro gioco, oggi assente dal negozio.', 'Esperienza Roblox di un altro autore.', 'Apri la scheda', 'Il controllo avviene sul dispositivo senza aprire il link inserito.'],
  es: ['Enlace de Steam o Roblox o identificador numérico', 'Comprobar', 'Prueba un código', 'Sin coincidencias. Usa la dirección completa o uno de los códigos de ejemplo.', 'PC Windows · Lanzamiento previsto para el primer trimestre de 2027.', 'Comunidad de otro juego. Su ficha de venta ya no está disponible.', 'Una experiencia de Roblox de otro creador.', 'Ver ficha', 'La comprobación se hace en tu dispositivo sin abrir el enlace que pegues.'],
  'pt-BR': ['Link da Steam ou do Roblox ou ID numérico', 'Conferir', 'Teste um ID', 'Sem correspondência. Cole o link completo ou use um dos códigos abaixo.', 'PC Windows · Lançamento previsto para o primeiro trimestre de 2027.', 'Comunidade de outro jogo. A página de venda está indisponível.', 'Uma experiência do Roblox feita por outro criador.', 'Abrir página', 'A comparação acontece no seu dispositivo sem abrir o link informado.'],
};
const bonkworks = {
  en: ['Separate game for 1–6 players. Its January 12, 2027 target belongs to Bonkworks.', 'Playable demo for the Bonkworks game. It gives no access to the FLEXUS game.'],
  fr: ['Autre jeu pour 1 à 6 joueurs, prévu le 12 janvier 2027.', 'Démo du jeu de Bonkworks. Elle ne donne pas accès au jeu de FLEXUS.'],
  es: ['Otro juego para 1 a 6 personas, previsto para el 12 de enero de 2027.', 'Es la demo de Bonkworks. No da acceso al juego de FLEXUS.'],
  it: ['Un altro gioco per 1–6 persone, previsto per il 12 gennaio 2027.', 'Demo di Bonkworks. Non dà accesso al gioco di FLEXUS.'],
  'pt-BR': ['Outro jogo para 1 a 6 pessoas, previsto para 12 de janeiro de 2027.', 'Demo da Bonkworks. Ela não dá acesso ao jogo da FLEXUS.'],
  ko: ['Bonkworks에서 만든 별개의 1~6인용 게임입니다.', 'Bonkworks의 데모입니다. FLEXUS 게임에는 접속할 수 없습니다.'],
  ja: ['Bonkworks が手がける1〜6人用の別作品です。', 'Bonkworks の体験版です。FLEXUS の作品は遊べません。'],
};
const ps5 = {
  fr: 'Pour la PS5, utilisez le lien vers le PlayStation Store français en haut de page. Cet outil reconnaît les liens Steam et Roblox.',
  it: 'Per PS5 usa il link al PlayStation Store italiano in cima alla pagina. Qui puoi riconoscere i giochi per Steam e Roblox.',
  es: 'Para PS5, usa el enlace a PlayStation Store España al principio de la guía. Aquí puedes identificar juegos de Steam y Roblox.',
  'pt-BR': 'Para PS5, use o link da PlayStation Store brasileira no início da página. Aqui você identifica jogos da Steam e do Roblox.',
};

export default function GuideCheck({ lang, guideKind, title }: { lang: Guide['lang']; guideKind: Guide['kind']; title: string }) {
  const [input, setInput] = useState('');
  const [match, setMatch] = useState<Match>();
  const [label, action, example, unknown, flexus, chaos, roblox, open, privacy] = wording[lang];
  const [buckle, demo] = bonkworks[lang];
  const product = match && match !== 'unknown' ? games[match] : null;
  return (
    <div className="guide-check" id="check">
      <h3>{title}</h3>
      <p>{guideKind === 'ps5' && lang in ps5 ? ps5[lang as keyof typeof ps5] + ' ' : ''}{privacy}</p>
      <form onSubmit={event => { event.preventDefault(); setMatch(identify(input)); }}>
        <label htmlFor="listing-url">{label}</label>
        <div>
          <input id="listing-url" autoComplete="off" spellCheck={false} value={input} placeholder="4534960"
            onChange={event => { setInput(event.target.value); setMatch(undefined); }} />
          <button className="button" type="submit">{action}</button>
        </div>
      </form>
      <div className="guide-samples">{example}
        {Object.values(games).map(([id]) =>
          <button key={id} type="button" onClick={() => { setInput(id); setMatch(identify(id)); }}>{id}</button>
        )}
      </div>
      <div role="status" aria-live="polite" aria-atomic="true">
        {match === 'unknown' && <p>{unknown}</p>}
        {product && match && match !== 'unknown' && <p>
          <strong>{product[1]}</strong> {{ flexus, chaos, roblox, buckle, demo }[match]} <a href={product[2]}>{open}</a>
        </p>}
      </div>
    </div>
  );
}
