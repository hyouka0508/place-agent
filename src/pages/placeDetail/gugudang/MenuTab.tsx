/**
 * 구구당 강남본점 메뉴 탭입니다. 네이버 플레이스 메뉴 탭 캡처를 컴포넌트로 옮겼습니다.
 * 캡처 맨 위의 시계 광고 띠는 옮기지 않았습니다. 메뉴 이름, 설명, 가격은 캡처 글 그대로입니다.
 * 캡처에는 분류 칩이 없고, '추천 메뉴 10' 아래에 제목 없는 전체 메뉴 목록이 이어집니다(추천 메뉴 10개가 다시 나옵니다).
 */
import {VStack} from '@astryxdesign/core/Stack';
import {menuPhotos as p} from '../../../assets/places/gugudang/photos/menu';
import {MenuBoardSection, MenuSection, type MenuItem} from '../sections/menu';

const PHOTO_SIZE = 100;

const RECOMMENDED: MenuItem[] = [
  {
    name: '홍육면',
    description: '진한 육수에 부드러운 부채살과 도가니,구구당만의 특제 홍유로 얼얼하게 맛을 낸 홍유면!',
    price: '16,900원',
    photo: p.hongyukmyeon,
    isSignature: true,
  },
  {
    name: '홍콩 파스타',
    description: '소고기가 듬뿍 들어가 매콤하고 알싸한 풍미가 살아있는, 구구당 시그니처 마라 크림 파스타',
    price: '18,900원',
    photo: p.hongkongPasta,
    isSignature: true,
  },
  {
    name: '구구당 멘보샤',
    description: '꽉 찬 새우살을 담백한 바게트 사이에 넣어 바삭하게 튀겨낸 구구당 멘보샤',
    price: '8,900원',
    photo: p.menbosha,
    isSignature: true,
  },
  {
    name: '치킨 차오멘',
    description: '쫄깃한 통닭다리살이 듬뿍 올라가고, 신선한 채소를 짭조름한 소스에 볶아 완성한 치킨 차오멘',
    price: '18,900원',
    photo: p.chowMein,
    isSignature: true,
  },
  {
    name: '우육탕면',
    description: '살살 녹는 부드러운 소고기가 듬뿍 들어가고 진하고 깊은 국물 맛이 일품인 구구당 우육탕면',
    price: '16,900원',
    photo: p.uyuktangmyeon,
    isSignature: true,
  },
  {
    name: '둥베이 꿔바로우',
    description: '신선한 돈등심을 바삭하게 튀겨 새콤달콤한 소스를 듬뿍 더한 둥베이 스타일의 구구당 꿔바…',
    price: '23,900원',
    photo: p.kkwobarou,
    isSignature: true,
  },
  {name: '홍콩 큐브 스테이크', price: '23,900원', photo: p.cubeSteak, isSignature: true},
  {name: '블랙페퍼 큐브 스테이크', price: '23,900원', photo: p.pepperSteak, isSignature: true},
  {name: '왕새우탕면', price: '16,900원', photo: p.shrimpNoodle, isSignature: true},
  {
    name: '냉육면',
    description: '100% 소고기로 깊게 우려낸 진한 육수를 차갑게 담아낸 쫄깃하고 시원한 구구당 냉육면',
    price: '14,900원',
    photo: p.naengyukmyeon,
    isSignature: true,
  },
];

const ALL_MENU: MenuItem[] = [
  ...RECOMMENDED,
  {name: '버섯 소이 파스타', price: '17,900원', photo: p.mushroomPasta},
  {name: '딴딴 라구 파스타', price: '18,900원', photo: p.dandanPasta},
  {name: '치즈 라구 그라탕', price: '18,900원', photo: p.ragoutGratin},
  {name: '왕새우 볶음밥', price: '13,900원', photo: p.shrimpRice},
  {
    name: '구구당 홍콩토스트',
    description: '흑당 시럽을 듬뿍 뿌려 달콤한 풍미가 살아있는 구구당의 시그니처 홍콩식 토스트',
    price: '9,000원',
    photo: p.toast,
  },
  {
    name: '파이황과',
    description: '(사이드추천)아삭아삭한 오이에 알싸한 마라 소스를 곁들여 완성한 쓰촨 스타일의 오이 샐러드',
    price: '7,000원',
    photo: p.paihuanggua,
  },
  {name: '연유꽃빵튀김', price: '4,000원', photo: p.kkotbbang},
  {name: 'set A', description: '우육탕면 / 파이황과 / 에이드 택 1', price: '29,800원', photo: p.setA},
  {name: 'set B', description: '홍콩파스타 / 구구당 멘보샤 1/2 / 에이드 택1', price: '31,000원', photo: p.setB},
  {name: 'set C', description: '왕새우볶음밥 / 홍콩 큐브 스테이크 / 에이드 택 1', price: '39,000원', photo: p.setC},
  {
    name: 'set D',
    description: '버섯 소이 파스타 / 치킨 차오멘 / 둥베이 꿔바로우 / 보코치니치즈샐러드 / 에이드 택1',
    price: '69,000원',
    photo: p.setD,
  },
  {name: '바이올렛베리 에이드', price: '5,900원', photo: p.violetAde},
  {name: '블루레몬 에이드', price: '5,900원', photo: p.blueLemonAde},
  {name: '핑크구아바 에이드', price: '5,900원', photo: p.guavaAde},
  {name: '레드체리 에이드', price: '5,900원', photo: p.cherryAde},
  {name: '홍콩 밀크티', price: '6,900원', photo: p.milkTea},
];

export default function MenuTab() {
  return (
    <VStack>
      <MenuSection title="추천 메뉴" items={RECOMMENDED} photoSize={PHOTO_SIZE} hasBand={false} />
      <MenuSection items={ALL_MENU} photoSize={PHOTO_SIZE} updatedAt="26.09.11" />
      <MenuBoardSection count={8} photos={[p.board1, p.board2, p.board3]} size={115} />
    </VStack>
  );
}
