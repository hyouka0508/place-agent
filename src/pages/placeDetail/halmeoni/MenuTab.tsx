/**
 * 할머니의 부뚜막 강남역점 메뉴 탭입니다. 팀 피그마 12주차_화면의 '메뉴'(795:2967) 캡처를 컴포넌트로 옮겼습니다.
 * 캡처 맨 위의 맥주 광고 띠는 옮기지 않았습니다. 메뉴 이름, 설명, 가격은 캡처 글 그대로입니다.
 * 캡처에는 분류 칩이 없고, '추천 메뉴 6' 아래에 제목 없는 전체 메뉴 목록이 이어집니다(같은 6개가 다시 나옵니다).
 * 피그마 프레임의 1081px 아래에는 자매수산 메뉴 캡처가 위 층에 겹쳐 있어서, 그 부분은 옮기지 않았습니다.
 */
import {VStack} from '@astryxdesign/core/Stack';
import {menuPhotos as p} from '../../../assets/places/halmeoni/photos/menu';
import {MenuBoardSection, MenuSection, type MenuItem} from '../sections/menu';

/** 메뉴 사진 한 변(402px 화면 기준)입니다. 캡처의 312px(1290px 폭)을 옮긴 값입니다. */
const PHOTO_SIZE = 97;

const MENU: MenuItem[] = [
  {
    name: '부뚜막 정식',
    description: '비법양념에 숙성을 거친 불맛 가득 품은 돼지불백과 할머니가 끓여주던 그 때 그 맛의 청국장',
    price: '14,000원',
    photo: p.set,
    isSignature: true,
  },
  {
    name: '청국장 백반',
    description: '깔끔하고 맛깔난 반찬과 할머니가 끓여주던 그 때 그 맛의 청국장 한 상',
    price: '10,000원',
    photo: p.cheonggukjang,
    isSignature: true,
  },
  {
    name: '직화오징어불백(2인)',
    description: '시그니처 불백과 꼬독꼬독한 오징어를 듬뿍 넣어 매콤하게 볶아낸 직화오징어불백',
    price: '32,000원',
    photo: p.squidBulbaek,
    isSignature: true,
  },
  {
    name: '직화오징어볶음(2인)',
    description: '안 먹어본 사람은 있어도 한번만 먹어본 사람은 없는 할머니의 부뚜막표 오징어볶음',
    price: '30,000원',
    photo: p.squidStirFry,
    isSignature: true,
  },
  {
    name: '육전&소문난파무침',
    description: '고소한 육전과 소문난 파무침의 환상궁합',
    price: '18,000원',
    photo: p.yukjeon,
    isSignature: true,
  },
  {
    name: '할머니의 도시락',
    description: '매일 정성껏 준비한 반찬과 불백, 청국장, 흑미밥으로 구성된 든든한 도시락',
    price: '13,000원',
    photo: p.dosirak,
    isNew: true,
  },
];

export default function MenuTab() {
  return (
    <VStack>
      <MenuSection title="추천 메뉴" items={MENU} photoSize={PHOTO_SIZE} hasBand={false} />
      <MenuSection items={MENU} photoSize={PHOTO_SIZE} updatedAt="26.11.19" />
      <MenuBoardSection count={2} photos={[p.board1, p.board2]} size={112} />
    </VStack>
  );
}
