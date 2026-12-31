import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import EditorialNote from '@/components/EditorialNote';
import FAQ, { type FaqItem } from '@/components/FAQ';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import OfficialTrailer from '@/components/OfficialTrailer';
import PreFlightControlCenter from '@/components/PreFlightControlCenter';
import SourceLedger from '@/components/SourceLedger';
import VideoShowcase from '@/components/VideoShowcase';
import { gameFactRegistry, getGameFact, officialUrls } from '@/lib/game-facts';

const STEAM_URL = officialUrls.steamStore;
const releaseWindow = getGameFact('release.window');
const confirmedPlatform = getGameFact('platform.windows');
const { game } = gameFactRegistry;

export const metadata: Metadata = {
  alternates: { canonical: '/', languages: { en: '/', 'zh-CN': '/zh-cn/', de: '/de/', ar: '/ar/', tr: '/tr/', 'pt-BR': '/pt-br/', es: '/es/', 'my-MM': '/my/', ru: '/ru/', cs: '/cs/', 'x-default': '/' } },
};

const faqs: FaqItem[] = [
  {
    question: 'Is the game called Dear Passenger or Dear Passengers?',
    answer:
      'The FLEXUS game is officially titled Dear Passengers, with a plural “Passengers.” Its verified Steam record is app 4534960. Singular “Dear Passenger” results can refer to unrelated apps or browser games, so confirm the title, developer, publisher, and Steam App ID before downloading anything.',
  },
  {
    question: 'What is the Dear Passengers game?',
    answer:
      'Dear Passengers is a physics-based action-adventure game from FLEXUS about operating a catastrophically unreliable airline. One player can pilot while other crew members manage the cabin, passengers, cargo, food service, weather, and emergencies. Steam currently lists single-player and online co-op support.',
  },
  {
    question: 'When will Dear Passengers be released?',
    answer:
      'Steam now lists Q1 2027 for Windows PC. That means January through March 2027. FLEXUS has not named a day or month.',
  },
  {
    question: 'How many players can play Dear Passengers?',
    answer:
      'FLEXUS confirmed a current maximum of four players in its October 2 Q&A. Two friends can also play together, using a direct invite or lobby code. Larger groups are still under consideration.',
  },
  {
    question: 'Can you play Dear Passengers alone?',
    answer:
      'Yes. The Steam feature panel includes Single-player as well as Online Co-op. FLEXUS has not yet explained how solo role switching, automated crew, or difficulty scaling will work, so the exact solo experience remains unknown.',
  },
  {
    question: 'Is Dear Passengers coming to PS5, Xbox, or Switch?',
    answer:
      'The game is currently confirmed only for Windows PC through Steam. No PlayStation 5, Xbox Series, or Nintendo Switch version has been announced. Console availability should remain marked as not announced unless an official store page or FLEXUS statement appears.',
  },
  {
    question: 'Does Dear Passengers support local co-op or split screen?',
    answer:
      'The current store listing confirms online co-op but does not list shared-screen or split-screen play. Local co-op, crossplay, Remote Play Together and Steam Deck compatibility remain unconfirmed. FLEXUS plans controller support.',
  },
  {
    question: 'Is there a Dear Passengers demo or beta?',
    answer:
      'FLEXUS described a Gamescom build and a later public demo in its July interview. Gamescom ended on August 30; that plan does not confirm a public release. Our December 31 Steam check found no Download Demo button or Playtest request panel. The demo guide tracks access and remaining questions.',
  },
  {
    question: 'What are the Dear Passengers system requirements?',
    answer:
      'The current minimum specifications list Windows 10 64-bit, an Intel Core i5 at 2.5 GHz or equivalent, 8 GB RAM, a GTX 1060 or RX 6600 XT, DirectX 12, and 4 GB of storage. Recommended specifications have not been posted.',
  },
];

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'DearPassengers.net',
  url: 'https://dearpassengers.net/',
  description: 'An independent guide to the Dear Passengers game, gameplay, release timing, and platform status.',
};

