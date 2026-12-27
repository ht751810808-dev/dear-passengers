import { officialUrls } from '@/lib/game-facts';

export type CzechFaq = { question: string; answer: string };
export type CzechSection = { id: string; kicker: string; heading: string; paragraphs: string[]; bullets?: string[] };
export type CzechGuide = {
  slug: string;
  englishPath?: string;
  modifiedDate?: string;
  verifiedDate?: string;
  keyword: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  answer: string;
  note: string;
  heroImage: string;
  heroAlt: string;
  confirmed: string[];
  unknown: string[];
  sections: CzechSection[];
  localContext: string[];
  faqs: CzechFaq[];
  related: string[];
};

const sharedUnknown = ['Přesné datum vydání a cena', 'Hra ve více než čtyřech', 'Verze pro konzole', 'Česká lokalizace přímo ve hře'];

export const czechGuides: CzechGuide[] = [
  {
    slug: 'hra-dear-passengers', englishPath: '/game-dear-passengers/', keyword: 'hra Dear Passengers',
    title: 'Hra Dear Passengers: co je zač, hratelnost a vydání',
    description: 'Hra Dear Passengers česky: ověřený přehled kooperativního letu, rolí posádky, vydání, dema, PC požadavků a podpory češtiny.',
    eyebrow: 'PŘEHLED HRY · OVĚŘENÁ FAKTA', h1: 'Hra Dear Passengers: co je zač a co už opravdu víme?',
    intro: 'Hra Dear Passengers je připravovaná kooperativní komedie o posádce katastrofální aerolinky. Český hráč ale v tuto chvíli naráží hlavně na anglické výsledky, neověřená data a stránky slibující stažení. Tento přehled proto odděluje údaje ze služby Steam a vyjádření studia FLEXUS od dohadů.',
    answer: 'Dear Passengers je připravovaná hra studia FLEXUS pro Windows. Posádka vybírá cestující a náklad, pilotuje letadlo a řeší mimořádné události v kabině. Hrát půjde sólo nebo online až ve čtyřech. Steam uvádí první čtvrtletí roku 2027. Přesný den, cena ani čeština zatím nejsou potvrzené.',
    note: 'Název Dear Passengers je značka hry a nepřekládáme jej jako „Vážení cestující“. Česká část DearPassengers.net je nezávislý redakční průvodce; neznamená to, že hra samotná už podporuje češtinu.',
    heroImage: '/images/hero-bg.webp', heroAlt: 'Oficiální scéna ze hry Dear Passengers pro český přehled',
    confirmed: ['Vývojářem i vydavatelem je FLEXUS', 'Potvrzenou platformou je Windows PC a obchodem Steam', 'Režim pro jednoho hráče a online kooperace', 'Plánované vydání v prvním čtvrtletí roku 2027'], unknown: sharedUnknown,
    sections: [
      { id: 'o-hre', kicker: 'ZÁKLADNÍ KONCEPT', heading: 'O čem je hra Dear Passengers?', paragraphs: [
        'Hra Dear Passengers staví jeden let na několika propojených povinnostech. Ještě před startem posádka rozhoduje, které cestující a jaký náklad vezme na palubu. Rizikovější volba může přinést vyšší odměnu, ale také více problémů. Po vzletu jeden člen posádky řídí letadlo, zatímco ostatní roznášejí jídlo a pití, hlídají kabinu a snaží se zabránit tomu, aby se drobný problém změnil v katastrofu.',
        'Fyzika propojuje kokpit s kabinou. Turbulence, vzdušné kapsy nebo prudký manévr mohou rozházet zavazadla, cestující i volné předměty. To je potvrzený základ hry Dear Passengers. Neznamená to však automaticky realistický letecký simulátor, licencovaná letadla, kariéru nebo podrobnou ekonomiku; takové systémy FLEXUS dosud nepopsal.'
      ]},
      { id: 'stav', kicker: 'AKTUÁLNÍ STAV', heading: 'Kdy a kde hra Dear Passengers vyjde?', paragraphs: [
        'Steam změnil plánované vydání na první čtvrtletí roku 2027. Přesný den ani měsíc zatím neuvádí. Hra má vyjít na PC s Windows. Verze pro PlayStation, Xbox, Nintendo Switch, macOS ani Linux studio zatím neoznámilo.',
        'Ve službě Steam lze hru přidat do seznamu přání. Veřejné demo tam zatím není ke stažení. FLEXUS mluvil o plánovaném demu, ale plán není hotový produkt. Bez aktivního tlačítka ve službě Steam nebo přímého odkazu od studia nelze tvrdit, že je testovací verze dostupná.'
      ]},
      { id: 'overeni', kicker: 'JAK SE NESPLÉST', heading: 'Jak poznat správnou hru Dear Passengers?', paragraphs: [
        'Kontrolujte vývojáře FLEXUS, Steam App ID 4534960 a platformu Windows. Podobný název používají i jiné mobilní aplikace, které s PC projektem FLEXUS nesouvisejí. Nabídka APK, cracku, torrentu nebo údajně hotové plné verze není důkazem oficiální distribuce.',
        'Pro konkrétní otázku použijte samostatný český přehled: [[/cs/dear-passengers-datum-vydani/|datum vydání]], [[/cs/dear-passengers-demo/|stav dema]], [[/cs/dear-passengers-stahnout/|bezpečné stažení]] nebo [[/cs/dear-passengers-cestina/|podpora češtiny]]. Každá stránka řeší jiný záměr a neopakuje stejný obecný text.'
      ]},
    ],
    localContext: ['V českém vyhledávání je přirozené spojení „hra Dear Passengers“ nebo otázka „co je Dear Passengers za hru“. Brand zůstává anglicky; slovo „hra“ pouze objasňuje, že nejde o frázi z palubního hlášení.', 'Výraz „letecký simulátor“ může pomoci s orientací, ale bez detailů o letovém modelu je přesnější mluvit o kooperativní hře s pilotováním, fyzikou a obsluhou kabiny.'],
    faqs: [
      { question: 'Co je Dear Passengers za hru?', answer: 'Připravovaná hra FLEXUS o pilotování letadla a práci posádky v chaotické kabině.' },
      { question: 'Kdy hra Dear Passengers vyjde?', answer: 'Steam uvádí první čtvrtletí roku 2027. Přesné datum zatím neznáme.' },
      { question: 'Na čem půjde Dear Passengers hrát?', answer: 'Potvrzený je pouze Windows PC a obchod Steam.' },
      { question: 'Půjde hrát sólo?', answer: 'Ano, Steam uvádí režim pro jednoho hráče, ale jeho provedení zatím neznáme.' },
      { question: 'Má hra kooperaci?', answer: 'Ano. V online kooperaci mohou podle studia FLEXUS hrát až čtyři lidé.' },
      { question: 'Bude Dear Passengers česky?', answer: 'Aktuální tabulka jazyků ve službě Steam označuje češtinu jako nepodporovanou.' },
    ], related: ['dear-passengers-jak-hrat', 'dear-passengers-datum-vydani', 'dear-passengers-demo', 'dear-passengers-cestina', 'dear-passengers-pocet-hracu'],
  },
  {
    slug: 'dear-passengers-jak-hrat', englishPath: '/dear-passengers-gameplay/', keyword: 'Dear Passengers jak hrát',
    title: 'Dear Passengers: jak hrát, pilotovat a zvládnout kabinu',
    description: 'Dear Passengers jak hrát: ověřený herní cyklus, pilot a palubní posádka, sólo, online kooperace a dosud neznámé mechaniky.',
    eyebrow: 'HRATELNOST · BEZ DOMNĚNEK', h1: 'Dear Passengers: jak hrát a co dělá posádka?',
    intro: 'Dotaz „Dear Passengers jak hrát“ může znamenat ovládání letadla, práci v kabině i hraní s přáteli. Oficiální materiály už ukazují základní průběh letu, ale nezveřejnily ovládací schéma, tutoriál, postup kampaní ani přesná pravidla jednotlivých rolí.',
    answer: 'V Dear Passengers posádka nejdříve vybírá cestující a náklad. Za letu jeden hráč pilotuje a ostatní obsluhují kabinu a řeší problémy s nákladem. Hrát půjde i sólo. V online kooperaci mohou být v jedné skupině až čtyři hráči.',
    note: 'FLEXUS potvrdil, že letadlo půjde přímo ovládat. Z této věty ale nelze odvodit profesionální model letu, podporu leteckého joysticku ani konkrétní hloubku kokpitu.',
    heroImage: '/images/dear-passengers-unity-flight.webp', heroAlt: 'Vývojový záběr letadla Dear Passengers v Unity, nikoli finální rozhraní',
    confirmed: ['Pilotování letadla', 'Práce v kokpitu i kabině', 'Fyzika cestujících, nákladu a předmětů', 'Sólo a online kooperace'], unknown: ['Výchozí rozložení kláves a seznam ovladačů', 'Hloubka letového modelu', 'Počet misí a ukládání', 'Posádka větší než čtyři lidé'],
    sections: [
      { id: 'prubeh', kicker: 'HERNÍ CYKLUS', heading: 'Jak probíhá let v Dear Passengers?', paragraphs: [
        'Před startem tým vybírá cestující a náklad. Oficiální popis spojuje větší riziko s vyšší odměnou, takže složení letu pravděpodobně ovlivní jeho obtížnost. Zatím však nebylo ukázáno hotové menu zakázek, měna, obchod s vylepšeními ani dlouhodobá kampaň. Tyto prvky proto nelze vydávat za potvrzenou součást hry.',
        'Po startu se práce rozděluje mezi kokpit a kabinu. Pilot reaguje na let a počasí, zatímco palubní tým obsluhuje cestující, drží náklad pod kontrolou a řeší události. Hlavní myšlenkou je, že rozhodnutí jednoho člověka vytvoří práci ostatním. Podmínky vítězství, prohry a hodnocení letu stále neznáme.'
      ]},
      { id: 'role', kicker: 'PILOT A KABINA', heading: 'Co dělá pilot a co palubní posádka?', paragraphs: [
        'Pilot ovládá letadlo a musí reagovat na podmínky letu. FLEXUS výslovně uvedl, že nepůjde jen o několik filmových tlačítek. Není ale potvrzena realistická avionika, řízení letového provozu, spotřeba paliva ani podpora volantu či leteckého kniplu.',
        'V kabině se podává jídlo a pití, pomáhá cestujícím, hlídají se zavazadla a řeší problémy. Oficiální materiály zatím neukazují uzamčené třídy postav. Bez dalších důkazů je vhodnější chápat pilota a palubní tým jako oblasti práce, nikoli jako definitivní systém povolání.'
      ]},
      { id: 'rezimy', kicker: 'HERNÍ REŽIMY', heading: 'Jak hrát Dear Passengers sólo a s přáteli?', paragraphs: [
        'Režim pro jednoho hráče je uveden přímo ve službě Steam. Nevíme, zda sólo hráč přepíná stanoviště, dostane pomoc umělé inteligence, nebo hraje upravené mise. Správná odpověď proto zní: sólo je potvrzené, ale způsob obsluhy celé posádky nikoli.',
        'FLEXUS potvrdil pozvánky a připojení pomocí kódu. Zmínil také hlasový chat na krátkou vzdálenost. Vyhledávání veřejných her a možnost připojit se za letu zatím nepopsal. Další podrobnosti najdete v přehledu [[/cs/dear-passengers-pocet-hracu/|počtu hráčů]].'
      ]},
    ],
    localContext: ['Čeští hráči hledají „jak hrát“, „jak se hraje“ a „gameplay“. Před vydáním je výraz „návod“ příliš silný, protože neexistuje veřejná finální verze s ověřitelnými postupy.', 'Anglické slovo gameplay je v české herní komunitě běžné, ale nadpis „jak hrát“ lépe odpovídá otázce a umožňuje přirozeně vysvětlit, co je potvrzené a co chybí.'],
    faqs: [
      { question: 'Jak se hraje Dear Passengers?', answer: 'Tým vybere cestující a náklad, rozdělí pilotování a práci v kabině a během letu reaguje na fyziku, počasí a mimořádné situace.' },
      { question: 'Lze letadlo opravdu pilotovat?', answer: 'Ano, přímé ovládání letadla je potvrzené, přesná hloubka simulace ale ne.' },
      { question: 'Má Dear Passengers singleplayer?', answer: 'Ano, režim pro jednoho hráče je uveden ve službě Steam.' },
      { question: 'Je ve hře online kooperace?', answer: 'Ano. Do jedné hry se vejdou až čtyři hráči. Hrát můžete i ve dvojici.' },
      { question: 'Bude fungovat gamepad?', answer: 'FLEXUS plánuje podporu ovladačů a potvrdil možnost změnit přiřazení kláves. Seznam podporovaných modelů zatím nezveřejnil.' },
    ], related: ['hra-dear-passengers', 'dear-passengers-pocet-hracu', 'dear-passengers-systemove-pozadavky', 'dear-passengers-demo'],
  },
  {
    slug: 'dear-passengers-pocet-hracu', englishPath: '/dear-passengers-player-count/', keyword: 'Dear Passengers počet hráčů',
    title: 'Dear Passengers: počet hráčů, sólo a kooperace až ve čtyřech',
    description: 'Dear Passengers si zahrajete sami nebo online až ve čtyřech. FLEXUS popsal pozvánky, kódy pro připojení a hru ve dvojici.',
    eyebrow: 'POČET HRÁČŮ · OVĚŘENÝ STAV', h1: 'Dear Passengers: pro kolik hráčů hra je?',
    intro: 'Do jedné hry Dear Passengers se vejdou až čtyři hráči včetně toho, kdo místnost založil. Nemusíte ale sehnat celou čtveřici. FLEXUS počítá i s dvojicemi a Steam uvádí také režim pro jednoho hráče.',
    answer: 'Současný limit jsou čtyři lidé v jedné online hře. Přátele můžete pozvat nebo jim poslat kód místnosti. Studio zvažuje větší skupiny, ale pro vydání hry je zatím neslíbilo.',
    note: 'Počet hráčů uvedlo studio FLEXUS v odpovědích na dotazy hráčů 2. října 2026. Lokální kooperaci ani hraní napříč platformami zatím nepotvrdilo.',
    heroImage: '/images/hero-bg.webp', heroAlt: 'Posádka ve scéně Dear Passengers při práci v kabině',
    confirmed: ['Režim pro jednoho hráče', 'Online kooperace až ve čtyřech', 'Společné úkoly v kokpitu a kabině'], unknown: ['Skupiny nad čtyři hráče', 'Lokální kooperace a split-screen', 'Cross-play', 'Matchmaking a dedikované servery'],
    sections: [
      { id: 'co-vime', kicker: 'POTVRZENÉ REŽIMY', heading: 'Co Steam říká o počtu hráčů?', paragraphs: [
        'V části Funkce na Steamu najdete režim pro jednoho hráče a online kooperaci. Počet míst v online hře upřesnilo studio FLEXUS v odpovědích z 2. října.',
        'Ve dvojici může jeden hráč pilotovat a druhý se věnovat cestujícím. Ve čtyřech lze práci rozdělit i mezi obsluhu kabiny a zabezpečení nákladu. Jde o příklady rozdělení úkolů, nikoli povinné třídy postav.'
      ]},
      { id: 'solo', kicker: 'JEDEN HRÁČ', heading: 'Jak může fungovat Dear Passengers pro jednoho hráče?', paragraphs: [
        'Singleplayer je potvrzen, ale studio neukázalo, jak jediný člověk zvládne pilotování a kabinu. Možností je přepínání stanovišť, umělá inteligence, pauza nebo odlišně navržené mise. Žádnou z těchto variant však dnes nelze označit za oficiální.',
        'Český přehled proto neslibuje AI posádku ani jednodušší obtížnost. Samotná ikona singleplayeru říká pouze to, že hra má nabídnout způsob hraní pro jednoho. Praktické hodnocení bude možné až po demu nebo podrobné ukázce.'
      ]},
      { id: 'sit', kicker: 'ONLINE FUNKCE', heading: 'Je potvrzen cross-play nebo lokální kooperace?', paragraphs: [
        'Ne. Potvrzená je pouze online kooperace na Windows PC. PlayStation, Xbox a Switch zatím potvrzené nejsou, takže ani cross-play mezi platformami nelze očekávat jako jistotu. Steam Remote Play Together, split-screen a hraní na jednom počítači nejsou uvedeny.',
        'FLEXUS popsal připojení přes pozvánku či kód a zmínil hlasovou komunikaci na krátkou vzdálenost. Zatím nevíme, jak bude fungovat vyhledávání veřejných her, připojení během letu nebo ukládání postupu hostů.'
      ]},
    ],
    localContext: ['Pokud vás je pět, počítejte s tím, že se podle současných pravidel všichni do jedné místnosti nevejdete.', 'Chcete-li hrát ve dvou na jednom počítači, vyčkejte na další vyjádření studia. Online kooperace sama o sobě neznamená podporu rozdělené obrazovky.'],
    faqs: [
      { question: 'Pro kolik hráčů je Dear Passengers?', answer: 'Hrát můžete sami nebo online až ve čtyřech. FLEXUS výslovně zmínil i hru ve dvojici.' },
      { question: 'Lze Dear Passengers hrát sólo?', answer: 'Ano, Steam potvrzuje režim pro jednoho hráče.' },
      { question: 'Má Dear Passengers online kooperaci?', answer: 'Ano, online kooperace je uvedena jako oficiální funkce.' },
      { question: 'Bude split-screen?', answer: 'Lokální kooperace ani rozdělená obrazovka nejsou potvrzené.' },
      { question: 'Bude cross-play?', answer: 'Cross-play zatím oznámen nebyl.' },
    ], related: ['dear-passengers-jak-hrat', 'hra-dear-passengers', 'dear-passengers-demo', 'dear-passengers-datum-vydani'],
  },
  {
    slug: 'dear-passengers-datum-vydani', englishPath: '/dear-passengers-release-date/', keyword: 'Dear Passengers datum vydání',
    title: 'Dear Passengers: datum vydání v prvním čtvrtletí 2027',
    description: 'Steam posunul plánované vydání Dear Passengers na první čtvrtletí 2027. Co se ví o přesném datu, ceně, demu a verzích pro konzole?',
    eyebrow: 'DATUM VYDÁNÍ · 1. ČTVRTLETÍ 2027', h1: 'Kdy vyjde Dear Passengers?',
    intro: 'Původní termín pro rok 2026 už neplatí. Steam nyní uvádí první čtvrtletí roku 2027. Hra má tedy vyjít mezi lednem a březnem.',
    answer: 'Dear Passengers má vyjít v prvním čtvrtletí roku 2027 na PC s Windows přes Steam. FLEXUS zatím neoznámil konkrétní měsíc, den ani cenu. Hru můžete přidat do seznamu přání, koupit ji zatím nelze.',
    note: 'Údaj na Steamu jsme ověřili 27. prosince 2026. Jde o datum naší kontroly. Samotná stránka neuvádí, kdy se termín změnil ani proč.',
    heroImage: '/images/hero-bg.webp', heroAlt: 'Ilustrace letadla a posádky ke hře Dear Passengers',
    confirmed: ['První čtvrtletí 2027', 'Windows PC ve službě Steam', 'Hru lze přidat do seznamu přání'], unknown: ['Přesný den a měsíc', 'Cena v eurech nebo korunách', 'Předběžný přístup', 'Datum případných konzolových verzí'],
    sections: [
      { id: 'oficialni', kicker: 'STRUČNÁ ODPOVĚĎ', heading: 'Jaké je oficiální datum vydání Dear Passengers?', paragraphs: [
        'Anglická zkratka Q1 2027 označuje leden až březen. Poslední den čtvrtletí není automaticky datem vydání. Totéž platilo pro údaj 31. prosince v některých databázích.',
        'V červencovém rozhovoru studio mluvilo o původním plánu. Pro dnešní odhad, kdy si hru budete moci zahrát, je rozhodující novější údaj přímo na Steamu.'
      ]},
      { id: 'pred-vydanim', kicker: 'CO BUDE PŘED VYDÁNÍM', heading: 'Vyjde před hrou demo nebo předběžný přístup?', paragraphs: [
        'FLEXUS v říjnu uvedl, že před vydáním plánuje uzavřené testy. Podrobnosti mají zájemci sledovat na Discordu. Na Steamu zatím není veřejné demo ani otevřená registrace do testu.',
        'Předběžný přístup není na kartě uveden. Dokud Steam nezobrazí označení Early Access nebo FLEXUS neoznámí konkrétní plán, není správné slibovat placený předčasný vstup. Aktuální kontrolu vede [[/cs/dear-passengers-demo/|česká stránka o demu]].'
      ]},
      { id: 'platformy', kicker: 'PLATFORMY A CENA', heading: 'Vyjde Dear Passengers na PS5, Xboxu nebo Switchi?', paragraphs: [
        'Potvrzen je Windows PC. Konzolové verze pro PlayStation 5, Xbox Series nebo Nintendo Switch na oficiální kartě nejsou. Stejně není potvrzen macOS, Linux nebo Steam Deck. Popularita hry může vést k otázkám o dalších platformách, ale nenahrazuje vývojářské oznámení.',
        'Cena není zveřejněna. Komunitní značka Free to play není cenové rozhodnutí vydavatele a nelze z ní odvodit, že hra bude zdarma. Samostatná stránka [[/cs/cena-dear-passengers/|cena hry Dear Passengers]] kontroluje částku, koruny, edice a slevy podle oficiální karty Steam.'
      ]},
    ],
    localContext: ['Přidáte-li si hru do seznamu přání na Steamu, můžete dostat upozornění na vydání.', 'Čas odemčení hry pro české hráče zatím není znám. Termín vydání plné verze také neurčuje datum případného dema.'],
    faqs: [
      { question: 'Kdy vyjde Dear Passengers?', answer: 'Podle Steamu v prvním čtvrtletí roku 2027. Přesný měsíc ani den zatím studio neoznámilo.' },
      { question: 'Je datum 31. prosince 2026 potvrzené?', answer: 'Ne. Steam už uvádí první čtvrtletí roku 2027.' },
      { question: 'Kolik bude Dear Passengers stát?', answer: 'Cena zatím zveřejněna nebyla.' },
      { question: 'Vyjde hra v předběžném přístupu?', answer: 'Early Access potvrzen není.' },
      { question: 'Vyjde hra na PS5 nebo Xboxu?', answer: 'Konzolové verze zatím potvrzené nejsou.' },
    ], related: ['dear-passengers-demo', 'dear-passengers-stahnout', 'hra-dear-passengers', 'dear-passengers-cestina'],
  },
  {
    slug: 'dear-passengers-demo', englishPath: '/dear-passengers-demo/', keyword: 'Dear Passengers demo',
    modifiedDate: '2026-12-27', verifiedDate: '27. 12. 2026',
    title: 'Dear Passengers demo: je už dostupné ke stažení?',
    description: 'Veřejné demo Dear Passengers zatím na Steamu není. FLEXUS plánuje uzavřené testy a doporučuje sledovat oznámení na Discordu.',
    eyebrow: 'DEMO · AKTUÁLNÍ DOSTUPNOST', h1: 'Je Dear Passengers demo už dostupné?',
    intro: 'Steam zatím nenabízí veřejné demo Dear Passengers ani otevřenou registraci do testu. Studio plánuje uzavřené testy před vydáním a doporučuje sledovat Discord.',
    answer: 'Při kontrole 27. 12. 2026 bylo možné hru jen přidat do seznamu přání. První čtvrtletí roku 2027 se týká vydání plné verze. Datum veřejného dema studio nesdělilo.',
    note: 'Pravidelně kontrolujeme Steam App ID 4534960 a oznámení FLEXUS. Účast studia na akci, interní build nebo přístup pro tvůrce není automaticky veřejné demo ani potvrzený veřejný hands-on.',
    heroImage: '/images/dear-passengers-unity-flight.webp', heroAlt: 'Vývojový záběr Dear Passengers u českého přehledu dostupnosti dema',
    confirmed: ['Účast FLEXUS na Gamescom 2026', 'Steam nenabízí veřejné demo ani Playtest', 'FLEXUS plánuje uzavřené testy'], unknown: ['Předvedení buildu Dear Passengers na Gamescom', 'Veřejný hands-on na výstavě', 'Datum, délka a obsah ukázky', 'Režimy a požadavky testovací verze'],
    sections: [
      { id: 'stav', kicker: 'STAV NA STEAMU', heading: 'Kde bude oficiální Dear Passengers demo?', paragraphs: [
        'Nejbezpečnější místo je oficiální karta Dear Passengers ve službě Steam. Veřejné demo se obvykle zobrazí jako samostatné tlačítko pro instalaci nebo propojená aplikace. Aktuální česká karta pouze oznamuje plánované vydání v prvním čtvrtletí roku 2027 a nabízí seznam přání.',
        'V odpovědích z 2. října FLEXUS popsal záměr uspořádat uzavřené testy. Zatím poslední zpráva na Steamu, halloweenský pozdrav z 30. října, neobsahuje odkaz k registraci. Gamescom skončil v srpnu. Samotná účast studia nezaručuje přístup k demu.'
      ]},
      { id: 'bezpecnost', kicker: 'BEZPEČNÉ OVĚŘENÍ', heading: 'Jak poznat pravé demo Dear Passengers?', paragraphs: [
        'Ověřte doménu store.steampowered.com, App ID 4534960 a vývojáře FLEXUS. Odkaz sdílený z oficiálního profilu studia může být další důkaz. Instalační archiv z úložiště, zkrácený odkaz nebo stránka požadující vypnutí antiviru důkazem není.',
        'DearPassengers.net nehostuje spustitelné soubory, generátory klíčů ani upravené verze. Pokud se objeví veřejné demo, odkážeme přímo na Steam a uvedeme datum kontroly. Bezpečný postup pro plnou hru popisuje [[/cs/dear-passengers-stahnout/|stránka ke stažení]].'
      ]},
      { id: 'ocekavani', kicker: 'CO DEMO NEPOTVRZUJE', heading: 'Co lze od dema očekávat?', paragraphs: [
        'Oficiální materiály hry zahrnují pilotování, práci v kabině, cestující, náklad, počasí a fyziku. Nevíme však, které části plánované demo obsahuje, jak dlouho trvá ani zda nabídne online kooperaci. Přítomnost funkce v plné hře nezaručuje její dostupnost v ukázce.',
        'Stejně není potvrzeno, zda postup z dema půjde přenést do plné verze. Před instalací je vhodné znovu ověřit systémové požadavky a jazykovou tabulku, protože testovací build se může od finální verze lišit.'
      ]},
    ],
    localContext: ['Čeští hráči používají „demo“, „demoverze“ i „ukázka“. Steam běžně pracuje s výrazem demo, proto jej zachováváme jako hlavní termín.', 'Slovo „ke stažení“ neznamená, že soubor existuje. Na stránce vždy stojí aktuální dostupnost hned v první odpovědi, aby nadpis nevytvářel falešný příslib.'],
    faqs: [
      { question: 'Je Dear Passengers demo ke stažení?', answer: 'Ne, veřejné demo zatím není na oficiální kartě Steam dostupné.' },
      { question: 'Bude demo vydáno?', answer: 'Studio mluvilo o veřejné ukázce a později také o uzavřených testech. Datum veřejného dema neoznámilo.' },
      { question: 'Bylo Dear Passengers hratelné na Gamescom?', answer: 'Účast FLEXUS je potvrzena, ale předvedení buildu Dear Passengers ani veřejný hands-on potvrzeny nejsou.' },
      { question: 'Bude demo zdarma?', answer: 'Cena ani podmínky ukázky nebyly oznámeny, takže u Dear Passengers není bezplatný přístup potvrzen.' },
      { question: 'Půjde demo hrát online?', answer: 'Obsah a režimy dema zatím nejsou popsané.' },
      { question: 'Kde dostanu upozornění?', answer: 'Přidejte si hru do seznamu přání ve službě Steam a sledujte kanály FLEXUS.' },
    ], related: ['dear-passengers-datum-vydani', 'dear-passengers-stahnout', 'dear-passengers-systemove-pozadavky', 'hra-dear-passengers'],
  },
  {
    slug: 'dear-passengers-stahnout', englishPath: '/dear-passengers-download/', keyword: 'Dear Passengers stáhnout',
    title: 'Dear Passengers stáhnout bezpečně: oficiální stav',
    description: 'Jak Dear Passengers stáhnout bezpečně: hra ani veřejné demo zatím nejsou vydané. Ověřte Steam, FLEXUS a vyhněte se falešným APK a crackům.',
    eyebrow: 'STAŽENÍ · BEZ FALEŠNÝCH ODKAZŮ', h1: 'Kde stáhnout Dear Passengers bezpečně?',
    intro: 'Dotaz „Dear Passengers stáhnout“ dnes nemá odkaz na hotovou hru. Dear Passengers zatím nevyšlo a veřejné demo není na Steamu dostupné. Stránky nabízející instalátor, APK, crack nebo torrent proto nejsou oficiální distribucí potvrzeného PC projektu FLEXUS.',
    answer: 'Dear Passengers zatím nelze oficiálně stáhnout. Potvrzeným obchodem je Steam, kde lze hru pouze přidat do seznamu přání. Až bude vydána plná verze nebo veřejné demo, bezpečná instalace povede přes oficiální kartu App ID 4534960. Tento web žádné instalační soubory neposkytuje.',
    note: 'Stránka odpovídá na bezpečnostní záměr českého dotazu a nevytváří falešné tlačítko „Download“. Vždy odděluje budoucí oficiální cestu od dnešní dostupnosti.',
    heroImage: '/images/dear-passengers-download-safety.webp', heroAlt: 'Redakční ilustrace bezpečné cesty ke stažení Dear Passengers',
    confirmed: ['Oficiální karta Steam App ID 4534960', 'Vývojář a vydavatel FLEXUS', 'Plánované vydání v prvním čtvrtletí roku 2027'], unknown: ['Datum zahájení stahování', 'Cena plné verze', 'Předběžné načtení', 'Další oficiální obchody'],
    sections: [
      { id: 'dnes', kicker: 'DOSTUPNOST DNES', heading: 'Lze Dear Passengers stáhnout už nyní?', paragraphs: [
        'Ne. Česká karta Steamu uvádí, že hra prozatím není dostupná, a nabízí přidání do seznamu přání. Neobsahuje tlačítko nákupu, instalace ani veřejného dema. To je rozhodující stav bez ohledu na to, co tvrdí neoficiální katalog.',
        'Podle Steamu má hra vyjít v prvním čtvrtletí roku 2027. Do té doby sledujte přímo kartu hry a případné oznámení veřejné demoverze. Samotný plán testů není odkazem ke stažení.'
      ]},
      { id: 'postup', kicker: 'BEZPEČNÝ POSTUP', heading: 'Jak Dear Passengers stáhnout po vydání?', paragraphs: [
        'Otevřete Steam, zkontrolujte název Dear Passengers, studio FLEXUS a App ID 4534960. Po vydání použijte přímo tlačítko obchodu. U dema platí stejný postup: instalace musí být propojena s oficiální kartou nebo oznámením studia.',
        'Nevypínejte ochranu systému kvůli neznámému instalátoru a nezadávejte přihlašovací údaje Steamu na napodobené doméně. Nabídka „free download“, generátoru klíče nebo hesla k archivu před vydáním je silný varovný signál.'
      ]},
      { id: 'mobil', kicker: 'MOBIL A KONZOLE', heading: 'Existuje Dear Passengers APK pro Android?', paragraphs: [
        'Neexistuje potvrzená Android ani iOS verze projektu Dear Passengers od FLEXUS. Aplikace s podobným názvem v mobilním katalogu může být jiná hra. Kontrolujte vývojáře a popis, nikoli pouze ikonu nebo název.',
        'Stejně nejsou potvrzené verze pro PlayStation, Xbox nebo Switch. Soubor označený jako konzolový port před oficiálním oznámením není důvěryhodný. Potvrzenou cílovou platformou zůstává Windows PC.'
      ]},
    ],
    localContext: ['„Stáhnout Dear Passengers“ a „Dear Passengers ke stažení“ jsou běžné české formulace s navigačním i bezpečnostním záměrem. Správná odpověď dnes musí být záporná a vysvětlit oficiální budoucí cestu.', 'Nevyužíváme slova „zdarma“ ani „plná verze“ jako lákadlo. Cena ani obchodní model nejsou potvrzené a komunitní značka na Steamu je nemůže nahradit.'],
    faqs: [
      { question: 'Kde stáhnout Dear Passengers?', answer: 'Zatím nikde; hra není vydaná. Oficiální instalace má po vydání vést přes Steam App ID 4534960.' },
      { question: 'Je Dear Passengers zdarma?', answer: 'Cena ani obchodní model zatím nebyly oznámeny.' },
      { question: 'Existuje Dear Passengers APK?', answer: 'Android verze hry FLEXUS potvrzená není.' },
      { question: 'Je dostupný torrent nebo crack?', answer: 'Před vydáním nejde o oficiální distribuci a podobné soubory představují bezpečnostní riziko.' },
      { question: 'Lze stáhnout demo?', answer: 'Veřejné demo zatím vydáno nebylo.' },
    ], related: ['dear-passengers-demo', 'dear-passengers-datum-vydani', 'dear-passengers-systemove-pozadavky', 'dear-passengers-cestina'],
  },
  {
    slug: 'dear-passengers-systemove-pozadavky', englishPath: '/dear-passengers-system-requirements/', keyword: 'Dear Passengers systémové požadavky',
    title: 'Dear Passengers systémové požadavky pro PC',
    description: 'Systémové požadavky Dear Passengers: oficiální minimum pro Windows 10, procesor, 8 GB RAM, GTX 1060 nebo RX 6600 XT, DirectX 12 a 4 GB místa.',
    eyebrow: 'SYSTÉMOVÉ POŽADAVKY · STEAM', h1: 'Jaké má Dear Passengers systémové požadavky?',
    intro: 'Steam už zveřejňuje minimální systémové požadavky Dear Passengers, ale doporučená sestava chybí. Údaje popisují současný spodní práh pro Windows verzi a do vydání se mohou změnit.',
    answer: 'Minimální požadavky Dear Passengers jsou 64bitový Windows 10, Intel Core i5 na 2,5 GHz nebo ekvivalent, 8 GB RAM, NVIDIA GeForce GTX 1060 nebo AMD Radeon RX 6600 XT, DirectX 12 a 4 GB volného místa. Doporučené požadavky, cílové rozlišení a snímková frekvence zveřejněné nejsou.',
    note: 'Specifikace přepisujeme z aktuální karty Steam. Minimum není záruka konkrétního FPS nebo grafické kvality a před vydáním se může změnit.',
    heroImage: '/images/hero-bg.webp', heroAlt: 'Oficiální scéna Dear Passengers pro český přehled systémových požadavků',
    confirmed: ['Windows 10 64-bit', 'Intel Core i5 2,5 GHz nebo ekvivalent', '8 GB RAM', 'GTX 1060 nebo RX 6600 XT', 'DirectX 12 a 4 GB místa'], unknown: ['Doporučená sestava', 'Cílové FPS a rozlišení', 'Povinné SSD', 'Steam Deck, macOS a Linux'],
    sections: [
      { id: 'minimum', kicker: 'OFICIÁLNÍ MINIMUM', heading: 'Minimální systémové požadavky Dear Passengers', paragraphs: [
        'Steam vyžaduje 64bitový operační systém a procesor. Jako základ uvádí Intel Core i5 na 2,5 GHz nebo ekvivalentní CPU. Pro grafiku je uvedena NVIDIA GeForce GTX 1060 nebo AMD Radeon RX 6600 XT, dále 8 GB operační paměti, DirectX 12 a 4 GB volného místa.',
        'Tato sestava je publikovaný minimální práh, nikoli příslib vysokých detailů. Karta neuvádí rozlišení, grafický preset, snímkovou frekvenci ani zátěž scén s více fyzikálními objekty. U notebooku záleží také na konkrétní mobilní grafice, chlazení a napájecím režimu.'
      ], bullets: ['OS: Windows 10, 64 bitů', 'CPU: Intel Core i5 2,5 GHz nebo ekvivalent', 'RAM: 8 GB', 'GPU: GTX 1060 / RX 6600 XT', 'DirectX: verze 12', 'Úložiště: 4 GB volného místa']},
      { id: 'doporucene', kicker: 'DOPORUČENÁ SESTAVA', heading: 'Jaké jsou doporučené požadavky?', paragraphs: [
        'FLEXUS doporučenou konfiguraci nezveřejnil. Nelze proto označit RTX 3060, 16 GB RAM nebo konkrétní moderní procesor za oficiální doporučení. Výkonnější hardware může dávat rezervu, ale jde o obecnou úvahu, ne specifikaci Dear Passengers.',
        'Vývoj pokračuje a optimalizace i velikost instalace se mohou změnit. Před nákupem nebo instalací je vhodné zkontrolovat Steam znovu. Pokud se objeví doporučené požadavky, musí být uvedeny odděleně od minima.'
      ]},
      { id: 'kontrola', kicker: 'KONTROLA POČÍTAČE', heading: 'Rozjede můj počítač Dear Passengers?', paragraphs: [
        'Porovnávejte přesné modely, ne pouze názvy řad. Integrovaná grafika se sdílenou pamětí není automaticky ekvivalent GTX 1060. Mobilní a stolní verze stejného jména se mohou lišit. Ověřte také 64bitový systém a ponechte rezervu nad uvedené 4 GB.',
        'Pokud je sestava těsně u minima, počkejte na demo, nezávislé benchmarky nebo finální aktualizaci požadavků. Kupovat nový hardware jen podle nehotové hry je předčasné. Dostupnost testu sleduje [[/cs/dear-passengers-demo/|stránka o demu]].'
      ]},
    ],
    localContext: ['V Česku se hledá „systémové požadavky“, „požadavky na PC“ i „rozjede mi to“. První výraz odpovídá názvu sekce ve Steamu, třetí vyjadřuje praktickou otázku uživatele.', 'Desetinné číslo zapisujeme českou čárkou jako 2,5 GHz. Názvy komponent, značek a rozhraní DirectX se nepřekládají.'],
    faqs: [
      { question: 'Kolik RAM potřebuje Dear Passengers?', answer: 'Oficiální minimum je 8 GB RAM.' },
      { question: 'Jaká grafická karta je potřeba?', answer: 'Steam uvádí GTX 1060 nebo RX 6600 XT.' },
      { question: 'Kolik místa hra zabere?', answer: 'Aktuální minimum uvádí 4 GB volného místa.' },
      { question: 'Jsou zveřejněné doporučené požadavky?', answer: 'Ne, doporučená sestava zatím chybí.' },
      { question: 'Poběží hra na Steam Decku?', answer: 'Kompatibilita se Steam Deckem potvrzená není.' },
    ], related: ['dear-passengers-demo', 'dear-passengers-stahnout', 'dear-passengers-jak-hrat', 'hra-dear-passengers'],
  },
  {
    slug: 'dear-passengers-cestina', keyword: 'Dear Passengers čeština',
    title: 'Dear Passengers čeština: bude hra česky?',
    description: 'Podporuje Dear Passengers češtinu? Aktuální Steam tabulka říká, že čeština není podporována. Přehled jazyků, titulků a bezpečného ověření.',
    eyebrow: 'ČEŠTINA · OFICIÁLNÍ TABULKA JAZYKŮ', h1: 'Bude Dear Passengers v češtině?',
    intro: 'Dotaz „Dear Passengers čeština“ je pro místní hráče důležitější než doslovný překlad popisu hry. Česká verze Steamu dnes zobrazuje jednoznačné upozornění, že místní jazyk není podporován. To se může do vydání změnit, ale současný stav nelze prezentovat jako slíbený překlad.',
    answer: 'Čeština v Dear Passengers zatím potvrzená není. Aktuální tabulka jazyků ve službě Steam uvádí „Čeština — Jazyk není podporován“. Potvrzené jazyky rozhraní jsou angličtina, arabština, zjednodušená čínština, turečtina, ukrajinština a japonština. Dabing ani titulky karta u těchto jazyků neuvádí.',
    note: 'Český webový průvodce není fanouškovský překlad hry. Stav jazyka určujeme výhradně podle oficiální tabulky Steamu a novějších oznámení FLEXUS.',
    heroImage: '/images/hero-bg.webp', heroAlt: 'Kabina ze hry Dear Passengers k přehledu podpory češtiny',
    confirmed: ['Čeština je nyní označena jako nepodporovaná', 'Šest potvrzených jazyků rozhraní', 'Oficiální popis hry je na českém Steamu stále anglicky'], unknown: ['Zda čeština přibude před vydáním', 'Fanouškovský překlad', 'Titulky a dabing', 'Lokalizace případného dema'],
    sections: [
      { id: 'tabulka', kicker: 'AKTUÁLNÍ STAV', heading: 'Co říká Steam o češtině v Dear Passengers?', paragraphs: [
        'Na české kartě hry je přímo uvedeno „Čeština není podporována“. V tabulce má čeština stav „Jazyk není podporován“. Rozhraní je zaškrtnuté u angličtiny, arabštiny, zjednodušené čínštiny, turečtiny, ukrajinštiny a japonštiny.',
        'Sloupce pro plný zvuk a titulky nejsou u těchto jazyků označené. To neznamená, že hra neobsahuje žádný text nebo hlas; znamená to pouze, že Steam dnes potvrzuje rozhraní a neposkytuje další jazykovou specifikaci. U češtiny není potvrzena ani tato základní podpora.'
      ]},
      { id: 'zmena', kicker: 'MOŽNÁ ZMĚNA', heading: 'Může čeština do Dear Passengers ještě přibýt?', paragraphs: [
        'Ano, tabulka se může během vývoje změnit. Hra má vyjít v prvním čtvrtletí roku 2027 a studio může přidat další jazyky. Zatím však neexistuje veřejný slib české lokalizace, takže budoucí možnost nelze psát jako oznámenou funkci.',
        'Nejspolehlivější je přidat hru do seznamu přání a po oznámení dema nebo data vydání zkontrolovat tabulku znovu. Pokud FLEXUS češtinu potvrdí, tato stránka doplní typ podpory — menu, titulky nebo zvuk — a datum ověření.'
      ]},
      { id: 'nazev', kicker: 'MÍSTNÍ VÝZNAM', heading: 'Překládá se název Dear Passengers do češtiny?', paragraphs: [
        'Ne. Dear Passengers je oficiální název a ve vyhledávání i na Steamu se ponechává beze změny. Doslovné „Vážení cestující“ odpovídá běžnému palubnímu oslovení, ale jako název by uživatele odvedlo k dopravním oznámením a jiným významům.',
        'V českém textu proto skloňujeme okolní slova, nikoli značku: „hra Dear Passengers“, „v Dear Passengers“ nebo „datum vydání Dear Passengers“. Taková formulace zní přirozeně a zároveň zachovává identitu projektu.'
      ]},
    ],
    localContext: ['České „bude hra česky?“ obvykle znamená menu a titulky, ne nutně dabing. Proto jednotlivé typy podpory nerozmazáváme do jednoho neurčitého tvrzení.', 'Dotaz „CZ“ může označovat češtinu, českou komunitu nebo region. Na stránce používáme celé slovo „čeština“, protože přesněji odpovídá jazykovému záměru.'],
    faqs: [
      { question: 'Je Dear Passengers v češtině?', answer: 'Ne. Aktuální karta Steam označuje češtinu jako nepodporovanou.' },
      { question: 'Bude český překlad později?', answer: 'FLEXUS českou lokalizaci zatím neslíbil.' },
      { question: 'Jaké jazyky jsou potvrzené?', answer: 'Rozhraní v angličtině, arabštině, zjednodušené čínštině, turečtině, ukrajinštině a japonštině.' },
      { question: 'Budou české titulky?', answer: 'České titulky ani menu zatím potvrzené nejsou.' },
      { question: 'Je tento český web oficiální?', answer: 'Ne, DearPassengers.net je nezávislý neoficiální průvodce.' },
    ], related: ['hra-dear-passengers', 'dear-passengers-datum-vydani', 'dear-passengers-demo', 'dear-passengers-stahnout'],
  },
];

