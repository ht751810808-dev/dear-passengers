import { officialUrls } from '@/lib/game-facts';
import PlatformGuide, { guideMetadata, type Guide } from '@/components/PlatformGuide';

const guide: Guide = {
  lang: 'fr',
  kind: 'release',
  path: '/fr/dear-passengers-date-de-sortie/',
  title: 'Dear Passengers : date de sortie au 1er trimestre 2027',
  description: 'Dear Passengers : date de sortie prévue entre janvier et mars 2027 sur PC. Retrouvez la fiche Steam, les projets de tests fermés et les infos sur la démo.',
  heading: 'Dear Passengers : date de sortie sur PC et démo',
  eyebrow: 'CALENDRIER DES SORTIES · FRANCE',
  intro: 'FLEXUS prévoit de sortir Dear Passengers sur PC entre janvier et mars 2027. La fiche Steam indiquait auparavant 2026. Au 31 décembre 2026, le studio n’a précisé ni le jour du lancement ni le prix en euros. Vous pouvez déjà ajouter le jeu à votre liste de souhaits.',
  imageAlt: 'Avion et bagages en plein vol sur la couverture du guide « Dear Passengers : date de sortie »',
  stats: [
    ['Sortie prévue', '1er trimestre 2027'],
    ['Plateforme', 'PC Windows'],
    ['Jour précis', 'À confirmer'],
  ],
  primary: ['Voir la fiche Steam en français', 'https://store.steampowered.com/app/4534960/Dear_Passengers/?l=french'],
  secondary: ['Lire les annonces de FLEXUS', 'https://steamcommunity.com/app/4534960/allnews/?l=french'],
  table: {
    title: 'Dear Passengers : date de sortie et accès au jeu',
    headers: ['Votre question', 'État actuel', 'Où vérifier'],
    rows: [
      ['Quand sort le jeu sur PC ?', 'Entre janvier et mars 2027', 'Fiche Steam du jeu'],
      ['À quelle heure en France ?', 'Horaire inconnu', 'Annonce de lancement de FLEXUS'],
      ['Quel prix en euros ?', 'Aucun tarif publié', 'Offre d’achat sur Steam'],
      ['Une démo est-elle disponible ?', 'Aucun téléchargement public', 'Page du jeu sur Steam'],
      ['Peut-on participer aux tests ?', 'Tests fermés prévus, inscriptions publiques indisponibles', 'Discord officiel du studio'],
      ['Une sortie sur console ?', 'Aucune date annoncée', 'Annonces de FLEXUS et boutiques des consoles'],
    ],
  },
  sections: [
    {
      id: 'jeu',
      title: 'Quelle version est annoncée en France ?',
      paragraphs: [
        'Le premier trimestre 2027 concerne le jeu de FLEXUS sur PC Windows. Avant le décollage, vous choisissez les passagers et le fret. En vol, il faut garder le cap, assurer le service en cabine et empêcher les bagages de se promener dans l’allée à la première turbulence.',
        'Aucune date n’est annoncée pour la PS5, la Xbox ou la Nintendo Switch. Il en va de même pour les téléphones et les tablettes. Le studio prévoit la prise en charge des manettes sur PC. Ce projet ne confirme aucun portage sur console.',
      ],
      link: ['Vérifier la disponibilité sur PS5 en France', '/fr/dear-passengers-ps5/'],
      caption: 'Dans l’éditeur Unity, des repères colorés entourent les passagers de chaque côté de l’allée.',
    },
    {
      id: 'steam',
      title: 'Comment retrouver la bonne fiche sur Steam ?',
      paragraphs: [
        'Pour retrouver la bonne fiche, cherchez le numéro 4534960 dans l’adresse. FLEXUS apparaît à la fois comme développeur et comme éditeur. Un jeu mobile portant un titre voisin peut déjà proposer un bouton d’installation sans que la version PC soit disponible.',
        'La boutique peut s’afficher en français même si les menus du jeu ne sont pas traduits. Le tableau des langues de Steam répertorie six interfaces, en anglais, arabe, chinois simplifié, japonais, turc et ukrainien. Le français n’y figure pas actuellement.',
        'Vous attendez une traduction pour décider de l’achat ? Vérifiez séparément les colonnes de l’interface, des voix et des sous-titres. Une bande-annonce sous-titrée ne permet pas de savoir si les consignes de vol seront lisibles en français.',
      ],
      link: ['Fiche de Dear Passengers, date de sortie et langues sur Steam', 'https://store.steampowered.com/app/4534960/Dear_Passengers/?l=french'],
      caption: 'Sur Steam, le numéro 4534960 et la double mention de FLEXUS permettent de reconnaître le jeu.',
    },
    {
      id: 'calendrier',
      title: 'Dear Passengers : date de sortie repoussée à 2027',
      paragraphs: [
        'La fiche Steam mentionnait d’abord 2026. En juillet, le fondateur du studio, Semen Kozyura, expliquait que l’équipe privilégierait la qualité du jeu si le calendrier devenait trop serré. Dans un entretien publié le 16 décembre par Outsider Gaming, Kiryl, responsable des opérations chez FLEXUS, explique que la bande-annonce a suscité des attentes qui ont poussé l’équipe à revoir ses ambitions à la hausse.',
        'Le 2 octobre, FLEXUS a répondu aux joueurs sur les essais et la coopération. Son message du 30 octobre pour Halloween, dernier billet visible sur Steam lors de notre vérification, n’a donné aucun jour de lancement.',
        'Le 27 décembre, nous avons relevé la mention du premier trimestre 2027 dans la boutique. La date de modification de la fiche reste inconnue. Si un autre site affiche le 31 mars sans citer le studio, il peut simplement avoir repris le dernier jour du trimestre.',
      ],
      link: ['Lire les actualités de Dear Passengers', 'https://steamcommunity.com/app/4534960/allnews/?l=french'],
      caption: 'Dear Passengers, date de sortie prévue au premier trimestre 2027. Le calendrier indique une période de trois mois.',
    },
    {
      id: 'amis',
      title: 'Combien de joueurs prévoir pour le premier vol ?',
      paragraphs: [
        'Si vous êtes deux, vous avez déjà de quoi former un équipage. Dans sa séance de questions-réponses du 2 octobre, FLEXUS indique que la limite actuelle est de quatre personnes en ligne. Les amis pourront se rejoindre sur invitation ou à l’aide d’un code de salon. Steam mentionne aussi un mode solo.',
        'À deux, l’un peut surveiller la trajectoire pendant que l’autre s’occupe de la cabine. À quatre, vous pouvez séparer le service des passagers de la surveillance des bagages. Le studio ne prévoit pas de classes fixes pour le moment.',
        'Pour une soirée à cinq, prévoyez une solution de repli. FLEXUS envisage des groupes plus grands, sans s’engager à les proposer dès le lancement. Steam ne mentionne pas de mode en écran partagé.',
      ],
      link: ['Lire les réponses de FLEXUS du 2 octobre (en anglais)', 'https://store.steampowered.com/news/app/4534960/view/675133527946167235'],
      caption: 'Le mode solo et la coopération en ligne figurent sur Steam. La limite de quatre vient de la réponse du studio.',
    },
    {
      id: 'demo',
      title: 'Démo de Dear Passengers : date de sortie et tests fermés',
      paragraphs: [
        'FLEXUS avait évoqué une démo publique après la Gamescom 2026. La présence du studio au salon est documentée, mais la fiche Steam ne propose toujours aucun bouton pour télécharger cette démo. Aucune date n’a été communiquée pour sa mise à disposition.',
        'La démo déjà jouable sous le numéro 5734740 appartient à ALL PASSENGERS BUCKLE UP. Le studio Bonkworks prévoit la sortie de son propre jeu le 12 janvier 2027. Pour suivre celui de FLEXUS, gardez la fiche 4534960.',
        'Pour les tests fermés, le studio conseille de surveiller son Discord officiel. Partez des liens publiés par FLEXUS. Si une invitation arrive, vérifiez le nom du jeu, les dates de la session et les conditions de participation avant de faire des projets.',
        'Steam n’affiche aucun formulaire public de demande d’accès au Playtest. Un code de salon sert à rejoindre des amis dans le jeu. Il ne donne pas accès à un test privé.',
      ],
      link: ['Voir les conditions d’accès à la démo et aux tests (en anglais)', '/dear-passengers-demo/'],
      caption: 'Si une démo est annoncée, vérifiez sur Steam que la fiche indique bien FLEXUS comme studio et Windows comme plateforme.',
    },
    {
      id: 'prix',
      title: 'Dear Passengers : date de sortie, prix et précommande',
      paragraphs: [
        'Deux questions restent ouvertes pour Dear Passengers : date de sortie exacte et prix en euros. FLEXUS a annoncé plus de 3 millions d’ajouts aux listes de souhaits lors de la présentation du studio pour Games Gathering Kyiv. Le 27 décembre 2026, le jeu occupait la deuxième place du classement des jeux les plus souhaités sur Steam. Ce rang peut changer.',
        'Si vous prévoyez un achat à plusieurs, attendez de voir les offres dans votre région avant de répartir les frais. Les quatre places d’un salon ne vous renseignent ni sur le nombre de licences comprises dans une offre ni sur le prix de chaque exemplaire.',
      ],
      link: ['Consulter le point sur le prix (en anglais)', '/dear-passengers-price/'],
    },
    {
      id: 'configuration',
      title: 'Votre PC est-il prêt pour le décollage ?',
      paragraphs: [
        'En attendant une date plus précise, comparez votre machine à la configuration minimale indiquée sur Steam. FLEXUS mentionne Windows 10 en 64 bits, un Intel Core i5 à 2,5 GHz ou équivalent et 8 Go de mémoire vive. Côté graphique, la fiche cite une GeForce GTX 1060 ou une Radeon RX 6600 XT et DirectX 12.',
        'Prévoyez au moins 4 Go d’espace libre. La taille du téléchargement peut être différente. Le studio n’a pas publié de configuration recommandée ou de résultat de performance permettant de prévoir la fluidité sur un ordinateur portable.',
      ],
      link: ['Comparer la configuration minimale (en anglais)', '/dear-passengers-system-requirements/'],
    },
    {
      id: 'heure',
      title: 'À quelle heure le jeu sera-t-il disponible à Paris ?',
      paragraphs: [
        'Pour programmer un rappel, il manque encore le jour et l’heure de déblocage. Une fois le jour connu, vérifiez si l’annonce précise le fuseau horaire ou si Steam affiche un compte à rebours dans votre région.',
        'Si vous jouez avec des amis au Québec, une annonce qui indique simplement « vendredi » ne suffit pas pour organiser la soirée. Vérifiez l’heure de déblocage dans les deux boutiques et indiquez les heures de Paris et de Montréal dans l’invitation.',
      ],
      link: ['Calendrier de Dear Passengers, date de sortie et démo (en anglais)', '/dear-passengers-release-date/'],
    },
  ],
  faq: [
    {
      question: 'Dear Passengers : date de sortie identique en France et ailleurs ?',
      answer: 'Steam indique le premier trimestre 2027 pour la version Windows. FLEXUS n’a donné ni date particulière pour la France ni heure de déblocage mondiale.',
    },
    {
      question: 'Le jeu sort-il dès le 1er janvier 2027 ?',
      answer: 'Aucun jour n’est fixé. Le 1er janvier ouvre la période annoncée sur Steam et le 31 mars la termine. Le studio peut encore modifier son calendrier.',
    },
    {
      question: 'Est-ce que Dear Passengers sera gratuit ?',
      answer: 'FLEXUS n’a encore annoncé ni tarif ni formule de jeu gratuit. La liste de souhaits ne donne aucun droit d’accès au jeu.',
    },
    {
      question: 'Le jeu sera-t-il en français ?',
      answer: 'Le français ne figure pas dans les six langues d’interface listées au dernier contrôle. Aucune piste audio ni aucun sous-titre en français ne sont indiqués.',
    },
    {
      question: 'Peut-on déjà télécharger la démo ?',
      answer: 'Aucun lien de téléchargement public n’apparaît sur Steam. Le studio a aussi évoqué des tests fermés et renvoie vers son Discord pour les annonces.',
    },
    {
      question: 'Quelle annonce faut-il surveiller pour organiser le premier vol ?',
      answer: 'Attendez que Steam indique le jour et l’heure de déblocage du jeu complet. Un test fermé peut ne concerner qu’une partie de vos amis.',
    },
    {
      question: 'Dear Passengers : date de sortie sur PS5, Xbox ou Switch ?',
      answer: 'FLEXUS n’a confirmé aucune de ces versions. Le premier trimestre 2027 concerne uniquement le jeu Windows distribué sur Steam.',
    },
  ],
  sources: [
    ['Entretien avec FLEXUS sur le report (en anglais)', 'https://outsidergaming.com/dear-passengers-copycat-steam/'],
    ['La démo de Bonkworks sur Steam', 'https://store.steampowered.com/app/5734740/?l=french'],
    ['Présentation de FLEXUS par Games Gathering Kyiv', officialUrls.kyivWishlists],
    ['Classement des listes de souhaits sur Steam', officialUrls.steamTopWishlists],
    ['Fiche officielle de Dear Passengers, date de sortie sur PC', 'https://store.steampowered.com/app/4534960/Dear_Passengers/?l=french'],
    ['Actualités du studio sur Steam', 'https://steamcommunity.com/app/4534960/allnews/?l=french'],
    ['Questions-réponses de FLEXUS du 2 octobre (en anglais)', 'https://store.steampowered.com/news/app/4534960/view/675133527946167235'],
    ['Entretien avec Semen Kozyura (en ukrainien)', 'https://gamedev.dou.ua/articles/dear-passengers-interview/'],
    ['Entretien sur la démo (en anglais)', 'https://dev.ua/en/news/dear-passengers-1784100084'],
  ],
  related: [
    ['Guide du téléchargement sur PC (en anglais)', '/dear-passengers-download/'],
    ['Nombre de joueurs en coopération (en anglais)', '/dear-passengers-player-count/'],
    ['Le jeu sur Steam (en anglais)', '/dear-passengers-steam/#compare-games'],
    ['Studio et équipe de développement (en anglais)', '/dear-passengers-developer-flexus/'],
  ],
};

export const metadata = guideMetadata(guide);

export default function Page() {
  return <PlatformGuide guide={guide} />;
}