const gameSchema = {
  '@context': 'https://schema.org',
  '@type': 'VideoGame',
  name: game.name,
  url: 'https://dearpassengers.net/',
  sameAs: [STEAM_URL, officialUrls.officialTrailer],
  gamePlatform: confirmedPlatform.value,
  applicationCategory: 'Game',
  genre: ['Action', 'Adventure', 'Indie', 'Online Co-op'],
  author: { '@type': 'Organization', name: game.developer },
  publisher: { '@type': 'Organization', name: game.publisher },
  inLanguage: 'en',
  description:
    'A physics-based co-op airline game in which players pilot an aircraft, manage a chaotic cabin, and transport passengers and risky cargo.',
};

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Dear Passengers Game: The Complete Co-op Airline Guide',
  description: 'A sourced guide to Dear Passengers gameplay, multiplayer, release timing, requirements, and open questions.',
  mainEntityOfPage: 'https://dearpassengers.net/',
  datePublished: '2026-07-15',
  dateModified: '2026-12-31',
  author: { '@type': 'Organization', name: 'DearPassengers.net Editorial Team', url: 'https://dearpassengers.net/about/' },
  publisher: {
    '@type': 'Organization',
    name: 'DearPassengers.net',
    url: 'https://dearpassengers.net/',
    logo: { '@type': 'ImageObject', url: 'https://dearpassengers.net/images/logo.png' },
  },
  image: 'https://dearpassengers.net/images/og-image.png',
};

