'use client';

import { useState } from 'react';
import type { Guide } from './PlatformGuide';

const games = {
  flexus: ['4534960', 'FLEXUS · Dear Passengers', 'https://store.steampowered.com/app/4534960/Dear_Passengers/'],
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
    if (app === games.chaos[0]) return 'chaos';
  }
  if (['www.roblox.com', 'roblox.com'].includes(url.hostname) &&
      /^\/(?:[a-z]{2}(?:-[a-z]{2})?\/)?games\/123652716967642(?:\/|$)/i.test(url.pathname)) return 'roblox';
  return 'unknown';
}

const wording = {
  en: ['Steam or Roblox link, or numeric ID', 'Check', 'Try an ID', 'No match. Use a full Steam or Roblox link or one of the three IDs below.', 'Windows PC · Planned for Q1 2027.', 'A different Steam game. Its release and price are separate.', 'A separate Roblox experience with its own creator.', 'View listing', 'The check compares the address locally. It never opens your link.'],
  fr: ['Lien Steam ou Roblox, ou identifiant numérique', 'Vérifier', 'Essayer un numéro', 'Aucune correspondance. Collez le lien complet ou essayez un des trois numéros.', 'PC Windows · Sortie prévue au premier trimestre 2027.', 'Autre jeu Steam, avec son propre calendrier et son propre prix.', 'Expérience Roblox créée par une autre équipe.', 'Ouvrir la fiche', 'La comparaison se fait sur votre appareil, sans ouvrir le lien saisi.'],
  it: ['Link di Steam o Roblox o ID numerico', 'Verifica', 'Prova un ID', 'Nessuna corrispondenza. Usa il link completo o uno dei tre codici qui sotto.', 'PC Windows · Uscita prevista nel primo trimestre 2027.', 'È un altro gioco su Steam, con data e prezzo propri.', 'Esperienza Roblox di un altro autore.', 'Apri la scheda', 'Il controllo avviene sul dispositivo senza aprire il link inserito.'],
  es: ['Enlace de Steam o Roblox o identificador numérico', 'Comprobar', 'Prueba un código', 'Sin coincidencias. Usa la dirección completa o uno de los tres códigos.', 'PC Windows · Lanzamiento previsto para el primer trimestre de 2027.', 'Es otro juego de Steam con su propia fecha y precio.', 'Una experiencia de Roblox de otro creador.', 'Ver ficha', 'La comprobación se hace en tu dispositivo sin abrir el enlace que pegues.'],
  'pt-BR': ['Link da Steam ou do Roblox ou ID numérico', 'Conferir', 'Teste um ID', 'Sem correspondência. Cole o link completo ou use um dos três códigos.', 'PC Windows · Lançamento previsto para o primeiro trimestre de 2027.', 'Outro jogo da Steam, com data e preço próprios.', 'Uma experiência do Roblox feita por outro criador.', 'Abrir página', 'A comparação acontece no seu dispositivo sem abrir o link informado.'],
};
const ps5 = {
  it: 'Per PS5 usa il link al PlayStation Store italiano in cima alla pagina. Qui puoi riconoscere i giochi per Steam e Roblox.',
  es: 'Para PS5, usa el enlace a PlayStation Store España al principio de la guía. Aquí puedes identificar juegos de Steam y Roblox.',
  'pt-BR': 'Para PS5, use o link da PlayStation Store brasileira no início da página. Aqui você identifica jogos da Steam e do Roblox.',
};

export default function GuideCheck({ lang, guideKind, title }: { lang: Guide['lang']; guideKind: Guide['kind']; title: string }) {
  const [input, setInput] = useState('');
  const [match, setMatch] = useState<Match>();
  const [label, action, example, unknown, flexus, chaos, roblox, open, privacy] = wording[lang];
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
          <strong>{product[1]}</strong> {{ flexus, chaos, roblox }[match]} <a href={product[2]}>{open}</a>
        </p>}
      </div>
    </div>
  );
}
