/**
 * 할머니의 부뚜막 강남역점 주변 탭입니다. 팀 피그마 12주차_화면의 '주변'(795:3041) 캡처(맛집·카페)를 컴포넌트로 옮겼습니다.
 * - 가게 순서, 이름, 표시, 혜택, 영업 상태, 리뷰 수, 거리, 광고 표시는 캡처에 적힌 그대로입니다.
 *   캡처처럼 트라가 강남역점, 소보키 강남점, 차이룸 강남점은 두 번(광고 한 번, 목록 한 번) 나옵니다.
 * - 맥켄치킨은 캡처에 영업 상태가 없어서 리뷰 수부터 씁니다.
 * - 사진 위 작성자 이름은 PlacePhoto의 caption으로 다시 그렸고, 작성자 프로필 그림은 넣지 않았습니다.
 * - 사람 얼굴이 보이는 사진 자리(cafe imt 둘째, 은행골 넷째)는 회색 칸입니다.
 */
import {VStack} from '@astryxdesign/core/Stack';
import {aroundPhotos} from '../../../assets/places/halmeoni/photos/around';
import {AroundChips, AroundList, type AroundPhoto, type AroundPlace} from '../sections/around';

const GROUPS = ['맛집·카페', '놀거리', '취미생활', '명소', '아이와함께'];
const KINDS = ['음식점', '포토존', '카페', '현지인맛집', '요리주점', 'TV나온'];

/** 가게 사진 네 장에 작성자 이름을 붙입니다. */
function photos(key: string, captions: string[] = []): AroundPhoto[] {
  return (aroundPhotos[key] ?? []).map((photo, index) => ({photo, caption: captions[index]}));
}

