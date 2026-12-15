/**
 * 2판 네이버 연동 화면(피그마 907:336)의 서비스 6개와 펼친 내용(가져와요, 보지 않아요, 이렇게 써요)입니다.
 * 연동 화면(src/components/connect/ServiceAccordion.tsx)과 조건 칸의 출처 칩(src/components/onboarding.tsx의 SourceTag)이 함께 씁니다.
 * 2026-12-16 설문 준비로 '연결하면 이렇게 달라져요' 예시(CONNECT_BENEFITS)와 근거 칩은 화면에서 빼면서 지웠습니다.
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
  /** 출처 칩에 쓰는 짧은 이름입니다. */
  short: string;
  /** 연동 화면 줄의 한 줄 설명입니다(피그마 907:336). 접어 두어도 무엇을 하는지 알 수 있게 씁니다. */
  line: string;
  /** 펼치면 '가져와요'에 보이는 것입니다. 실제로 조건을 채우는 데 쓰는 것만 적습니다(people.ts의 CONDITION_SOURCES, prefillConditions). */
  takes: readonly string[];
  /** 펼치면 '보지 않아요'에 보이는 것입니다. */
  skips: readonly string[];
  /** 펼치면 '이렇게 써요'에 보이는 그린이의 예시 말입니다. strong은 굵게 보여 줄 부분입니다. */
  usage: {when: string; parts: readonly {text: string; strong?: boolean}[]};
  /** 예시 기록입니다. 시연이라 실제 기록이 아닙니다. 조건 칸의 출처 칩(SourceTag)이 씁니다. */
  example: {title: string; detail: string};
};

// 2026-12-16 설문 준비: 연동 화면을 피그마 907:336(아코디언)으로 바꾸면서 줄 설명과 펼친 내용을 다시 썼습니다.
// 줄 설명은 피그마 글을 따르되, 실제로 가져오는 것과 맞지 않는 세 줄(네이버페이, 카페, 블로그)은 고쳤습니다.
export const NAVER_SERVICES: readonly NaverService[] = [
  {
    id: 'calendar',
    name: '네이버 캘린더',
    short: '캘린더',
    line: '일정을 보고 빈 시간을 체크해요',
    takes: ['이번 주와 다음 주의 비어 있는 시간대'],
    skips: ['일정 제목과 장소', '함께하는 사람, 메모'],
    usage: {
      when: '약속 시간을 잡을 때',
      parts: [{text: `${MEETING.date} `}, {text: '저녁 7시', strong: true}, {text: '에 다른 일정이 없어요.'}],
    },
    example: {title: `${MEETING.date} 저녁 일정 없음`, detail: '18시 이후가 비어 있어요. 일정 내용은 보지 않아요.'},
  },
  {
    id: 'contacts',
    name: '네이버 주소록',
    short: '주소록',
    line: '연락처에서 친구들을 불러와요',
    takes: ['함께 갈 친구의 이름(내가 저장한 이름 그대로)'],
    skips: ['전화번호', '메모와 다른 연락처'],
    usage: {
      when: '함께 갈 친구를 찾을 때',
      parts: [{text: '주소록에서 '}, {text: '민지 님, 서연 님', strong: true}, {text: '을 찾았어요.'}],
    },
    example: {title: '민지, 서연', detail: '주소록에 저장한 이름이에요. 번호는 가져오지 않아요.'},
  },
  {
    id: 'reservation',
    name: '네이버 예약',
    short: '예약 3번',
    line: '지난 예약 기록에서 취향을 찾아요',
    takes: ['최근 6개월 음식점 예약의 1인 금액대', '자주 고른 자리(룸, 칸막이 자리)'],
    skips: ['함께 간 사람', '요청 사항과 리뷰'],
    usage: {
      when: '예산을 고를 때',
      parts: [{text: '지난 예약 3번이 모두 1인 2~3만 원대였어요. 예산을 '}, {text: '2~3만 원', strong: true}, {text: '으로 채워 둘게요.'}],
    },
    example: {title: '최근 예약 3번, 모두 강남', detail: '1인 2~3만 원대 한식이었어요.'},
  },
  {
    id: 'pay',
    name: '네이버페이',
    short: '페이',
    // 피그마 글('결제 기록을 보고 지난 이야기를 봐요')은 무엇을 가져오는지 알기 어려워서 고쳤습니다.
    line: '결제 기록으로 평소 금액대를 알아봐요',
    takes: ['음식점 결제의 1인 평균 금액대', '교통 결제가 있는지(대중교통·택시)'],
    skips: ['카드 번호, 계좌, 정확한 금액', '음식점이 아닌 쇼핑 결제'],
    usage: {
      when: '이동 수단을 고를 때',
      parts: [{text: '지난달에는 교통 결제가 대부분 지하철이었어요. 이동 수단을 '}, {text: '대중교통', strong: true}, {text: '으로 채워 둘게요.'}],
    },
    example: {title: '식사 결제 평균 1인 2만 원대', detail: '지난달 교통 결제는 대중교통이 많았어요.'},
  },
  {
    id: 'cafe',
    name: '네이버 카페',
    short: '카페 글',
    // 피그마 글('자주 방문한 카페를 바탕으로 추천해요')은 커피숍처럼 읽히고, 실제로는 내가 쓴 글에서 빼고 싶은 것을 찾으므로 고쳤습니다.
    line: '내 글에서 피하고 싶은 것을 찾아요',
    takes: ['내가 쓴 글과 댓글 중 음식점·모임 이야기'],
    skips: ['다른 사람이 쓴 글', '가입한 카페 목록과 쪽지'],
    usage: {
      when: '빼고 싶은 것을 고를 때',
      parts: [{text: '"자리가 시끄러웠어요"라고 쓴 글이 있어요. '}, {text: '시끄러운 곳', strong: true}, {text: '은 빼 둘게요.'}],
    },
    example: {title: '모임 후기 글 1개', detail: '"자리가 시끄러워서 대화가 힘들었어요"라고 쓰셨어요.'},
  },
  {
    id: 'blog',
    name: '네이버 블로그',
    short: '블로그',
    // 피그마 글('이웃과 내 블로그에서 취향을 찾아요')과 달리 이웃 글은 보지 않으므로 고쳤습니다.
    line: '맛집 글에서 좋아하는 음식을 찾아요',
    takes: ['내가 쓴 공개 맛집 글의 음식 종류', '글에 쓴 못 먹는 음식'],
    skips: ['비공개 글과 사진', '이웃 목록과 방문 통계'],
    usage: {
      when: '먹고 싶은 것을 고를 때',
      parts: [{text: '맛집 글 4개 중 3개가 국물 요리예요. 먹고 싶은 것에 '}, {text: '국물', strong: true}, {text: '을 넣어 둘게요.'}],
    },
    example: {title: '맛집 글 4개 중 3개가 국물 요리', detail: '"회는 잘 못 먹어요"라는 문장이 있었어요.'},
  },
];

export const SERVICE_BY_ID = Object.fromEntries(NAVER_SERVICES.map((service) => [service.id, service])) as Record<ServiceId, NaverService>;
