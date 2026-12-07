/**
 * 자매수산 메뉴 탭입니다. 네이버 플레이스 메뉴 탭 캡처를 컴포넌트로 옮겼습니다.
 * 캡처 맨 위의 캐논 광고 띠는 옮기지 않았습니다. 메뉴 이름, 설명, 가격은 캡처 글 그대로입니다.
 */
import {VStack} from '@astryxdesign/core/Stack';
import {menuPhotos as p} from '../../../assets/places/jamaesusan/photos/menu';
import {MenuBoardSection, MenuCategoryChips, MenuSection, type MenuItem} from '../sections/menu';

const PHOTO_SIZE = 98;

const CATEGORIES = ['추천 메뉴', '서비스 혜택', '회', '계절메뉴', '요리', '신선한 해산물', '탕.식사류'];

const daebangeo: MenuItem = {
  name: '대방어 한쌈',
  description: '서울 3대 방어 맛집 자매수산의 대표메뉴',
  price: '66,000원',
  photo: p.daebangeo,
  isSignature: true,
};

const RECOMMENDED: MenuItem[] = [daebangeo];

const SERVICES: MenuItem[] = [
  {name: '와인/사케/위스키 콜키지프리 1병', description: '인원 상관없이 팀당 1병', price: '무료', photo: p.corkage},
  {
    name: '청첩장모임(청모) 대박 서비스',
    description: '고급안주 [단새우&안키모] 제공 (예약자 한정 쿠폰 다운로드 必)',
    price: '무료',
    photo: p.cheongmo,
  },
];

const RAW_FISH: MenuItem[] = [
  {
    name: '대광어 한쌈',
    description: '신선한 광어를 약시간 숙성해 쫄깃함과 감칠맛을 모두 잡았습니다. 미세한 차이를 느껴보세요.',
    price: '59,000원',
    photo: p.gwangeo,
  },
  {name: '참돔 한쌈', description: '바다의 여왕! 광어와 더불어 가장 많이 찾는 참돔', price: '55,000원', photo: p.chamdom},
  {name: '대광어-참돔 한쌈', description: '가장 인기있는 두 어종을 한번에~', price: '55,000원', photo: p.gwangeoChamdom},
  {
    name: '삼색막회무침',
    description: '특제소스가 버무려진 세가지 조화의 막회무침! 직원들이 강추하는 자매수산 시.그.니.처!',
    price: '49,000원',
    photo: p.makhoe,
  },
];

const SEASONAL: MenuItem[] = [
  daebangeo,
  {name: '한접시 두가지맛 가을 전어회', description: '당일 공수한 신선한 전어만 사용', price: '48,000원', photo: p.jeoneo},
  {
    name: '진짜 살아있는 생새우회',
    description: '싱싱하게 살아있는 생새우를 직접 눈앞에서 확인하실 수 있습니다.',
    price: '48,000원',
    photo: p.saeuHoe,
  },
  {
    name: '생새우소금구이(대하구이)',
    description: '죽은 새우가 아닌 살아있는 새우를 바로 잡아 조리합니다.',
    price: '48,000원',
    photo: p.daehaGui,
  },
  {
    name: '도다리회 한쌈',
    description: '담백하고 쫄깃한 봄 도다리회. 김과 깻잎에 안키모·명란무침·표고와사비 등 곁들임을 더해 한쌈…',
    price: '55,000원',
    photo: p.dodari,
  },
];

const DISHES: MenuItem[] = [
  {name: '갓 쪄낸 오징어통찜', description: '녹진한 맛이 일품인 오징오통찜', price: '20,000원', photo: p.ojingeo},
  {name: '맛도리 육회낙지탕탕이', description: '신선한 산낙지와 특제소스를 버무린 육회!', price: '28,000원', photo: p.yukhoeNakji},
  {name: '단새우와 안키모', description: '바다의 꿀과 바다의 푸아그라의 만남! 미식가 추천', price: '15,000원', photo: p.dansaeu},
  {name: '살얼음 동동 자매육수 물회', description: '살얼음 동동 자매특제 육수! 시원함의 끝판왕!', price: '28,000원', photo: p.mulhoe},
];

const SEAFOOD_TEXT = '왕성한 회전율로 매일 신선한 해산물이 입고 되어 1~2일 내에 모든 재료 소진!';

const SEAFOOD: MenuItem[] = [
  {name: '신선한 산낙지&멍게&해삼', description: SEAFOOD_TEXT, price: '43,000원', photo: p.nakjiMeonggeHaesam},
  {name: '신선한 산낙지&멍게', description: SEAFOOD_TEXT, price: '32,000원', photo: p.nakjiMeongge},
  {name: '신선한 산낙지&해삼', description: SEAFOOD_TEXT, price: '35,000원', photo: p.nakjiHaesam},
  {name: '신선한 멍게&해삼', description: SEAFOOD_TEXT, price: '29,000원', photo: p.meonggeHaesam},
  {name: '신선한 산낙지', description: SEAFOOD_TEXT, price: '25,000원', photo: p.nakji},
  {name: '신선한 멍게', description: SEAFOOD_TEXT, price: '18,000원', photo: p.meongge},
  {name: '신선한 해삼', description: SEAFOOD_TEXT, price: '23,000원', photo: p.haesam},
];

const MEALS: MenuItem[] = [
  {name: '통우럭 매운탕', description: '우럭 한마리가 통으로 들어가 감칠맛 최고', price: '23,000원', photo: p.maeuntang},
  {
    name: '자매특선 해물라면',
    description: '의도치 않게 가장 핫한 메뉴가 되버렸다. 진심 인생라면! 의심되면 잡솨봐!',
    price: '12,000원',
    photo: p.ramyeon,
  },
];

export default function MenuTab() {
  return (
    <VStack>
      <MenuCategoryChips items={CATEGORIES} />
      <MenuSection title="추천 메뉴" items={RECOMMENDED} photoSize={PHOTO_SIZE} hasBand={false} hasCount={false} />
      <MenuSection title="서비스 혜택" items={SERVICES} photoSize={PHOTO_SIZE} />
      <MenuSection title="회" items={RAW_FISH} photoSize={PHOTO_SIZE} />
      <MenuSection title="계절메뉴" items={SEASONAL} photoSize={PHOTO_SIZE} />
      <MenuSection title="요리" items={DISHES} photoSize={PHOTO_SIZE} />
      <MenuSection title="신선한 해산물" items={SEAFOOD} photoSize={PHOTO_SIZE} />
      <MenuSection title="탕.식사류" items={MEALS} photoSize={PHOTO_SIZE} updatedAt="26.11.29" />
      <MenuBoardSection count={2} photos={[p.board1, p.board2]} size={112} />
    </VStack>
  );
}