const videoSchema = {
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  name: 'Dear Passengers Official Announcement Trailer',
  description: 'The official FLEXUS announcement trailer for the Dear Passengers co-op airline game.',
  thumbnailUrl: 'https://i.ytimg.com/vi/XRvd_HZesys/maxresdefault.jpg',
  uploadDate: '2026-07-14T00:00:00Z',
  contentUrl: officialUrls.officialTrailer,
  embedUrl: 'https://www.youtube-nocookie.com/embed/XRvd_HZesys',
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(gameSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Header />

      <main id="main-content">
        <section className="hero home-hero">
          <Image
            className="hero-image"
            src="/images/hero-bg.webp"
            alt="Dear Passengers game crew trying to control a chaotic airline cabin"
            fill
            sizes="100vw"
            priority
          />
          <div className="hero-shade" />
          <div className="container hero-content">
            <div className="eyebrow"><span>●</span> INDEPENDENT PASSENGER BRIEFING · UPDATED DECEMBER 31, 2026</div>
            <h1>Dear Passengers Game:<br /><em>The Complete Co-op Airline Guide</em></h1>
            <p className="hero-lede">
              The <strong>Dear Passengers game</strong> turns a routine flight into a cooperative comedy of broken
              equipment, demanding travelers, risky cargo, and spectacularly bad decisions. This independent guide
              tracks the Windows release planned for January–March 2027. There’s no official public demo or open Playtest yet.
            </p>
            <div className="hero-actions">
              <a className="button" href={STEAM_URL} target="_blank" rel="noopener noreferrer">
                Wishlist on Steam <span aria-hidden="true">→</span>
              </a>
              <Link className="button button-ghost" href="/dear-passengers-release-date">
                Check the release date <span aria-hidden="true">→</span>
              </Link>
              <Link className="button button-ghost" href="/dear-passengers-demo/">Demo and closed tests</Link>
            </div>
            <p className="storefront-disclosure">
              Direct link to the official Steam store · no affiliate tracking or commission.
            </p>
            <div className="status-strip" aria-label="Confirmed Dear Passengers facts">
              <div><small>RELEASE WINDOW</small><strong>{releaseWindow.shortValue}</strong></div>
              <div><small>CONFIRMED PLATFORM</small><strong>{confirmedPlatform.shortValue}</strong></div>
              <div><small>PLAY MODES</small><strong>SOLO · ONLINE CO-OP</strong></div>
              <div><small>DEVELOPER</small><strong>{game.developer}</strong></div>
            </div>
          </div>
        </section>

        <div className="container home-editorial-note">
          <EditorialNote checked="December 31, 2026" />
        </div>

        <section className="section intro-section" id="overview">
          <div className="container two-column editorial-grid">
            <aside className="section-index">
              <span>01</span>
              <p>THE FLIGHT PLAN</p>
            </aside>
            <div className="prose lead-prose">
              <p className="kicker">A BAD AIRLINE. A VERY GOOD CO-OP PREMISE.</p>
              <h2>What Is the Dear Passengers Game?</h2>
              <p>
                This action-adventure and online co-op title lets you
                and your friends become the world&apos;s worst airline crew. The plane is unreliable, the cargo may be
                illegal, and passenger safety competes with profit. It uses unpredictable physics and
                divided roles to create entertaining disasters instead of an orderly flight simulation.
              </p>
              <p>
                Before takeoff, the crew chooses which passengers and cargo to accept. Higher-paying jobs can introduce
                harder problems. One crew member may fly while others serve food, calm the cabin, protect cargo, and
                contain emergencies. Turbulence can throw unsecured objects through the aircraft, giving the game a
                clear identity beyond a conventional flight simulator.
              </p>

              <h3>Who Is Developing Dear Passengers?</h3>
              <p>
                FLEXUS is listed as both developer and publisher. The official Steam page is the primary source for the
                current feature list, language, release window, and PC specifications. DearPassengers.net is independent
                and never treats trailer interpretation or community discussion as an official promise.
              </p>
              <p>
                FLEXUS describes itself as a Kyiv-based studio founded in 2020 with more than 70 team members and more
                than 300 million downloads across 150 countries. Our{' '}
                <Link href="/dear-passengers-developer-flexus">developer profile</Link> explains who
                made the game, the studio&apos;s mobile catalogue, its move into PC co-op, and what founder Semen
                Kozyura has said about the demo and release.
              </p>

              <h3>Is Dear Passengers an Official Steam Game?</h3>
              <p>
                Yes. The game has a <Link href="/dear-passengers-steam">verified Dear Passengers Steam listing</Link>{' '}
                and can be added to a wishlist now. The listing names Windows as the operating system and Q1 2027 as the
                planned release window. Its interface table currently includes English, Arabic, Simplified Chinese,
                Turkish, Ukrainian, and Japanese. It has no user reviews because it is unreleased.
              </p>
            </div>
          </div>
        </section>

        <PreFlightControlCenter
          latestOfficialUpdate={gameFactRegistry.latestOfficialUpdate}
          statusBoard={gameFactRegistry.statusBoard}
          steamUrl={officialUrls.steamStore}
        />

        <section className="section video-section" id="gameplay">
          <div className="container">
            <div className="section-heading split-heading">
              <div>
                <span className="kicker">LIVE CABIN FEEDS</span>
                <h2>Dear Passengers Gameplay: How the Airline Co-op Works</h2>
              </div>
              <p>
                Four short gameplay clips show the tone more clearly than a feature checklist: service tasks collide
                with loose luggage, strange cargo, impatient passengers, and crew improvisation. Together, the clips
                show why this co-op game is built for shared reactions rather than silent,
                perfectly optimized play.
              </p>
            </div>
            <VideoShowcase />
            <OfficialTrailer />
            <div className="related-actions">
              <Link className="button button-ghost" href="/game-dear-passengers">What is the game? →</Link>
              <Link className="button" href="/dear-passengers-gameplay">Read the complete gameplay guide →</Link>
              <Link className="button button-ghost" href="/dear-passengers-roles">Compare crew roles →</Link>
            </div>
          </div>
        </section>

        <section className="section mechanics-section">
          <div className="container mechanics-grid">
            <article className="feature-card feature-card-wide">
              <span className="card-number">A</span>
              <div>
                <h3>Pilot and Cabin Crew Roles</h3>
                <p>
                  The central idea behind each session is role pressure. A pilot must
                  keep the aircraft moving toward its destination while the cabin crew handles everything happening
                  behind the cockpit door. The separation creates useful communication problems: a smooth turn for the
                  pilot may send a service cart across the aisle, while a cabin emergency may demand a maneuver the
                  pilot cannot safely perform.
                </p>
              </div>
            </article>
            <article className="feature-card">
              <span className="card-number">B</span>
              <h3>Passengers, Cargo and Dynamic Weather</h3>
              <p>
                Passenger and cargo selection appears to be part of the risk-reward loop. Bigger payouts can bring more
                troublesome loads, while weather adds a second source of instability. The official description names
                turbulence and air pockets, both of which can move passengers, baggage, and anything left unsecured.
              </p>
            </article>
            <article className="feature-card dark-card">
              <span className="card-number">C</span>
              <h3>Physics-Based Chaos and Emergencies</h3>
              <p>
                The game is designed around escalating mishaps rather than perfect
                procedure. A loose object or upset traveler can create a chain reaction, and the crew must invent a
                practical response before the situation becomes worse. That makes communication and quick adaptation
                more important than memorizing a single optimal route.
              </p>
            </article>
          </div>
        </section>

        <section className="section manifest-section" id="multiplayer">
          <div className="container two-column">
            <div className="prose">
              <span className="kicker">CREW MANIFEST</span>
              <h2>Dear Passengers Multiplayer and Player Count</h2>
              <p>
                Steam confirms that the game supports online co-op and single-player.
                FLEXUS confirmed a current maximum of four players in its{' '}
                <a href="https://store.steampowered.com/news/app/4534960/view/675133527946167235" target="_blank" rel="noopener noreferrer">October 2 Q&amp;A</a>.
                You can also fly with just one friend. Send an invitation or share a lobby code.
              </p>
              <p>
                FLEXUS mentions proximity chat and is considering public matchmaking.
                Joining a flight in progress and support for groups larger than four remain open questions.
              </p>

              <h3>Can You Play Dear Passengers Solo?</h3>
              <p>
                Steam includes single-player support. FLEXUS has not explained whether solo players
                switch roles, receive AI assistance, or face simplified problems, so the exact experience remains open.
              </p>

              <h3>Local Co-op, Split Screen and Crossplay Status</h3>
              <p>
                Online co-op is confirmed; local co-op and split screen are not. Steam also does not currently list
                Remote Play Together. FLEXUS plans controller support. Crossplay, Steam Deck compatibility,
                VR and cross-progression remain open questions.
              </p>
              <p>
                Our <Link href="/dear-passengers-player-count">player-count guide</Link> tracks the
                official maximum, solo behavior, split screen, crossplay, voice chat, controllers, Steam Deck, VR, and
                lobby questions in one dedicated briefing.
              </p>
              <p>
                To compare cockpit, cabin, cargo, and emergency duties before launch, use the{' '}
                <Link href="/dear-passengers-roles">crew-roles guide</Link>. Its table separates confirmed
                responsibilities from suggested team assignments and shows why solo suitability remains unresolved.
              </p>
            </div>

            <div className="status-board">
              <div className="board-header"><span>STATUS BOARD</span><b>CONFIRMED VS OPEN</b></div>
              <div className="board-row confirmed"><span>Single-player</span><b>CONFIRMED</b></div>
              <div className="board-row confirmed"><span>Online co-op</span><b>CONFIRMED</b></div>
              <div className="board-row confirmed"><span>Current maximum</span><b>4 PLAYERS</b></div>
              <div className="board-row open"><span>Local co-op / split screen</span><b>NOT ANNOUNCED</b></div>
              <div className="board-row open"><span>Crossplay</span><b>NOT ANNOUNCED</b></div>
              <div className="board-row open"><span>Controller support</span><b>PLANNED</b></div>
              <p>Sources: Steam store and FLEXUS Q&amp;A. Checked December 31, 2026.</p>
            </div>
          </div>
        </section>

        <section className="section release-preview">
          <div className="container release-card">
            <div className="release-stamp"><small>PLANNED ARRIVAL</small><strong>Q1 2027</strong><span>EXACT DATE PENDING</span></div>
            <div className="prose">
              <span className="kicker">ARRIVALS BOARD</span>
              <h2>Dear Passengers Release Date and Platforms</h2>
              <p>
                Steam now lists Q1 2027, but FLEXUS has not announced a month
                or day. Its Windows PC edition through Steam is the only confirmed platform. There is no announced PlayStation 5,
                Xbox Series, Nintendo Switch, Mac, or Linux version, and no public price or preorder option is listed.
              </p>
              <p>
                The store previously showed 2026. The current window runs from January through March 2027.
                Adding the game to your Steam wishlist lets you receive a notification when it launches.
              </p>
              <p>
                Our <Link href="/dear-passengers-release-date">complete release-date guide</Link>{' '}
                separates official timing from open launch questions. The dedicated{' '}
                <Link href="/dear-passengers-platforms">platforms guide</Link> tracks PC, PS5, Xbox,
                Nintendo, VR, mobile, controllers, and Steam Deck. You can also check the release window in{' '}
                <a href="/de/dear-passengers-release/" hrefLang="de" lang="de">Deutsch</a>,{' '}
                <a href="/fr/dear-passengers-date-de-sortie/" hrefLang="fr" lang="fr">français</a>,{' '}
                <a href="/ja/dear-passengers-release-date/" hrefLang="ja" lang="ja">日本語</a> or{' '}
                <a href="/ko/dear-passengers-release-date/" hrefLang="ko" lang="ko">한국어</a>.
              </p>
              <p>
                In its July interview, FLEXUS described a Gamescom build and a later public demo.
                Gamescom ended on August 30; the event ending does not establish that a demo was released.
                FLEXUS plans closed tests. As of December 31, Steam has no public demo or Playtest signup. Read the{' '}
                <Link href="/dear-passengers-demo/">Dear Passengers demo and Playtest status</Link> for sources and access updates.
                For the official PC route, same-name Android listings, and installer checks, use the{' '}
                <Link href="/dear-passengers-download">Dear Passengers download safety guide</Link>.
              </p>
              <Link className="text-link" href="/dear-passengers-release-date">Open the full release briefing →</Link>
              <p>For a separate browser challenge, <Link href="/play/cabin-crisis/">play our unofficial 3D fan game</Link>. It gives no access to FLEXUS tests.</p>
            </div>
          </div>
        </section>

        <section className="section requirements-section" id="requirements">
          <div className="container two-column requirements-grid">
            <div className="prose">
              <span className="kicker">AIRCRAFT REQUIREMENTS</span>
              <h2>Dear Passengers System Requirements and Languages</h2>
              <p>
                The current minimum requirements are modest in storage
                size but call for a dedicated graphics card and DirectX 12. Steam lists Windows 10 64-bit, an Intel Core
                i5 running at 2.5 GHz or an equivalent processor, 8 GB of memory, and either an NVIDIA GTX 1060 or AMD
                RX 6600 XT. The installation requires 4 GB of available storage.
              </p>
              <p>
                These minimum specifications do not promise a resolution or frame rate. Recommended
                specifications are unannounced, so players with integrated graphics or older hardware should wait for
                testing before judging performance.
              </p>

              <h3>Does Dear Passengers Support Chinese?</h3>
              <p>
                Yes at the interface level. Steam currently lists English, Arabic, Simplified Chinese, Turkish,
                Ukrainian, and Japanese interface support for the game. The table does not currently mark full
                audio or subtitles for these languages, so interface availability should not be expanded into a claim
                about voice acting. The Steam language table remains the reliable reference while development continues.
              </p>
              <p>
                For hardware explanations, laptop guidance, and every status that remains open, read the complete{' '}
                <Link href="/dear-passengers-system-requirements">system requirements guide</Link>.
              </p>
            </div>

            <div className="spec-sheet">
              <div><span>Operating system</span><strong>Windows 10 · 64-bit</strong></div>
              <div><span>Processor</span><strong>Intel Core i5 · 2.5 GHz or equivalent</strong></div>
              <div><span>Memory</span><strong>8 GB RAM</strong></div>
              <div><span>Graphics</span><strong>GTX 1060 / RX 6600 XT</strong></div>
              <div><span>DirectX</span><strong>Version 12</strong></div>
              <div><span>Storage</span><strong>4 GB available space</strong></div>
              <div><span>Interface languages</span><strong>English + 5 more, including Simplified Chinese</strong></div>
            </div>
          </div>
        </section>

        <section className="section wishlist-section">
          <div className="container narrow prose centered-prose">
            <span className="kicker">SAVE YOUR SEAT</span>
            <h2>How to Wishlist the Dear Passengers Game on Steam</h2>
            <p>
              Open the official Steam listing, sign in, and select <em>Add to your wishlist</em>. Steam can then notify
              you when the release status changes or the game becomes available. FLEXUS reported over{' '}
              <a href={officialUrls.kyivWishlists}>3 million wishlists</a> in its Games Gathering Kyiv announcement.
              The game ranked No. 2 on <a href={officialUrls.steamTopWishlists}>Steam Top Wishlists</a> when we checked on December 27, 2026.
            </p>
            <ol className="steps">
              <li><span>01</span><p>Visit the official <a href={STEAM_URL} target="_blank" rel="noopener noreferrer">Steam page</a>.</p></li>
              <li><span>02</span><p>Sign in to the Steam account where you want the launch notification.</p></li>
              <li><span>03</span><p>Select <strong>Add to your wishlist</strong> beneath the game media panel.</p></li>
              <li><span>04</span><p>Recheck the store page for demo, playtest, language, and release updates.</p></li>
            </ol>
          </div>
        </section>

        <section className="section similar-section">
          <div className="container">
            <div className="section-heading">
              <span className="kicker">CONNECTING FLIGHTS</span>
              <h2>Games Like Dear Passengers</h2>
              <p>
                The game belongs beside social co-op experiences where communication,
                physical comedy, and failure create the best stories. It remains distinctive by putting that chaos in
                one moving aircraft with separate cockpit and cabin roles.
              </p>
            </div>
            <div className="comparison-grid">
              <article><span>CO-OP PRESSURE</span><h3>Overcooked</h3><p>Clear roles and teamwork under escalating pressure.</p></article>
              <article><span>PHYSICS CHAOS</span><h3>PEAK</h3><p>Movement and mistakes create memorable group moments.</p></article>
              <article><span>CREW MANAGEMENT</span><h3>Spacelines from the Far Out</h3><p>A comedic airline built around needy passengers.</p></article>
              <article><span>VIRAL CO-OP</span><h3>R.E.P.O.</h3><p>Communication and unstable objects drive shared chaos.</p></article>
            </div>
            <div className="related-actions">
              <Link className="button" href="/games-like-dear-passengers">Compare all eight similar games →</Link>
              <Link className="button button-ghost" href="/co-op-flight-games">Browse co-op flight games →</Link>
              <Link className="button button-ghost" href="/dear-passengers-gameplay">Review the gameplay →</Link>
            </div>
          </div>
        </section>

        <SourceLedger />

        <section className="section faq-section" id="faq">
          <div className="container faq-grid">
            <div className="faq-intro">
              <span className="kicker">PASSENGER QUESTIONS</span>
              <h2>Dear Passengers Game FAQ</h2>
              <p>
                These answers summarize confirmed information and clearly label details that remain unannounced. For
                launch-specific changes, visit the <Link href="/dear-passengers-release-date">latest release-date updates</Link>.
              </p>
            </div>
            <FAQ items={faqs} />
          </div>
        </section>

        <section className="final-cta">
          <div className="container">
            <span className="kicker">FINAL BOARDING CALL</span>
            <h2>Follow the Dear Passengers Game Before Takeoff</h2>
            <p>
              Wishlist the game on Steam for official availability updates, then keep
              this independent briefing bookmarked for plain-language coverage of gameplay, multiplayer, platforms,
              system requirements, and launch details.
            </p>
            <div className="hero-actions">
              <a className="button" href={STEAM_URL} target="_blank" rel="noopener noreferrer">Wishlist on Steam</a>
              <Link className="button button-ghost" href="/dear-passengers-trailer">Watch and inspect the trailer →</Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