const PLACES: AroundPlace[] = [
  {
    name: '트라가 강남역점',
    badges: ['booking', 'talk', 'coupon'],
    category: '스페인음식',
    benefit: '스페인음식점 강남역맛집 와인',
    status: '영업 중',
    review: '2만',
    distance: '280m',
    isAd: true,
    isPlacePlus: true,
    photos: photos('tragaAd'),
  },
  {
    name: '소보키 강남점',
    badges: ['npay', 'booking', 'talk', 'coupon'],
    category: '요리주점',
    benefit: '생일/청모 시 하이볼 2잔 쿠폰 외',
    status: '영업 중',
    review: '1.3만',
    distance: '780m',
    isAd: true,
    isPlacePlus: true,
    photos: photos('sobokiAd'),
  },
  {
    name: '퀸즈가든 강남역점',
    badges: ['booking', 'talk', 'coupon'],
    category: '샤브샤브',
    benefit: '초.중.고등학생 20% 할인 쿠폰 외',
    status: '영업 중',
    review: '1만',
    distance: '50m',
    photos: photos('queensGarden', ['솔라', '리빙경제 ...', '지구', 'cookie']),
  },
  {
    name: '우니도 강남점',
    badges: ['npay', 'booking', 'coupon'],
    category: '일식당',
    benefit: '청첩장모임 10% 할인 쿠폰 외',
    status: '영업 중',
    review: '4,314',
    distance: '90m',
    isPlacePlus: true,
    photos: photos('unido', ['Nelly', '나망이', 'JINIpic', '준픽']),
  },
  {
    name: '이자카야열 강남점',
    badges: ['booking'],
    category: '이자카야',
    status: '영업 중',
    review: '2,664',
    distance: '110m',
    isPlacePlus: true,
    photos: photos('izakayaYeol', ['izakaya...', 'izakaya...', 'izakaya...', '우주']),
  },
  {
    name: '차이룸 강남점',
    badges: ['npay', 'booking', 'coupon'],
    category: '중식당',
    benefit: '골든 유자에이드 1잔 제공 쿠폰 외',
    status: '영업 중',
    review: '934',
    isAccessible: true,
    distance: '180m',
    photos: photos('chairoom', ['쮸나', 'Muni', '둥이', '빨간쌀']),
  },
  {
    name: '강남붕어빵',
    badges: ['talk'],
    category: '종합분식',
    status: '영업 중',
    review: '368',
    distance: '250m',
    photos: photos('bungeoppang', ['쏘신소신', '돌코', '핏푸디', '밥 두둥']),
  },
  {
    name: '트라가 강남역점',
    badges: ['booking', 'talk', 'coupon'],
    category: '스페인음식',
    benefit: '수험생 가족 10% 할인 쿠폰 외',
    status: '영업 중',
    review: '2만',
    distance: '280m',
    isPlacePlus: true,
    photos: photos('traga', ['네네', '윤정', '워니으니', '금붕']),
  },
  {
    name: 'cafe imt 강남서초타운점',
    category: '카페',
    status: '영업 중',
    review: '271',
    distance: '330m',
    photos: photos('cafeImt', ['곰얀', '디노', 'Gloria 조...', 'ggomi']),
  },
  {
    name: '애슐리퀸즈 강남역점',
    badges: ['booking'],
    category: '패밀리레스토랑',
    status: '영업 중',
    review: '1,798',
    distance: '340m',
    photos: photos('ashleyQueens', ['Frankia', '달고양이', '뚜벅이는 ...', '수봉']),
  },
  {
    name: '중화객잔수 강남점',
    category: '중식당',
    status: '영업 중',
    review: '611',
    distance: '400m',
    isPlacePlus: true,
    photos: photos('junghwa', ['사각사마', '배고픈쏘', '무우무뭄', '짜니']),
  },
  {
    name: '비어드파파 스포렉스서초점',
    category: '슈',
    status: '영업 중',
    review: '114',
    distance: '460m',
    photos: photos('beardPapa', ['룰루루79', '소소', '씩씩마미', '햅삐']),
  },
  {
    name: '살룬4350',
    badges: ['booking', 'coupon'],
    category: '양식',
    benefit: '네이버 예약시 몽키숄더 하이볼 100%제공 쿠폰 외',
    status: '영업 중',
    review: '604',
    distance: '1.5km',
    isAd: true,
    isPlacePlus: true,
    photos: photos('saloonAd'),
  },
  {
    name: '차이룸 강남점',
    badges: ['npay', 'booking', 'coupon'],
    category: '중식당',
    benefit: '골든 유자에이드 1잔 제공 쿠폰 외',
    status: '영업 중',
    review: '934',
    isAccessible: true,
    distance: '180m',
    isAd: true,
    photos: photos('chairoomAd'),
  },
  {
    name: '낙원타코 강남역점',
    badges: ['coupon'],
    category: '멕시코,남미음식',
    benefit: '알림받기 하면 탄산음료 1잔 무료 쿠폰',
    status: '영업 중',
    review: '1.1만',
    distance: '480m',
    photos: photos('nakwonTaco', ['딘블', 'milly', '수달00', '일상']),
  },
  {
    name: '더몰트하우스 강남역점',
    badges: ['npay', 'booking', 'coupon'],
    category: '이탈리아음식',
    benefit: '영수증 리뷰 이벤트 디저트 쿠폰',
    status: '영업 중',
    review: '3,095',
    distance: '500m',
    isPlacePlus: true,
    photos: photos('maltHouse', ['지연', 'velylin', '흑동별동', '윤뉸']),
  },
  {
    name: '다운타우너 강남',
    badges: ['npay', 'coupon'],
    category: '햄버거',
    benefit: '알림받기 하면 영수증 리뷰 콘샐러드 제공 쿠폰',
    status: '영업 중',
    review: '1,584',
    distance: '540m',
    photos: photos('downtowner', ['너글잉', '건강한돼지', '토리', '트윈패밀리']),
  },
  {
    name: '단성무이 강남점',
    badges: ['coupon'],
    category: '요리주점',
    benefit: '청첩장모임 5% 할인 쿠폰 외',
    status: '영업 중',
    review: '1,874',
    distance: '580m',
    photos: photos('danseongmui', ['유울', '블루애플', '온온이', '소소한 서랍']),
  },
  {
    name: '주도락 강남점',
    badges: ['booking', 'talk', 'coupon'],
    category: '요리주점',
    benefit: '[포토리뷰] 딸기셔벗 쿠폰 외',
    status: '영업 중',
    review: '3,891',
    distance: '590m',
    isPlacePlus: true,
    photos: photos('judorak', ['효니', '멋장이', '황하프', '야무진경자']),
  },
  {
    name: '29펍 강남역점 UK Classic',
    badges: ['booking', 'talk'],
    category: '양식',
    status: '영업 중',
    review: '2,214',
    distance: '590m',
    photos: photos('pub29', ['윱', '부자할비', '리뷰로거', 'SeoulFo...']),
  },
  {
    name: '플랫나인',
    badges: ['npay', 'booking'],
    category: '요리주점',
    status: '곧 영업 시작',
    review: '7,853',
    isAccessible: true,
    distance: '720m',
    isPlacePlus: true,
    photos: photos('flatNine', ['지도링', '입력중', '은디', '핏팟']),
  },
  {
    name: '은행골 강남역점',
    badges: ['booking', 'coupon'],
    category: '초밥,롤',
    benefit: '알림받기 하면 음료 1개 쿠폰',
    status: '영업 중',
    review: '1.8만',
    distance: '720m',
    isPlacePlus: true,
    photos: photos('eunhaenggol', ['숨키', '우아주', '야망쟁이', '치부르']),
  },
  {
    name: '맥켄치킨',
    category: '치킨,닭강정',
    review: '271',
    distance: '740m',
    photos: photos('mcken', ['은혜로운', '왕마', '햄짜', '오열무']),
  },
  {
    name: '소보키 강남점',
    badges: ['npay', 'booking', 'talk', 'coupon'],
    category: '요리주점',
    benefit: '생일/청모 시 하이볼 2잔 쿠폰 외',
    status: '영업 중',
    review: '1.3만',
    distance: '780m',
    isPlacePlus: true,
    photos: photos('soboki', ['여루미', '치와바타', '준픽', '메링메리']),
  },
];

export default function AroundTab() {
  return (
    <VStack>
      <AroundChips groups={GROUPS} kinds={KINDS} />
      <AroundList places={PLACES} photoWidth={97.5} photoHeight={130.5} />
    </VStack>
  );
}
