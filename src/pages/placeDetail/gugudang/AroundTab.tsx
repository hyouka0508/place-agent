/**
 * 구구당 강남본점 주변 탭입니다. 네이버 플레이스 주변 탭 캡처(맛집·카페)를 컴포넌트로 옮겼습니다.
 * - 가게 순서, 이름, 표시, 혜택, 영업 상태, 리뷰 수, 거리는 캡처에 적힌 그대로입니다.
 * - 사진 위 작성자 이름은 PlacePhoto의 caption으로 다시 그렸고, 작성자 프로필 그림은 넣지 않았습니다.
 * - 사람 얼굴이 보이는 사진 자리는 회색 칸입니다.
 * - 캡처는 맨 위 분류 칩 아래부터 이미 넘긴 상태라서, 둘째 줄 칩과 첫 가게(사진 아래쪽만 보임)가 가려져 있습니다.
 *   둘째 줄 칩은 자매수산 캡처와 같은 칩으로 채웠고, 이름이 보이지 않는 첫 가게는 넣지 않았습니다.
 */
import {VStack} from '@astryxdesign/core/Stack';
import {aroundPhotos} from '../../../assets/places/gugudang/photos/around';
import {AroundChips, AroundList, type AroundPhoto, type AroundPlace} from '../sections/around';

const GROUPS = ['맛집·카페', '놀거리', '취미생활', '명소', '아이와함께'];
const KINDS = ['음식점', '포토존', '카페', '현지인맛집', '요리주점', 'TV나온'];

/** 가게 사진 네 장에 작성자 이름을 붙입니다. */
function photos(key: string, captions: string[] = []): AroundPhoto[] {
  return (aroundPhotos[key] ?? []).map((photo, index) => ({photo, caption: captions[index]}));
}

