/**
 * 구구당 강남본점 정보 탭입니다. 네이버 플레이스 정보 탭 캡처를 컴포넌트로 옮겼습니다.
 * 소개 → 편의시설 및 서비스 → 주차 → 좌석·공간 → 결제수단 → SNS → 정보 수정 제안 순서입니다.
 * 글은 캡처에 적힌 그대로이고, 주차 안내는 캡처처럼 세 줄째의 '요...'에서 잘린 채로 둡니다.
 * 주차 안내 끝의 펼치기 화살표는 누를 때 반응만 보입니다(캡처 뒤의 글이 없어서 펼칠 내용이 없습니다).
 */
import type {CSSProperties} from 'react';
import {Icon} from '@astryxdesign/core/Icon';
import {VStack} from '@astryxdesign/core/Stack';
import {Armchair, Baby, CalendarCheck, ChevronDown, CircleParkingOff, ShoppingBag, Toilet, Users, Wifi} from 'lucide-react';
import {infoPhotos} from '../../../assets/places/gugudang/photos/info';
import {Pressable} from '../../../components/Pressable';
import {FacilityGrid, IconLine, InfoIntro, InfoNote, InfoSection, InfoSuggestBox, SnsList, TwoColumnList} from '../sections/info';

const INTRO = `*강남역 맛집*
맛있는 음식을 먹어 즐겁고, 좋은 사람과 재밌는 이야기가 이어지는 공간, 구구당(口口堂)입니다.`;

const FACILITIES = [
  {icon: CalendarCheck, label: '예약'},
  {icon: Toilet, label: '남/녀 화장실\n구분'},
  {icon: Users, label: '단체 이용 가능'},
  {icon: Wifi, label: '무선 인터넷'},
  {icon: Armchair, label: '대기공간'},
  {icon: Baby, label: '유아의자'},
  {icon: ShoppingBag, label: '포장'},
];

const PARKING_NOTE =
  '🚗 주차 안내 매장 내 주차는 불가한 점 양해 부탁드립니다. 인근 유료 주차장을 이용해 주세요. 📍 세명주차장 • 요금: 30분 3,000원 • 주 소: 서울 강남구 강남대로106길 25 📍 강림빌딩 주차장 • 요... ';

/** 글 줄 안에 놓는 화살표 버튼입니다. 글과 같은 줄에 머물도록 inline-flex로 둡니다. */
const INLINE_MORE: CSSProperties = {display: 'inline-flex', verticalAlign: 'middle'};

const SEATS = [{title: '단체석', sub: '최소 6명 ~ 최대 14명'}, {title: '입식'}];

const PAYMENTS = [{title: '지역화폐 (모바일형)'}, {title: '제로페이'}, {title: '네이버페이'}, {title: '간편결제'}];

export default function InfoTab() {
  return (
    <VStack>
      <InfoIntro avatar={infoPhotos.avatar} text={INTRO} />
      <InfoSection title="편의시설 및 서비스" hasLine={false}>
        <FacilityGrid items={FACILITIES} />
      </InfoSection>
      <InfoSection title="주차">
        <VStack gap={4}>
          <IconLine icon={CircleParkingOff} title="주차 불가" />
          <InfoNote color="text">
            {PARKING_NOTE}
            <Pressable label="주차 안내 펼치기" style={INLINE_MORE}>
              <Icon icon={ChevronDown} size="sm" color="secondary" />
            </Pressable>
          </InfoNote>
        </VStack>
      </InfoSection>
      <InfoSection title="좌석·공간">
        <TwoColumnList items={SEATS} rowGap="12px" />
      </InfoSection>
      <InfoSection title="결제수단">
        <TwoColumnList items={PAYMENTS} rowGap="15px" />
      </InfoSection>
      <InfoSection title="SNS">
        <SnsList
          items={[
            {kind: 'web', label: 'https://app.catchtable.co.kr/ct/shop/gugudang'},
            {kind: 'instagram', label: '인스타그램'},
          ]}
        />
      </InfoSection>
      <InfoSuggestBox art={infoPhotos.suggest} />
    </VStack>
  );
}
