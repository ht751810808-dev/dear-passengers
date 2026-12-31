import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import EditorialNote from '@/components/EditorialNote';
import FAQ, { type FaqItem } from '@/components/FAQ';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import SourceLedger from '@/components/SourceLedger';

const STEAM_URL = 'https://store.steampowered.com/app/4534960/Dear_Passengers/?l=schinese';
const PAGE_URL = 'https://dearpassengers.net/zh-cn/dear-passengers-player-count/';

export const metadata: Metadata = {
  title: { absolute: 'Dear Passengers 几人联机？玩家人数与单人模式' },
  description:
    'Dear Passengers 当前最多 4 人联机，支持双人合作和单人游玩。了解邀请、房间码、距离语音和分屏、跨平台联机状态。',
  alternates: {
    canonical: '/zh-cn/dear-passengers-player-count/',
    languages: {
      en: '/dear-passengers-player-count/',
      ar: '/ar/dear-passengers-player-count/',
      de: '/de/dear-passengers-spielerzahl/',
      tr: '/tr/dear-passengers-kac-kisilik/',
      'pt-BR': '/pt-br/dear-passengers-quantos-jogadores/',
      es: '/es/dear-passengers-cuantos-jugadores/',
      'my-MM': '/my/dear-passengers-player-count/',
      ru: '/ru/dear-passengers-skolko-igrokov/',
      cs: '/cs/dear-passengers-pocet-hracu/',
      'zh-CN': '/zh-cn/dear-passengers-player-count/',
      'x-default': '/dear-passengers-player-count/',
    },
  },
  openGraph: {
    title: 'Dear Passengers 玩家人数与联机模式中文指南',
    description: 'FLEXUS 确认目前最多支持 4 人在线合作，两个人也能组队。了解单人模式、房间码、距离语音和跨平台联机。',
    url: PAGE_URL,
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Dear Passengers 中文玩家人数与联机指南',
      },
    ],
    locale: 'zh_CN',
    alternateLocale: ['en_US'],
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dear Passengers 几人联机？',
    description: '玩家人数、单人模式、在线合作、本地联机、跨平台与语音状态。',
    images: ['/images/og-image.png'],
  },
};

const faqs: FaqItem[] = [
  {
    question: 'Dear Passengers 最多可以几个人玩？',
    answer:
      'FLEXUS 在 2026 年 10 月 2 日的开发者答疑中说明，当前最多 4 人在线合作，两人也能组队。Steam 还列出了单人模式。',
  },
  {
    question: 'Dear Passengers 可以一个人玩吗？',
    answer:
      '可以。Steam 列有单人游戏。FLEXUS 透露驾驶员可以短暂离开驾驶台，尚未详细介绍单人模式下的驾驶辅助或客舱分工。',
  },
  {
    question: 'Dear Passengers 支持在线联机吗？',
    answer:
      '支持。可以通过好友邀请或房间码组队。FLEXUS 尚未完整说明公开匹配、快速加入、中途加入和服务器浏览器等功能。',
  },
  {
    question: 'Dear Passengers 支持本地联机或分屏吗？',
    answer:
      '目前没有确认。Steam 没有列出本地合作、共享屏幕、分屏或 Remote Play Together。不要因为游戏支持在线合作，就推断同一台电脑可以多人游玩。',
  },
  {
    question: 'Dear Passengers 支持跨平台联机吗？',
    answer:
      '跨平台联机尚未公布。当前唯一确认的平台是 Windows PC 的 Steam 版本，在第二个平台正式公布之前，也没有足够条件确认跨平台功能。',
  },
  {
    question: 'Dear Passengers 有距离语音吗？',
    answer:
      'FLEXUS 在 10 月 2 日的开发者答疑里提到了距离语音，尚未具体说明声音衰减范围、遮挡效果或无线电频道。',
  },
  {
    question: 'Dear Passengers 支持简体中文吗？',
    answer:
      '支持简体中文界面。Steam 目前列出英语、阿拉伯语、简体中文、土耳其语、乌克兰语和日语界面；完整配音和字幕栏没有被勾选。',
  },
];

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Dear Passengers 几人联机？玩家人数与单人模式中文指南',
  description: '整理 Dear Passengers 玩家人数、单人游戏、在线合作、本地联机、跨平台和语音状态。',
  mainEntityOfPage: PAGE_URL,
  datePublished: '2026-07-20',
  dateModified: '2026-12-31',
  inLanguage: 'zh-CN',
  author: {
    '@type': 'Organization',
    name: 'DearPassengers.net 编辑团队',
    url: 'https://dearpassengers.net/about/',
  },
  publisher: {
    '@type': 'Organization',
    name: 'DearPassengers.net',
    url: 'https://dearpassengers.net/',
    logo: { '@type': 'ImageObject', url: 'https://dearpassengers.net/images/logo.png' },
  },
  image: 'https://dearpassengers.net/images/og-image.png',
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Dear Passengers 中文指南', item: 'https://dearpassengers.net/zh-cn/' },
    { '@type': 'ListItem', position: 2, name: 'Dear Passengers 玩家人数', item: PAGE_URL },
  ],
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  inLanguage: 'zh-CN',
  mainEntity: faqs.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
};

