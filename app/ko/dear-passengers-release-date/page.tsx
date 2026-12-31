import PlatformGuide, { guideMetadata, type Guide } from '@/components/PlatformGuide';
import { officialUrls } from '@/lib/game-facts';

const store = 'https://store.steampowered.com/app/4534960/Dear_Passengers/?l=koreana';
const news = 'https://steamcommunity.com/app/4534960/allnews/?l=koreana';
const other = 'https://store.steampowered.com/app/5604610/?l=koreana';
const otherDemo = 'https://store.steampowered.com/app/5734740/?l=koreana';

const guide: Guide = {
  lang: 'ko',
  kind: 'release',
  path: '/ko/dear-passengers-release-date/',
  title: 'Dear Passengers 출시일 및 한국어 지원 | 2027년 1분기 예정',
  description: 'Dear Passengers 출시일 정보와 디어 패신저스의 한국어 지원 여부를 확인하세요. Steam에 표시된 2027년 1분기 일정, 가격 공개 여부, 협동 인원과 다른 게임의 데모를 구별하는 방법을 정리했습니다.',
  heading: 'Dear Passengers 출시일 및 한국어 지원 여부',
  eyebrow: '스팀 PC판 출시 정보',
  intro: '디어 패신저스는 2027년 1분기(1~3월)에 스팀에서 Windows PC용으로 출시될 예정입니다. 한국에서 플레이할 수 있는 날짜와 시각은 아직 공개되지 않았습니다. 스팀 상점은 한글로 볼 수 있지만, 게임의 지원 언어 목록에는 한국어가 없습니다.',
  imageAlt: 'Dear Passengers 출시일 안내 표지에 그려진 여객기와 공중에 흩어진 짐',
  stats: [
    ['출시 예정', '2027년 1분기'],
    ['개발 및 배급', 'FLEXUS'],
    ['한국어 지원', '현재 목록에 없음'],
  ],
  primary: ['스팀 상점에서 확인하기', store],
  secondary: ['개발사 공지 보기', news],
  table: {
    title: 'Dear Passengers 출시일 및 구매 전 확인 사항',
    headers: ['궁금한 점', '확인된 내용', '확인할 곳'],
    rows: [
      ['언제 나오나요?', '2027년 1월부터 3월 사이 예정', '스팀 출시 예정일'],
      ['한글로 할 수 있나요?', '한국어 인터페이스, 음성, 자막 모두 미표기', '상점의 언어 표'],
      ['가격은 얼마인가요?', '원화 가격 미공개', '정식판 구매 항목'],
      ['지금 해 볼 수 있나요?', '공개 데모와 테스트 신청 버튼 없음', '개발사 공지와 공식 디스코드'],
      ['몇 명까지 가능한가요?', '혼자 또는 온라인으로 2~4명', '스팀 기능 목록과 개발사 답변'],
    ],
  },
  sections: [
    {
      id: 'korean',
      title: '상점은 한글인데 게임도 한국어로 나오나요?',
      paragraphs: [
        '스팀에서 페이지를 한국어로 바꾸면 메뉴와 버튼도 한글로 바뀝니다. 실제 게임에서 어떤 언어로 안내가 나오는지 보려면 상점의 언어 표를 펼쳐 보세요. 인터페이스, 음성, 자막은 각각 따로 표시됩니다.',
        '현재 일본어는 인터페이스 항목에 표시되지만 한국어는 목록에 없습니다. 친구와 함께 비행기를 조종하고 승객의 요청을 처리할 때 한글 안내가 꼭 필요하다면 구매 직전에 다시 확인하는 편이 좋습니다. 출시 때 한국어가 추가될지도 아직 발표되지 않았습니다.',
      ],
      link: ['스팀에서 게임 지원 언어 확인하기', store],
      caption: 'Unity에서 본 객실 개발 화면입니다. 통로 양쪽의 승객 주변에 색깔별로 표시가 보입니다.',
    },
    {
      id: 'demo',
      title: '친구가 보내 준 비행기 게임 데모는 어느 작품인가요?',
      paragraphs: [
        '스팀 주소에서 /app/ 바로 뒤에 나오는 숫자를 확인하세요. 디어 패신저스의 앱 ID는 4534960입니다. 개발사와 배급사가 모두 FLEXUS로 표시됩니다. 위의 링크 확인란에 스팀 주소나 숫자만 넣어도 어떤 게임인지 확인할 수 있습니다.',
        '5734740이라면 Bonkworks가 만든 ALL PASSENGERS BUCKLE UP의 데모입니다. 이 게임의 본편 번호는 5604610이고 최대 6명이 함께 플레이할 수 있습니다. 2027년 1월 12일은 이 작품의 출시 예정일입니다.',
        '디어 패신저스의 공개 데모를 찾는다면 FLEXUS의 상점 페이지를 확인하세요. 공식 트레일러만으로는 집에서 같은 버전을 내려받을 수 있는지 알 수 없습니다.',
      ],
      link: ['데모와 테스트 안내 보기(영어)', '/dear-passengers-demo/'],
      caption: 'Dear Passengers 출시일 확인에 쓰는 스팀 상점의 두 가지 단서입니다. 개발사는 FLEXUS, 앱 ID는 4534960입니다.',
    },
    {
      id: 'date',
      title: 'Dear Passengers 출시일 정보가 2026년과 2027년으로 갈리는 이유',
      paragraphs: [
        '스팀에는 이전에 2026년으로 표시됐습니다. 예전 소개 기사와 지금의 상점 정보가 다르다면 개발사가 현재 안내하는 2027년 1분기(Q1 2027)를 기준으로 일정을 잡으세요.',
        '1분기의 마지막 날이 3월 31일이라고 해서 그날 출시한다는 뜻은 아닙니다. 친구들과 첫날 저녁에 모이려면 정확한 날짜가 나온 뒤 한국 시간 기준으로 몇 시에 플레이가 가능한지도 확인해야 합니다.',
      ],
      link: ['스팀에서 FLEXUS의 최신 공지 확인하기', news],
      caption: '2027년 1분기에는 1월, 2월, 3월이 포함됩니다. 세 달 중 어느 달에 나올지는 미정입니다.',
    },
    {
      id: 'players',
      title: '협동 플레이 인원은 몇 명이 적당할까요?',
      paragraphs: [
        '스팀에는 싱글 플레이와 온라인 협동이 모두 표시됩니다. FLEXUS는 10월 2일 질의응답에서 현재 한 방에 들어갈 수 있는 인원이 방장을 포함해 최대 4명이라고 답했습니다. 친구를 초대하거나 방 코드로 합류하는 방식을 준비하고 있습니다.',
        '둘이라면 한 명은 비행을 맡고 다른 한 명은 객실을 돌볼 수 있습니다. 네 명이라면 승객 응대와 짐 관리를 나눠 맡아 보세요. 다섯 명 이상이 한 방에 들어가는 기능은 개발사가 검토 중이며 출시 때 지원할지는 미정입니다.',
      ],
      link: ['개발사 질의응답 원문 보기(영어)', officialUrls.steamQA],
      caption: '혼자서도 플레이할 수 있습니다. 온라인 협동은 현재 두 명부터 네 명까지입니다.',
    },
    {
      id: 'price',
      title: 'Dear Passengers 출시일 전에 가격이나 예약 구매 조건을 알 수 있나요?',
      paragraphs: [
        '국내 스팀 판매 가격은 아직 공개되지 않았습니다. 다른 비행기 게임의 무료 데모를 보고 이 게임도 무료로 나올 거라고 판단하기는 이릅니다. 지금 찜 목록에 추가해도 결제되거나 테스트 참가 자격이 생기지는 않습니다.',
        'FLEXUS는 Games Gathering Kyiv에서 찜 목록 등록 수가 300만 건을 넘었다고 발표했습니다. 이 사이트가 2026년 12월 27일 확인한 스팀 찜 목록 순위에서 이 게임은 2위였습니다. 순위는 수시로 바뀌며 이 수치로 판매량이나 동시 접속자 수를 알 수는 없습니다.',
      ],
      link: ['가격 발표 현황 확인하기(영어)', '/dear-passengers-price/'],
      caption: '스팀에서 개발사 이름이 FLEXUS인지, 지원 운영체제가 Windows인지 확인한 뒤 찜 목록에 추가하세요.',
    },
  ],
  faq: [
    {
      question: 'Dear Passengers 출시일 전에 테스트에 참여하려면 어떻게 하나요?',
      answer: 'FLEXUS는 출시 전 비공개 테스트를 계획하고 있습니다. 모집 소식은 공식 디스코드에서 확인하세요. 스팀에서 누구나 신청할 수 있는 플레이테스트는 아직 열리지 않았습니다.',
    },
    {
      question: '한국 시간으로 자정에 바로 할 수 있나요?',
      answer: '한국에서 플레이가 가능해지는 시각은 미정입니다. 추후 해외 공지에 시각이 나오면 날짜 옆에 표시된 시간대를 함께 확인하세요.',
    },
    {
      question: 'PS5에서도 같은 날 출시되나요?',
      answer: '현재 Dear Passengers 출시일 안내는 스팀 Windows판에만 해당합니다. PS5판은 아직 발표되지 않았습니다.',
    },
  ],
  sources: [
    ['Dear Passengers 한국어 스팀 상점 페이지', store],
    ['FLEXUS 스팀 소식', news],
    ['10월 2일 개발사 질의응답(영어)', officialUrls.steamQA],
    ['Games Gathering Kyiv 발표 자료', officialUrls.kyivWishlists],
    ['스팀 찜 목록 순위(수시 변경)', officialUrls.steamTopWishlists],
    ['Bonkworks의 ALL PASSENGERS BUCKLE UP 본편', other],
    ['Bonkworks의 데모', otherDemo],
  ],
  related: [
    ['영어판 출시 일정 안내', '/dear-passengers-release-date/'],
    ['협동 인원 및 참가 방법(영어)', '/dear-passengers-player-count/'],
    ['공식 디스코드 찾아가기(영어)', '/dear-passengers-developer-flexus/#official-channels'],
    ['스팀에서 비슷한 게임 구별하기(영어)', '/dear-passengers-steam/#compare-games'],
  ],
};

export const metadata = guideMetadata(guide);

export default function Page() {
  return <PlatformGuide guide={guide} />;
}
