/**
 * 2판 네이버 연동 한 화면(R5 CONNECT-SPEC, mock.html)의 서비스 6개와 '연결하면 이렇게 달라져요' 예시 글입니다.
 * 연결 화면(src/pages/Onboarding.tsx)과 근거 칩(src/components/onboarding.tsx)이 함께 씁니다.
 * 화면 부품 파일과 나눠 둔 것은 빠른 새로고침(react only-export-components 규칙) 때문입니다.
 */
import {MEETING} from '../../shared/people';

export const SERVICE_IDS = ['calendar', 'contacts', 'reservation', 'pay', 'cafe', 'blog'] as const;
export type ServiceId = (typeof SERVICE_IDS)[number];

export function isServiceId(value: string): value is ServiceId {
  return (SERVICE_IDS as readonly string[]).includes(value);
}

export type NaverService = {
  id: ServiceId;
  name: string;
  /** 근거 칩에 쓰는 짧은 이름입니다. */
  short: string;
  /** 줄의 한 줄 설명입니다. '가져오는 것 · 예: …' */
  line: string;
  takes: string;
  skips: string;
  use: string;
  without: string;
  /** 예시 기록입니다. 시연이라 실제 기록이 아닙니다. */
  example: {title: string; detail: string};
};

// 글은 R5 mock.html의 SERVICES를 그대로 옮겼습니다. 캘린더 예시 날짜만 시나리오 날짜(MEETING.date)에 맞췄습니다(mock은 12월 20일).
export const NAVER_SERVICES: readonly NaverService[] = [
  {
    id: 'calendar',
    name: '네이버 캘린더',
    short: '캘린더',
    line: '이번 주말 빈 시간 · 예: 토요일 저녁 비어 있음',
    takes: '이번 주와 다음 주의 비어 있는 시간대만',
    skips: '일정 제목, 장소, 함께 있는 사람, 메모',
    use: '약속 시간을 먼저 제안해요',
    without: '약속 시간을 직접 골라요',
    example: {title: `${MEETING.date} 저녁 일정 없음`, detail: '18시 이후가 비어 있어요. 일정 내용은 보지 않아요.'},
  },
  {
    id: 'contacts',
    name: '네이버 주소록',
    short: '주소록',
    line: '친구 이름 · 예: 민지, 서연',
    takes: '함께 갈 친구의 이름(저장한 이름 그대로)',
    skips: '전화번호, 메모, 다른 연락처 전체',
    use: '초대한 친구를 내가 저장한 이름으로 보여 줘요',
    without: '친구 이름을 직접 적어요',
    example: {title: '민지, 서연', detail: '주소록에 저장한 이름이에요. 번호는 가져오지 않아요.'},
  },
  {
    id: 'reservation',
    name: '네이버 예약',
    short: '예약 3번',
    line: '지난 예약의 지역과 가격대 · 예: 강남 3번',
    takes: '최근 6개월 음식점 예약의 지역, 가격대, 음식 종류, 예약자 이름과 연락처',
    skips: '함께 간 사람, 요청 사항, 리뷰',
    use: '자주 가는 지역과 예산을 채워 두고, 예약 신청할 때 이름과 연락처를 채워요',
    without: '예산을 직접 고르고, 예약 신청 때 이름과 연락처를 다시 적어요',
    example: {title: '최근 예약 3번, 모두 강남', detail: '1인 2~3만 원대 한식이었어요.'},
  },
  {
    id: 'pay',
    name: '네이버페이',
    short: '페이',
    line: '식사 결제 금액대 · 예: 1인 2만 원대',
    takes: '음식점 결제의 1인 평균 금액대, 교통 결제가 있는지(대중교통·택시)',
    skips: '카드 번호, 계좌, 다른 쇼핑 결제, 정확한 금액',
    use: '예산과 이동 수단을 채워 둬요',
    without: '예산과 이동 수단을 직접 골라요',
    example: {title: '식사 결제 평균 1인 2만 원대', detail: '지난달 교통 결제는 대중교통이 많았어요.'},
  },
  {
    id: 'cafe',
    name: '네이버 카페',
    short: '카페 글',
    line: '내 글 속 피하는 조건 · 예: 시끄러운 곳',
    takes: '내가 쓴 글과 댓글 중 음식점·모임 이야기에 나온 조건',
    skips: '다른 사람 글, 가입한 카페 목록, 쪽지',
    use: '빼고 싶은 조건을 제안하고, 추천 이유에 써요',
    without: '빼고 싶은 것을 직접 골라요',
    example: {title: '모임 후기 글 1개', detail: '"자리가 시끄러워서 대화가 힘들었어요"라고 쓰셨어요.'},
  },
  {
    id: 'blog',
    name: '네이버 블로그',
    short: '블로그',
    line: '내 맛집 글 · 예: 국물 요리 글 4개',
    takes: '내가 쓴 공개 맛집 글의 음식 종류와 못 먹는 음식 이야기',
    skips: '비공개 글, 사진, 이웃 목록, 방문 통계',
    use: '먹고 싶은 것과 못 먹는 것을 제안하고, 추천 이유에 써요',
    without: '먹고 싶은 것과 못 먹는 것을 직접 골라요',
    example: {title: '맛집 글 4개 중 3개가 국물 요리', detail: '"회는 잘 못 먹어요"라는 문장이 있었어요.'},
  },
];

export const SERVICE_BY_ID = Object.fromEntries(NAVER_SERVICES.map((service) => [service.id, service])) as Record<ServiceId, NaverService>;

export type BenefitId = 'proactive' | 'prefill' | 'evidence';
export type ConnectBenefit = {
  id: BenefitId;
  label: string;
  /** 그린이 예시 답의 문장입니다. 근거가 있는 문장 뒤에는 그 서비스의 근거 칩이 붙습니다. */
  parts: {text: string; service?: ServiceId}[];
  without: string;
};

export const CONNECT_BENEFITS: readonly ConnectBenefit[] = [
  {
    id: 'proactive',
    label: '먼저 제안해요',
    parts: [
      {text: '토요일 저녁 7시가 비어 있어요.', service: 'calendar'},
      {text: '같이 갈 민지 님과 서연 님도 불러왔어요.', service: 'contacts'},
      {text: '이 시간으로 두 분께 먼저 물어볼까요?'},
    ],
    without: '약속 시간과 친구를 처음부터 직접 적어요.',
  },
  {
    id: 'prefill',
    label: '조건을 채워 둬요',
    parts: [
      {text: '평소 강남에서 1인 2~3만 원대로 드셨어요. 예산을 2~3만 원으로 채워 둘게요.', service: 'reservation'},
      {text: '지난달엔 주로 대중교통으로 다니셨어요. 이동 수단은 대중교통으로 둘게요.', service: 'pay'},
      {text: '다르면 다음 화면에서 바꾸시면 돼요.'},
    ],
    without: '예산과 이동 수단을 하나씩 직접 골라요.',
  },
  {
    id: 'evidence',
    label: '이유를 설명해요',
    parts: [
      {text: '1순위로 고른 곳은 국물 요리가 있어요. 블로그에 국물 요리 글을 자주 쓰셨거든요.', service: 'blog'},
      {text: '칸막이 자리가 있는 곳만 남겼어요. 시끄러운 자리가 싫다고 쓰셨던 글을 참고했어요.', service: 'cafe'},
    ],
    without: "추천 이유에 '조건이 맞아요'만 보여요.",
  },
];

