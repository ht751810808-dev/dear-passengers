import PlatformGuide, { guideMetadata, type Guide } from '@/components/PlatformGuide';

const store = 'https://store.playstation.com/fr-fr/search/dear%20passengers';
const steam = 'https://store.steampowered.com/app/4534960/Dear_Passengers/?l=french';
const qa = 'https://store.steampowered.com/news/app/4534960/view/675133527946167235';
const calendar = '/fr/dear-passengers-date-de-sortie/';

const guide: Guide = {
  lang: 'fr',
  kind: 'ps5',
  path: '/fr/dear-passengers-ps5/',
  title: 'Dear Passengers PS5 en France | Sortie et PlayStation Store',
  description: 'Dear Passengers PS5 reste sans date en France. Vérifiez la boutique PlayStation, le statut des précommandes et ce que le calendrier PC change pour votre groupe.',
  heading: 'Dear Passengers PS5 sortira-t-il en France ?',
  eyebrow: 'PLAYSTATION 5 · FRANCE',
  intro: 'FLEXUS n’a annoncé aucune version PS5. Au 31 décembre 2026, nous n’avons trouvé ni fiche du jeu sur le PlayStation Store français, ni prix, ni précommande. La sortie prévue entre janvier et mars 2027 concerne le PC Windows sur Steam.',
  imageAlt: 'Un avion perd ses bagages en vol, illustration du guide Dear Passengers PS5 en France',
  primary: ['Vérifier le PlayStation Store français', store],
  secondary: ['Voir le calendrier PC', calendar],
  stats: [
    ['Sortie PS5', 'Non annoncée'],
    ['Prix en France', 'Inconnu'],
    ['Version annoncée', 'PC Windows'],
  ],
  table: {
    title: 'Dear Passengers PS5 et PC, que pouvez-vous faire aujourd’hui ?',
    headers: ['Votre projet', 'Sur PlayStation 5', 'Sur PC Windows'],
    rows: [
      ['Suivre le jeu', 'Aucune fiche française identifiée', 'Liste de souhaits Steam'],
      ['Fixer une soirée', 'Aucune date annoncée', 'Premier trimestre 2027, jour inconnu'],
      ['Acheter en euros', 'Aucune précommande vérifiée', 'Prix à venir'],
      ['Essayer une démo', 'Aucun essai annoncé', 'Pas de démo publique de FLEXUS'],
      ['Former un équipage', 'Multijoueur non confirmé', 'Jusqu’à quatre en coopération en ligne'],
    ],
  },
  sections: [
    {
      id: 'boutique',
      title: 'Où chercher Dear Passengers PS5 dans la boutique française ?',
      paragraphs: [
        'Depuis la console, ouvrez le PlayStation Store et tapez simplement « Dear Passengers ». Sur téléphone, le premier bouton de ce guide ouvre la même recherche dans la boutique française. Vérifiez la région affichée avant de comparer des prix ou de partager un lien avec vos amis.',
        'Lors de notre recherche, la boutique proposait notamment Oh Deer et Dear Esther. Un mot proche dans le titre suffit à les faire remonter. Aucun des sept résultats examinés ne correspondait au jeu de FLEXUS dans lequel vous pilotez un avion pendant que vos amis tentent de maintenir l’ordre en cabine.',
        'Si une fiche Dear Passengers PS5 apparaît, ouvrez-la et cherchez la mention PS5 à côté du nom du produit. Regardez ensuite qui publie le jeu et ce que contient l’offre. Une bande originale ou un supplément peut aussi figurer dans les résultats. En cas de doute, cherchez un lien vers cette fiche dans les annonces de FLEXUS.',
      ],
      link: ['Relancer la recherche dans la boutique française', store],
      caption: 'Vue de travail dans Unity. Les repères autour des passagers montrent la scène en cours de développement. L’image ne permet pas d’identifier une console.',
    },
    {
      id: 'demo',
      title: 'Une vidéo montre une démo gratuite. De quel jeu s’agit-il ?',
      paragraphs: [
        'Demandez à la personne qui a publié la vidéo de vous envoyer le lien du jeu. Dans une adresse Steam, le numéro qui suit « /app/ » distingue deux titres très proches. Collez le lien dans le vérificateur ci-dessus pour lire le nom du studio sans ouvrir l’adresse reçue.',
        'Le numéro 4534960 correspond à Dear Passengers de FLEXUS. Si votre ami vous envoie 5734740, vous regardez la démo de ALL PASSENGERS BUCKLE UP, développée par Bonkworks. Le jeu complet de cette équipe porte le numéro 5604610. Vous pouvez essayer sa démo sur PC sans obtenir le moindre accès au jeu de FLEXUS.',
        'Pour un éventuel essai de Dear Passengers PS5, il faudrait une annonce précisant la console, les dates et les conditions d’accès. Les tests fermés évoqués par FLEXUS le 2 octobre ne donnent pour le moment aucun moyen de télécharger le jeu depuis une PS5.',
      ],
      link: ['Comparer avec la fiche Steam de FLEXUS', steam],
      caption: 'Le numéro 4534960 identifie la fiche PC de FLEXUS. Il ne sert pas de code de téléchargement sur le PlayStation Store.',
    },
    {
      id: 'sortie',
      title: 'Dear Passengers PS5 a-t-il une date de sortie en 2027 ?',
      paragraphs: [
        'Aucune date de sortie sur PlayStation n’a été communiquée. La fiche Steam indiquait auparavant 2026. Elle affiche à présent le premier trimestre 2027. Même pour la version PC, FLEXUS n’a donné ni jour de lancement ni heure de déblocage en France.',
        'Le 12 janvier 2027 circule aussi dans les discussions sur les jeux d’avion. Cette date figure sur la fiche de Bonkworks. Pour faire le tri dans les annonces, regardez le nom du studio avant d’ajouter la date à votre agenda.',
        'Une annonce de portage et une date de lancement sont deux informations distinctes. Si le studio mentionne une version Dear Passengers PS5 sans préciser quand elle sortira, il restera encore à vérifier si la France est concernée et si les éditions PC et console arrivent en même temps.',
      ],
      link: ['Retrouver les étapes de l’annonce sur PC', calendar + '#calendrier'],
      caption: 'Janvier, février et mars composent la fenêtre de sortie sur Windows. Ce calendrier ne donne aucune échéance pour la PS5.',
    },
    {
      id: 'crossplay',
      title: 'Peut-on rejoindre des amis sur PC depuis une PS5 ?',
      paragraphs: [
        'Imaginons que trois amis jouent sur PC et que vous disposiez uniquement d’une PS5. La quatrième place dans leur équipage ne suffit pas pour les rejoindre. Il faudrait à la fois une version pour votre console et la possibilité de se connecter aux mêmes salons que sur PC.',
        'FLEXUS décrit des invitations entre amis et des codes de salon pour la coopération en ligne. Ces indications expliquent comment réunir un groupe dans la version annoncée. Elles ne confirment ni le jeu multiplateforme, aussi appelé crossplay, ni le partage des sauvegardes entre un compte Steam et un compte PlayStation.',
        'Si vous jouez à deux sur le même canapé, attendez également une mention explicite du jeu local. Deux manettes et un grand écran ne garantissent pas un mode en écran partagé. Pour votre prochaine soirée, choisissez un jeu dont la fiche précise le nombre de joueurs hors ligne.',
      ],
      link: ['Lire les réponses de FLEXUS sur la coopération (en anglais)', qa],
      caption: 'Un pilote en solo ou un équipage de deux à quatre personnes en ligne sur PC. La capacité d’un salon Dear Passengers PS5 reste inconnue.',
    },
    {
      id: 'manette',
      title: 'Peut-on jouer avec une DualSense ?',
      paragraphs: [
        'Le studio prévoit la prise en charge des manettes sur PC. Il manque encore une liste des modèles testés et des fonctions disponibles. Si vous comptez utiliser votre DualSense sur ordinateur, vérifiez les indications du jeu au lancement, notamment pour les commandes de vol et les interactions en cabine.',
        'Les icônes de touches visibles dans une vidéo peuvent provenir d’un ordinateur équipé d’une manette. Pour reconnaître une démonstration de Dear Passengers PS5, cherchez une présentation où le studio nomme la machine utilisée. Les gâchettes adaptatives, les vibrations et les trophées restent à confirmer séparément.',
      ],
      caption: 'Boutique, studio et plateforme indiqués sur la fiche disponible aujourd’hui. Une manette branchée à un ordinateur ne change aucun de ces trois éléments.',
    },
    {
      id: 'prix',
      title: 'Prix, précommande et abonnement PlayStation Plus',
      paragraphs: [
        'Aucun prix en euros n’a été annoncé pour Dear Passengers PS5. Si vous souhaitez offrir le jeu, attendez une fiche française qui précise l’édition et le contenu inclus. Une estimation en dollars convertie en euros ne permet pas de savoir combien vous paierez en France.',
        'La liste de souhaits de Steam est gratuite. Elle permet de suivre le jeu PC et ne réserve aucune copie sur console. Pour le moment, aucune offre PlayStation Plus, période d’essai réservée aux abonnés ou édition physique n’a été annoncée. Il est donc trop tôt pour choisir un abonnement en fonction de ce jeu.',
      ],
      link: ['Suivre le prix de la version PC en France', calendar + '#prix'],
    },
  ],
  faq: [
    { question: 'Le jeu est-il prévu sur PS4 ?', answer: 'FLEXUS n’a annoncé aucune version PS4. Une éventuelle sortie sur PS5 ne garantirait pas que le jeu fonctionne sur la génération précédente.' },
    { question: 'Dear Passengers PS5 sera-t-il disponible en français ?', answer: 'Aucune langue n’est annoncée sur console. Sur PC, le français manque encore à la liste des interfaces prises en charge sur Steam. La langue de la boutique peut différer de celle des menus, des voix et des sous-titres du jeu.' },
    { question: 'Existe-t-il un disque Dear Passengers PS5 à réserver ?', answer: 'Aucune édition sur disque n’a été annoncée. Avant de verser un acompte, vérifiez que le studio ou l’éditeur a présenté cette édition pour la France.' },
    { question: 'Comment suivre une éventuelle annonce de Dear Passengers PS5 ?', answer: 'Consultez les actualités de FLEXUS, puis recherchez le titre sur le PlayStation Store français. Une annonce permet de confirmer le projet. La fiche locale vous renseignera sur les conditions de vente dans votre région.' },
  ],
  sources: [
    ['Recherche du titre sur le PlayStation Store français', store],
    ['Dear Passengers sur Steam, plateformes et langues', steam],
    ['Questions et réponses de FLEXUS du 2 octobre 2026', qa],
    ['Actualités de FLEXUS sur Steam', 'https://steamcommunity.com/app/4534960/allnews/?l=french'],
    ['ALL PASSENGERS BUCKLE UP sur Steam', 'https://store.steampowered.com/app/5604610/?l=french'],
    ['Démo de Bonkworks sur Steam', 'https://store.steampowered.com/app/5734740/?l=french'],
  ],
  related: [
    ['Date de sortie, démo et prix sur PC', calendar],
    ['Les versions PlayStation (en anglais)', '/dear-passengers-playstation/'],
    ['Guide PS5 en anglais', '/dear-passengers-ps5/'],
  ],
};

export const metadata = guideMetadata(guide);

export default function Page() {
  return <PlatformGuide guide={guide} />;
}