export const czechHomeGuide: CzechGuide = {
  slug: '', englishPath: '/', keyword: 'Dear Passengers',
  title: 'Dear Passengers česky: hra, vydání, demo a čeština',
  description: 'Český průvodce Dear Passengers. Vydání na PC se plánuje na první čtvrtletí roku 2027. Ověřte si dostupnost dema, češtiny i kooperace až ve čtyřech.',
  eyebrow: 'ČESKÝ PRŮVODCE · OVĚŘENO 27. 12. 2026', h1: 'Dear Passengers česky: ověřený průvodce hrou',
  intro: 'V Dear Passengers se staráte o letadlo, cestující a neklidný náklad. Hrát půjde sólo i s přáteli. Steam posunul plánované vydání na první čtvrtletí roku 2027.',
  answer: 'Dear Passengers od studia FLEXUS má vyjít na PC s Windows mezi lednem a březnem 2027. Online si mohou zahrát až čtyři lidé. Přesné datum, cena ani česká lokalizace zatím nejsou potvrzené.',
  note: 'DearPassengers.net není spojen se studiem FLEXUS, Valve ani Steamem. Časově citlivé údaje kontrolujeme proti české kartě Steam a přímým vyjádřením vývojáře; neověřené části označujeme jako neznámé.',
  heroImage: '/images/hero-bg.webp', heroAlt: 'Oficiální kabinová scéna Dear Passengers pro český herní průvodce',
  confirmed: ['FLEXUS vyvíjí a vydává hru', 'Windows PC a Steam', 'První čtvrtletí roku 2027', 'Singleplayer a online kooperace až ve čtyřech'], unknown: sharedUnknown,
  sections: [
    { id: 'rychly-prehled', kicker: 'RYCHLÝ PŘEHLED', heading: 'Co je Dear Passengers?', paragraphs: [
      'Dear Passengers je hra o posádce „nejhorší aerolinky na světě“. Jeden člověk řídí letadlo, ostatní udržují kabinu v chodu, obsluhují cestující a řeší problémový náklad. Počasí, turbulence, vzdušné kapsy a fyzika mohou proměnit běžný let v řetězec komediálních nehod.',
      'Na Steamu najdete režim pro jednoho hráče a online kooperaci. FLEXUS v říjnu potvrdil, že mohou hrát až čtyři lidé včetně zakladatele místnosti. Přátele lze pozvat nebo jim poslat kód.'
    ]},
    { id: 'nejhledanejsi', kicker: 'ČESKÉ VYHLEDÁVÁNÍ', heading: 'Co čeští hráči o Dear Passengers hledají?', paragraphs: [
      'Než se s přáteli domluvíte na společném hraní, ověřte si [[/cs/dear-passengers-pocet-hracu/|počet hráčů]] a systémové požadavky. [[/cs/cena-dear-passengers/|Cena hry Dear Passengers]] zatím zveřejněna nebyla.',
      'Místní potřebu doplňuje otázka češtiny. Česká karta Steamu výslovně uvádí, že čeština není podporována, a samotný popis hry zůstává anglicky. Tento web nabízí české vysvětlení, ale nepředstírá, že tím vznikla lokalizace hry.'
    ]},
    { id: 'stav-vydani', kicker: 'VYDÁNÍ A DEMO', heading: 'Kdy vyjde Dear Passengers a bude demo?', paragraphs: [
      'Steam uvádí první čtvrtletí roku 2027. Přesný měsíc a den chybí. Hru si můžete přidat do seznamu přání. Prodej ani předběžný přístup zatím nejsou otevřené.',
      'FLEXUS plánuje uzavřené testy a doporučuje sledovat Discord. [[/cs/dear-passengers-demo/|Veřejné demo]] zatím není ke stažení. [[/cs/dear-passengers-datum-vydani/|Datum vydání]] platí pro plnou verzi.'
    ]},
    { id: 'wishlists', kicker: 'SEZNAMY PŘÁNÍ', heading: 'Jak si Dear Passengers vede na Steamu?', paragraphs: [
      `V [[${officialUrls.kyivWishlists}|oznámení konference Games Gathering Kyiv]] studio FLEXUS uvedlo, že Dear Passengers je na více než 3 milionech seznamů přání na Steamu. Z tohoto údaje nelze vyčíst počet prodaných kopií.`,
      `Při kontrole 27. prosince 2026 byla hra na 2. místě v [[${officialUrls.steamTopWishlists}|žebříčku Steam Top Wishlists]], za Deadlockem a před Light No Fire. Pořadí se průběžně mění.`,
    ] },
    { id: 'bezpecny-start', kicker: 'PRAKTICKÁ KONTROLA', heading: 'Co udělat před vydáním?', paragraphs: [
      'Přidejte si správnou kartu Steam App ID 4534960 do seznamu přání. Pokud chcete posoudit počítač, porovnejte minimální požadavky: Windows 10 64-bit, Core i5 na 2,5 GHz nebo ekvivalent, 8 GB RAM, GTX 1060 či RX 6600 XT, DirectX 12 a 4 GB místa. Doporučená sestava zveřejněná není.',
      'Nestahujte neznámé instalátory, APK ani cracky. Hra zatím nevyšla a mobilní verze FLEXUS není potvrzená. Pro jazykovou dostupnost kontrolujte [[/cs/dear-passengers-cestina/|stav češtiny]]; pro hardware použijte [[/cs/dear-passengers-systemove-pozadavky/|systémové požadavky]].'
    ]},
  ],
  localContext: ['Brand Dear Passengers ponecháváme v angličtině. V češtině kolem něj přirozeně stavíme otázky „kdy vyjde“, „pro kolik hráčů“, „bude česky“ a „kde stáhnout demo“.', 'Tón je věcný a tyká pouze nepřímo. U technických a bezpečnostních odpovědí používáme jasné rozkazy, u neoznámených funkcí podmiňovací způsob a viditelné označení nejistoty.'],
  faqs: [
    { question: 'Co je Dear Passengers?', answer: 'Připravovaná PC hra FLEXUS o pilotovi a palubní posádce, kteří společně zvládají cestující, náklad, počasí a fyzikální chaos.' },
    { question: 'Kdy Dear Passengers vyjde?', answer: 'Steam uvádí první čtvrtletí roku 2027. Přesný termín nebyl oznámen.' },
    { question: 'Je k dispozici demo?', answer: 'Veřejné demo zatím na Steamu dostupné není, i když jej studio plánuje.' },
    { question: 'Pro kolik hráčů hra je?', answer: 'Hrát můžete sami nebo online až ve čtyřech.' },
    { question: 'Bude hra v češtině?', answer: 'Aktuálně ne: Steam označuje češtinu jako nepodporovanou.' },
    { question: 'Kde lze Dear Passengers stáhnout?', answer: 'Zatím nikde. Po vydání používejte pouze oficiální kartu ve službě Steam.' },
  ], related: ['hra-dear-passengers', 'dear-passengers-datum-vydani', 'dear-passengers-demo', 'dear-passengers-cestina'],
};

export const czechGuideBySlug = new Map(czechGuides.map((guide) => [guide.slug, guide]));
export const czechGuideByEnglishPath = new Map(czechGuides.filter((guide) => guide.englishPath).map((guide) => [guide.englishPath!, guide]));