export default function ChinesePlayerCountPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Header locale="zh-CN" languageHref="/dear-passengers-player-count/" />

      <main id="main-content" lang="zh-CN">
        <article>
          <header className="article-hero zh-multiplayer-hero">
            <Image
              src="/images/hero-bg.webp"
              alt="Dear Passengers 多名机组成员在飞机内在线合作"
              fill
              sizes="100vw"
              priority
            />
            <div className="hero-shade" />
            <div className="container article-hero-content">
              <nav className="breadcrumbs" aria-label="面包屑导航">
                <Link href="/zh-cn/">Dear Passengers 中文指南</Link><span>/</span><span>玩家人数</span>
              </nav>
              <div className="eyebrow"><span>●</span> 联机状态 · 已确认与未公布</div>
              <h1>Dear Passengers 几人联机？<br /><em>玩家人数与单人模式</em></h1>
              <p>
                <strong>Dear Passengers</strong> 目前最多 4 人在线合作，支持双人组队，也可以单人游玩。
                本页集中整理 Dear Passengers 玩家人数、单人玩法、本地联机、分屏、跨平台、语音、匹配和服务器状态。
              </p>
              <div className="hero-actions">
                <a className="button" href={STEAM_URL} target="_blank" rel="noopener noreferrer">查看 Steam 官方功能</a>
                <Link className="button button-ghost" href="/zh-cn/dear-passengers-release-date">查看发售时间 →</Link>
              </div>
              <div className="status-strip" aria-label="Dear Passengers 联机状态摘要">
                <div><small>单人游戏</small><strong>已确认</strong></div>
                <div><small>在线合作</small><strong>已确认</strong></div>
                <div><small>联机人数上限</small><strong>4 人</strong></div>
                <div><small>本地合作</small><strong>未公布</strong></div>
              </div>
            </div>
          </header>

          <div className="container article-layout">
            <aside className="article-toc">
              <p>联机简报</p>
              <a href="#answer">直接答案</a>
              <a href="#confirmed">官方确认模式</a>
              <a href="#maximum">最大玩家人数</a>
              <a href="#solo">单人模式</a>
              <a href="#local">本地与跨平台</a>
              <a href="#voice">语音与服务器</a>
              <a href="#roles">机组分工</a>
              <a href="#status">完整状态表</a>
              <a href="#player-faq">常见问题</a>
              <a className="toc-cta" href={STEAM_URL} target="_blank" rel="noopener noreferrer">Steam 官方页</a>
            </aside>

            <div className="article-prose prose">
              <EditorialNote locale="zh-CN" checked="2026 年 12 月 27 日" note="游玩模式以 Steam 商店为准，房间人数、邀请方式和距离语音依据 FLEXUS 在 10 月 2 日的开发者答疑。游戏仍在开发中。" />

              <section id="answer">
                <span className="kicker">先说结论</span>
                <h2>Dear Passengers 可以几个人玩？</h2>
                <p className="snippet-answer">
                  按 FLEXUS 在 <a href="https://store.steampowered.com/news/app/4534960/view/675133527946167235">2026 年 10 月 2 日的开发者答疑</a>中给出的信息，<strong>Dear Passengers</strong> 目前最多支持 <strong>4 人在线合作</strong>。两个人就能组队，一个人则可以选择 Steam 列出的<strong>单人模式</strong>。
                </p>
                <p>
                  Dear Passengers 的公开设定非常适合多人分工：一名机组成员负责驾驶飞机，其他玩家在客舱服务乘客、
                  保护货物并处理事故。两人组队时，可以让一位玩家留意飞行，另一位优先处理客舱内最紧急的需求。
                </p>
                <p>
                  有四名玩家时，大家可以把驾驶、服务、货物和事故处理分开。以上分工是组队建议，开发者目前没有设置固定职业的计划。
                </p>
                <div className="fact-callout">
                  <span>组队方式</span>
                  <strong>目前最多 4 人，无需凑齐 4 人</strong>
                  <p>约好朋友后，可以发出邀请，也可以分享房间码。</p>
                </div>
              </section>

              <section id="confirmed">
                <span className="kicker">Steam 功能栏</span>
                <h2>Dear Passengers 已确认哪些游玩模式？</h2>
                <p>
                  Steam 目前为 Dear Passengers 列出单人游戏、在线合作和家庭共享。Dear Passengers 商店简介还明确写到：
                  一名玩家驾驶飞机，其他机组成员负责维持客舱、服务乘客并处理不断升级的问题。这足以确认驾驶舱与客舱之间
                  存在合作分工。
                </p>
                <p>
                  “在线合作”并不自动包含所有常见联机功能。Dear Passengers 是否支持公共大厅、仅限好友房间、房间密码、
                  快速匹配、掉线重连、中途加入、房主迁移或专用服务器，都需要额外的官方说明。Steam 标签中的
                  “多人游戏”也不能单独回答每一项房间功能。
                </p>
                <p>
                  家庭共享同样不代表多人可以同时使用一份游戏副本进行 Dear Passengers 联机。它是 Steam 账户与游戏库层面的
                  功能，不是 Dear Passengers 的房间人数或本地合作证明。购买前仍应以 Steam 当前规则和游戏页面为准。
                </p>
              </section>

              <section id="maximum">
                <span className="kicker">最常见问题</span>
                <h2>Dear Passengers 可以两个人玩吗？</h2>
                <p>
                  可以。开发者明确提到了双人游玩。4 人是当前在线房间的上限，两名玩家不需要等其他人加入才能组队。
                </p>
                <p>
                  例如，飞行平稳时可以让一人负责客舱服务，驾驶员留意航线。遇到颠簸或货物松动时，先沟通紧急任务，再重新安排分工。
                </p>
                <h3>怎样和朋友进入同一个房间？</h3>
                <p>
                  FLEXUS 提到了邀请和房间码两种方式。如果准备参加封闭测试，可以关注官方 Discord 的消息。Steam 尚未开放公开测试申请，房间码仅用于组队，不能代替测试资格。
                </p>
                <p>
                  英文资料需要更完整的来源说明时，可以查看
                  <Link href="/dear-passengers-player-count" hrefLang="en"> Dear Passengers player count guide</Link>。
                  游戏仍在开发中，正式版和后续测试的具体限制应以各自的官方说明为准。
                </p>
              </section>

              <section id="solo">
                <span className="kicker">一个人值班</span>
                <h2>Dear Passengers 可以单人玩吗？</h2>
                <p>
                  可以。Steam 将单人游戏列为正式功能。FLEXUS 在开发者答疑中表示，驾驶员可以短暂离开驾驶台。驾驶舱以外还有客舱服务、乘客管理、货物保护和事故处置等工作。
                </p>
                <p>
                  开发者尚未说明飞机在无人操作时如何保持航线，也未详细介绍 AI 机组或简化任务。能短暂离开驾驶台并不意味着整趟航班都可以自动驾驶。
                </p>
                <p>
                  如果玩家主要打算单人游玩，最稳妥的做法是等待 Dear Passengers Demo 或连续实机演示。届时可以检查驾驶时客舱如何运作、
                  离开驾驶舱后飞机是否保持航线，以及系统是否会自动处理基础服务。现阶段只能确认“可以单人进入游戏”，不能确认
                  “单人如何高效完成所有工作”。
                </p>
              </section>

              <section id="local">
                <span className="kicker">同屏与不同平台</span>
                <h2>本地合作、分屏和跨平台状态</h2>
                <h3>Dear Passengers 支持本地联机吗？</h3>
                <p>
                  目前没有证据确认 Dear Passengers 本地合作。Steam 没有列出 Local Co-op、本地多人、共享/分屏合作或
                  Remote Play Together。Dear Passengers 支持在线合作，不等于两名玩家可以在同一台电脑、同一块屏幕或两只手柄上游玩。
                </p>
                <h3>Dear Passengers 支持跨平台吗？</h3>
                <p>
                  跨平台也没有公布。Dear Passengers 当前唯一确认的平台是 Windows PC 的 Steam 版本。PS5、Xbox Series、
                  Nintendo Switch、Mac 和 Linux 都没有正式版本信息，因此目前不存在第二个已确认平台来建立跨平台联机。
                </p>
                <p>
                  即使未来 Dear Passengers 宣布主机版，也不能自动假设跨平台。跨平台账号、邀请系统、进度同步和语音兼容都需要单独说明。
                  发售与平台变化可查看
                  <Link href="/zh-cn/dear-passengers-release-date"> Dear Passengers 中文发售时间指南</Link>。
                </p>
              </section>

              <section id="voice">
                <span className="kicker">沟通与大厅</span>
                <h2>Dear Passengers 有距离语音或服务器浏览器吗？</h2>
                <p>
                  FLEXUS 在 10 月 2 日的答疑中提到了距离语音（proximity chat）。这类语音通常随游戏内角色的距离而变化，机组分散在驾驶舱和客舱时尤其值得留意。
                </p>
                <p>
                  开发者尚未公布具体的可听范围、墙体遮挡影响、无线电频道和按键说话设置。打算和朋友长时间保持沟通的玩家，也可以提前约定外部语音工具。
                </p>
                <p>
                  目前已知可以用邀请或房间码组队。服务器浏览器、专用服务器、地区选择、延迟显示、公开匹配和房主迁移等细节仍待说明。
                </p>
              </section>

              <section id="roles">
                <span className="kicker">机组如何分工</span>
                <h2>Dear Passengers 联机时有哪些岗位？</h2>
                <p>
                  Dear Passengers 已确认两类广义工作区域：驾驶舱与客舱。一名玩家负责驾驶，其他机组成员服务乘客、保护货物并处理事故。
                  FLEXUS 还没有公布固定职业选择，所以“副驾驶”“货物专员”“乘务长”和“应急人员”应当理解为玩家自行安排的任务，
                  不是已经确认的职业名称。
                </p>
                <p>
                  两人组队时，一名客舱玩家可能需要同时处理服务与货物。四人组队时，可以分开安排常规服务、货物监控和紧急响应。
                </p>
                <p>
                  现阶段可以采用简单原则：先确定驾驶员，再指定一名客舱优先响应者，最后让其余玩家根据乘客、货物与天气变化灵活补位。
                  英文
                  <Link href="/dear-passengers-roles" hrefLang="en"> Dear Passengers 角色对比表</Link>
                  已把官方职责和建议分工分开标注。
                </p>
              </section>

              <section id="status">
                <span className="kicker">完整核对表</span>
                <h2>Dear Passengers 玩家人数与联机状态表</h2>
                <div className="platform-table" role="table" aria-label="Dear Passengers 玩家人数与联机功能状态">
                  <div className="platform-head" role="row"><span role="columnheader">功能</span><span role="columnheader">状态</span><span role="columnheader">依据</span></div>
                  <div role="row"><strong role="cell">单人游戏</strong><span className="status-confirmed" role="cell">已确认</span><span role="cell">Steam 功能栏</span></div>
                  <div role="row"><strong role="cell">在线合作</strong><span className="status-confirmed" role="cell">已确认</span><span role="cell">Steam 功能栏</span></div>
                  <div role="row"><strong role="cell">联机人数上限</strong><span className="status-confirmed" role="cell">当前 4 人</span><span role="cell">可双人游玩，支持邀请或房间码</span></div>
                  <div role="row"><strong role="cell">本地合作与分屏</strong><span className="status-open" role="cell">未公布</span><span role="cell">Steam 未列出</span></div>
                  <div role="row"><strong role="cell">跨平台联机</strong><span className="status-open" role="cell">未公布</span><span role="cell">只有 PC 平台确认</span></div>
                  <div role="row"><strong role="cell">距离语音</strong><span className="status-confirmed" role="cell">开发者已提及</span><span role="cell">具体范围与设置待说明</span></div>
                  <div role="row"><strong role="cell">公开匹配与服务器浏览器</strong><span className="status-open" role="cell">未公布</span><span role="cell">等待联机功能说明</span></div>
                  <div role="row"><strong role="cell">简体中文界面</strong><span className="status-confirmed" role="cell">已确认</span><span role="cell">Steam 语言表</span></div>
                </div>
                <p>
                  表格核验于 2026 年 12 月 27 日。Steam 商店目前列出的发售时间为 2027 年第一季度，具体日期尚未公布。
                </p>
              </section>

              <section id="player-faq">
                <span className="kicker">常见问题</span>
                <h2>Dear Passengers 玩家人数 FAQ</h2>
                <p>
                  以下答案结合 Steam 商店记录和 FLEXUS 的开发者答疑，分别说明单人游玩、组队方式和仍待公布的联机细节。
                </p>
                <FAQ items={faqs} />
              </section>

              <section className="related-guide related-links-panel">
                <span className="kicker">继续查看中文资料</span>
                <h2>完成 Dear Passengers 发售前准备</h2>
                <p>
                  返回中文首页了解完整玩法，查看发售时间和平台状态，或核对电脑最低配置与简体中文支持。
                </p>
                <div className="related-actions">
                  <Link className="button button-ghost" href="/zh-cn/dear-passengers-game">这是什么游戏？ →</Link>
                  <Link className="button" href="/zh-cn/">Dear Passengers 中文首页 →</Link>
                  <Link className="button button-ghost" href="/zh-cn/dear-passengers-release-date">中文发售时间 →</Link>
                  <Link className="button button-ghost" href="/zh-cn/dear-passengers-system-requirements">中文配置要求 →</Link>
                  <Link className="button button-ghost" href="/dear-passengers-player-count" hrefLang="en">English version →</Link>
                </div>
              </section>
            </div>
          </div>
        </article>

        <SourceLedger locale="zh-CN" />
      </main>
      <Footer locale="zh-CN" />
    </>
  );
}
