import PlatformGuide, { guideMetadata, type Guide } from '@/components/PlatformGuide';
import { officialUrls } from '@/lib/game-facts';

const store = 'https://store.steampowered.com/app/4534960/Dear_Passengers/?l=japanese';
const news = 'https://steamcommunity.com/app/4534960/allnews/?l=japanese';
const other = 'https://store.steampowered.com/app/5604610/?l=japanese';
const otherDemo = 'https://store.steampowered.com/app/5734740/?l=japanese';

const guide: Guide = {
  lang: 'ja',
  kind: 'release',
  path: '/ja/dear-passengers-release-date/',
  title: 'Dear Passengers 発売日と日本語対応｜Steam版は2027年1〜3月予定',
  description: 'Dear Passengers 発売日をSteamで確認。Windows版は2027年1〜3月の予定です。日本語の対応範囲、値段、何人で遊べるか、別作品の体験版との見分け方を紹介します。',
  heading: 'Dear Passengers 発売日はいつ？',
  eyebrow: 'Steam版の発売情報',
  intro: 'FLEXUSのWindows版は2027年1〜3月（第1四半期）発売予定です。日本での配信日と開始時刻は未発表です。Steamでは日本語のインターフェイスに対応予定と案内されています。体験版はまだ一般公開されていません。',
  imageAlt: 'Dear Passengers 発売日ガイドの表紙に描かれた旅客機と空中に舞う荷物',
  stats: [
    ['発売予定', '2027年1〜3月'],
    ['対応機種', 'Windows PC'],
    ['日本円での価格', '未発表'],
  ],
  primary: ['Steamで発売予定を確認', store],
  secondary: ['FLEXUSのお知らせを読む', news],
  table: {
    title: 'Dear Passengers 発売日と購入前のチェック項目',
    headers: ['知りたいこと', '現在わかっていること', '確認する場所'],
    rows: [
      ['いつから遊べる？', '2027年第1四半期の予定', 'Steamのリリース予定日'],
      ['日本語で遊べる？', 'インターフェイスに対応予定', 'ストアの言語一覧'],
      ['何人まで？', 'ソロ、オンライン協力は2〜4人', 'Steamと開発元のQ&A'],
      ['値段はいくら？', '円での販売価格は未発表', '製品版の購入欄'],
      ['テストに参加できる？', '一般募集は未確認', '開発元の公式Discord'],
    ],
  },
  sections: [
    {
      id: 'japanese',
      title: '日本語で読めるのはどこまで？',
      paragraphs: [
        'このゲームでは、乗客と貨物を選んで出発し、飛行中は操縦と客室サービスを並行してこなします。友達と役割を分けるなら、画面に出る指示を日本語で読めるかどうかが気になるところです。',
        'Steamの言語一覧を開き、「日本語」の行を横に見てください。現時点でチェックが付いているのは「インターフェイス」です。日本語音声や字幕も必要な方は、購入前にそれぞれの欄を確認しましょう。',
      ],
      link: ['Steamで対応言語を見る', store],
      caption: 'Unity上の開発画面。通路を挟んで乗客が座る客室に、色分けされた目印が見えます。',
    },
    {
      id: 'demo',
      title: 'Steamにある飛行機ゲームの体験版は同じ作品？',
      paragraphs: [
        '友達から体験版のリンクが届いたら、アドレスの「/app/」に続く数字を見てください。『Dear Passengers』の製品ページは4534960で、開発元もパブリッシャーもFLEXUSです。',
        '5734740はBonkworksの『ALL PASSENGERS BUCKLE UP』の体験版です。製品版は5604610で、最大6人で遊べます。「Dear Passengers 発売日」と一緒に見かけることのある2027年1月12日は、こちらの製品版の発売予定日です。',
        '上のリンク確認欄にURLを貼ると、どの作品のページかを判別できます。数字だけを入力しても照合できます。',
      ],
      link: ['体験版とテストの情報を見る（英語）', '/dear-passengers-demo/'],
      caption: 'ストアで探すときの目印は開発元のFLEXUSとアプリIDの4534960です。',
    },
    {
      id: 'calendar',
      title: 'Dear Passengers 発売日が2026年と書かれているのはなぜ？',
      paragraphs: [
        'Steamでは以前、発売時期を2026年と案内していました。現在の「Q1 2027」は、暦の上での2027年の最初の3か月を指します。日本で4月に始まる年度とは区切りが違います。',
        'たとえば3月31日はこの期間の最終日ですが、その日に遊べると決まったわけではありません。友達と初日の予定を合わせるなら、具体的な日付と日本時間での配信開始時刻が出るまで待ちましょう。',
      ],
      link: ['Steamで開発元の告知を確認', news],
      caption: '『Dear Passengers』発売日の候補は、図の1月から3月までのいずれかです。',
    },
    {
      id: 'players',
      title: '何人で遊べる？ 5人で同じ便に乗れる？',
      paragraphs: [
        'Steamにはシングルプレイヤーとオンライン協力プレイが記載されています。FLEXUSが10月2日のQ&Aで示した上限は、部屋を作る人を含めて4人です。招待やルームコードで合流する仕組みを予定しています。',
        '2人なら片方が操縦し、もう片方が客室を担当する遊び方が考えられます。4人なら乗客の応対と荷物の管理を分けられます。5人以上で同じ部屋に入れるようにする案は検討中です。',
      ],
      link: ['FLEXUSのQ&Aを読む（英語）', officialUrls.steamQA],
      caption: '1人でも遊べます。オンラインで一緒に遊ぶ場合は、今のところ最大4人です。',
    },
    {
      id: 'price',
      title: '『Dear Passengers』発売日までに予約できる？ 値段は？',
      paragraphs: [
        'SteamでWindows版をウィッシュリストに追加できます。日本円での価格や予約販売の開始日はまだ公表されていません。ウィッシュリストへの登録だけで購入予約やテストへの応募が済むわけではありません。',
        'FLEXUSはGames Gathering Kyivでウィッシュリスト登録が300万件を超えたと発表しました。2026年12月27日に当サイトが確認したSteamのウィッシュリストランキングでは2位でした。順位は日々変動し、登録数から販売本数や同時プレイ人数はわかりません。',
      ],
      link: ['価格の発表状況を見る（英語）', '/dear-passengers-price/'],
      caption: 'ウィッシュリストに入れる前に、Steamで開発元がFLEXUS、対応機種がWindowsであることを確認しましょう。',
    },
  ],
  faq: [
    {
      question: 'Dear Passengers 発売日とテスト開始日は同じですか？',
      answer: '発売に先立ち、FLEXUSは参加者を限定したテストを予定しています。具体的な開始日は未発表です。募集の案内は公式Discordで確認してください。Steamで誰でも参加を申請できる窓口はまだ確認できません。',
    },
    {
      question: '日本での解禁時間は深夜0時ですか？',
      answer: '日本での配信開始時刻は未発表です。海外の告知に時刻が載ったら、タイムゾーンを確認してから日本時間に換算してください。',
    },
    {
      question: 'Dear Passengers 発売日はPS5版も同じですか？',
      answer: '2027年1〜3月という予定はSteamのWindows版についてのものです。PS5版の発売は発表されていません。',
    },
  ],
  sources: [
    ['Steam『Dear Passengers』日本語ストア', store],
    ['FLEXUSのSteamニュース', news],
    ['10月2日の開発元Q&A（英語）', officialUrls.steamQA],
    ['Games Gathering Kyivの発表', officialUrls.kyivWishlists],
    ['Steamのウィッシュリストランキング（随時更新）', officialUrls.steamTopWishlists],
    ['Bonkworks『ALL PASSENGERS BUCKLE UP』製品版', other],
    ['Bonkworksの体験版', otherDemo],
  ],
  related: [
    ['英語版の発売日ガイド', '/dear-passengers-release-date/'],
    ['協力プレイの人数と参加方法（英語）', '/dear-passengers-player-count/'],
    ['開発元の公式Discordへの行き方（英語）', '/dear-passengers-developer-flexus/#official-channels'],
    ['Steamの類似タイトルを比較（英語）', '/dear-passengers-steam/#compare-games'],
  ],
};

export const metadata = guideMetadata(guide);

export default function Page() {
  return <PlatformGuide guide={guide} />;
}