const PLACES: AroundPlace[] = [
  {
    name: '멜로우가든 강남점',
    badges: ['npay', 'booking', 'talk', 'coupon'],
    category: '양식',
    benefit: '포토리뷰 음료 쿠폰 외',
    status: '영업 전',
    review: '2,685',
    distance: '160m',
    isPlacePlus: true,
    photos: photos('mellowGarden', ['멜로우가든', '멜로우가든', '멜로우가든', '팁엔현']),
  },
  {
    name: '베네티',
    badges: ['npay', 'booking', 'talk'],
    category: '양식',
    status: '영업 중',
    review: '1,648',
    isAccessible: true,
    distance: '170m',
    isPlacePlus: true,
    photos: photos('veneti', ['사진장수', '이은', 'nIJI', '구예팔']),
  },
  {
    name: '꾸아 강남역CGV점',
    badges: ['coupon'],
    category: '베트남음식',
    benefit: '쉬림프라이스롤or넴(만두) 쿠폰',
    status: '영업 중',
    review: '8,715',
    distance: '180m',
    isPlacePlus: true,
    photos: photos('kkua', ['가을', '레오', '김상민 회...', '구름']),
  },
  {
    name: '소보키 강남점',
    badges: ['npay', 'booking', 'talk', 'coupon'],
    category: '요리주점',
    benefit: '생일/청모 시 하이볼 2잔 쿠폰 외',
    status: '영업 중',
    review: '1.3만',
    distance: '190m',
    isPlacePlus: true,
    photos: photos('soboki', ['여루미', '치와바타', '준픽', '메링메리']),
  },
  {
    name: '아웃백스테이크하우스 강남교보타워점',
    badges: ['booking'],
    category: '패밀리레스토랑',
    status: '영업 중',
    review: '1,075',
    isAccessible: true,
    distance: '340m',
    photos: photos('outback', ['lim90073', '혜야', '솜히', '요니']),
  },
  {
    name: '오뎅오색 강남역점',
    badges: ['coupon'],
    category: '이자카야',
    benefit: '4-7pm 생맥주 2900원 쿠폰 외',
    status: '영업 전',
    review: '3,370',
    distance: '370m',
    photos: photos('odengOsaek', ['review', '선비', '완뚝녀', '문창구']),
  },
  {
    name: '바리에가타 신논현',
    badges: ['npay', 'booking', 'talk'],
    category: '이탈리아음식',
    benefit: '강남권 데이트 명소 파스타집',
    status: '영업 중',
    review: '4,014',
    isAccessible: true,
    distance: '580m',
    isAd: true,
    isPlacePlus: true,
    photos: photos('variegataAd'),
  },
  {
    name: '공감블랙 신사',
    badges: ['npay', 'booking'],
    category: '이자카야',
    benefit: '프라이빗룸과 대형 테라스 보유',
    status: '영업 전',
    review: '2,908',
    distance: '1.9km',
    isAd: true,
    isPlacePlus: true,
    photos: photos('gonggamBlack'),
  },
  {
    name: '29펍 강남역점 UK Classic',
    badges: ['booking', 'talk'],
    category: '양식',
    status: '영업 전',
    review: '2,213',
    distance: '370m',
    photos: photos('pub29', ['윱', '부자할비', '리뷰로거', 'SeoulFo...']),
  },
  {
    name: '주도락 강남점',
    badges: ['booking', 'talk', 'coupon'],
    category: '요리주점',
    benefit: '[포토리뷰] 딸기셔벗 쿠폰 외',
    status: '영업 중',
    review: '3,879',
    distance: '380m',
    isPlacePlus: true,
    photos: photos('judorak', ['효니', '멋장이', '황하프', '아무진경지']),
  },
  {
    name: '단성무이 강남점',
    badges: ['coupon'],
    category: '요리주점',
    benefit: '청첩장모임 5% 할인 쿠폰 외',
    status: '영업 전',
    review: '1,874',
    distance: '380m',
    photos: photos('danseongmui', ['유울', '블루애플', '온온이', '소소한 서립']),
  },
  {
    name: '은행골 강남역점',
    badges: ['booking', 'coupon'],
    category: '초밥,롤',
    benefit: '알림받기 하면 음료 1개 쿠폰',
    status: '영업 중',
    review: '1.8만',
    distance: '380m',
    isPlacePlus: true,
    photos: photos('eunhaenggol', ['숨키', '우아주', '야망쟁이', '치부르']),
  },
  {
    name: '에이치가든 강남점',
    badges: ['npay', 'booking'],
    category: '뷔페',
    status: '영업 중',
    review: '385',
    isAccessible: true,
    distance: '390m',
    photos: photos('hGarden', ['hyunyyam', '세자매 먹...', '지희희', '쏘쏘']),
  },
  {
    name: '온센 강남점',
    category: '일식당',
    status: '영업 중',
    review: '3,961',
    distance: '390m',
    photos: photos('onsen', ['newise01', 'lpioj34', '홋토토', '샷갓퀸']),
  },
  {
    name: '플랫나인',
    badges: ['npay', 'booking'],
    category: '요리주점',
    status: '영업 전',
    review: '7,852',
    isAccessible: true,
    distance: '400m',
    isPlacePlus: true,
    photos: photos('flatNine', ['지도링', '입력중', '은디', '핏팟']),
  },
  {
    name: '다운타우너 강남',
    badges: ['npay', 'coupon'],
    category: '햄버거',
    benefit: '알림받기 하면 영수증 리뷰 콘샐러드 제공 쿠폰',
    status: '영업 중',
    review: '1,584',
    distance: '430m',
    photos: photos('downtowner', ['너글잉', '건강한돼지', '토리', '트윈패밀리']),
  },
  {
    name: 'LP바 제플린',
    badges: ['booking', 'coupon'],
    category: '바(BAR)',
    benefit: '알림받기 하면 10% 할인 쿠폰',
    status: '영업 종료',
    review: '1,800',
    distance: '430m',
    isPlacePlus: true,
    photos: photos('lpZeppelin', ['키다리박...', '이당한의원', '리지아', '후후']),
  },
];

export default function AroundTab() {
  return (
    <VStack>
      <AroundChips groups={GROUPS} kinds={KINDS} />
      <AroundList places={PLACES} photoWidth={100} photoHeight={133.5} />
    </VStack>
  );
}
