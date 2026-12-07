/**
 * 자매수산 정보 탭입니다. 네이버 플레이스 정보 탭 캡처를 컴포넌트로 옮겼습니다.
 * 소개(접힌 상태) → 편의시설 및 서비스 → 주류 및 콜키지 → 주차 → 좌석·공간 → 결제수단 → SNS → 정보 수정 제안 순서입니다.
 * 글은 캡처에 적힌 그대로이고, 소개 글은 캡처에서 흐리게 잘린 곳까지만 옮겼습니다.
 */
import {VStack} from '@astryxdesign/core/Stack';
import {BottleWine, CalendarCheck, CircleParking, ShoppingBag, Toilet, Users, Wifi} from 'lucide-react';
import {infoPhotos} from '../../../assets/places/jamaesusan/photos/info';
import {
  FacilityGrid,
  GrayChipList,
  IconLine,
  InfoIntro,
  InfoNote,
  InfoSection,
  InfoSuggestBox,
  ParkingBox,
  SnsList,
  TwoColumnList,
} from '../sections/info';

const INTRO = `자매수산은 겨울 방어와 회 한쌈을 즐길 수 있는 강남역 활어회 전문점입니다. 강남역 11번 출구에서 도보 5분 거리에 있으며, 청모(청첩장모임), 회식, 동호회 등 인원에 맞는 단체 좌석을 안내합니다.

[겨울 방어로 알려진 자매수산]
크기만 보지 않고 몸통이 두툼하고 살이 잘 오른 방어를 선별합니다. 고소한 기름기와 탄탄한 식감의 균형을 중요하게 생각하며, 두툼하게 썬 회를 준비합니다.
좋은 횟감의 선별과 빠른 회전에 따른 신선도 관리에 신경 씁`;

const FACILITIES = [
  {icon: CalendarCheck, label: '예약'},
  {icon: ShoppingBag, label: '포장'},
  {icon: Toilet, label: '남/녀 화장실\n구분'},
  {icon: Users, label: '단체 이용 가능'},
  {icon: Wifi, label: '무선 인터넷'},
];

const CORKAGE = [
  {label: '와인', value: '무료 (최대 1병)'},
  {label: '위스키', value: '무료 (최대 1병)'},
  {label: '사케', value: '무료 (최대 1병)'},
  {label: '전통주', value: '무료 (최대 1병)'},
];

const SEATS = [
  {title: '룸', sub: '최소 6명 ~ 최대 15명'},
  {title: '단체석', sub: '최소 6명 ~ 최대 22명'},
];

const PAYMENTS = [{title: '지역화폐 (지류형)'}, {title: '지역화폐 (카드형)'}, {title: '지역화폐 (모바일형)'}, {title: '제로페이'}];

export default function InfoTab() {
  return (
    <VStack>
      <InfoIntro avatar={infoPhotos.avatar} text={INTRO} isClipped />
      <InfoSection title="편의시설 및 서비스" hasLine={false}>
        <FacilityGrid items={FACILITIES} />
      </InfoSection>
      <InfoSection title="주류 및 콜키지">
        <VStack gap={3}>
          <IconLine icon={BottleWine} title="콜키지 가능" tag="매장 판매 주류 제외">
            <GrayChipList items={CORKAGE} />
          </IconLine>
          <InfoNote>네이버 영수증리뷰 작성시, 콜키지프리 1병</InfoNote>
        </VStack>
      </InfoSection>
      <InfoSection title="주차">
        <VStack gap={4}>
          <IconLine icon={CircleParking} title="주차가능" tag="유료" tagTone="filled">
            <VStack>
              <InfoNote>최초 60분 4,000원</InfoNote>
              <InfoNote>추가 요금 60분당 4,000원, 최대 15,000원</InfoNote>
            </VStack>
          </IconLine>
          <VStack gap={2}>
            <InfoNote color="text">인근 대체 주차장 안내</InfoNote>
            <ParkingBox name="하나유료주차장" distance="이 장소에서 110m" address="서울 강남구 역삼동 621" />
          </VStack>
          <InfoNote>
            자매수산에서 신논현 방향으로 100m 직진후 우측 보시면, 하나유료주차장 있고, 그 언덕쪽으로 쭉 주차장들이 있는데 언덕쪽 주차장들이 더
            저렴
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
            {kind: 'web', label: 'https://jamae-susan-gangnam-hanssam.fondrat...'},
            {kind: 'blog', label: '블로그'},
            {kind: 'instagram', label: '인스타그램'},
          ]}
        />
      </InfoSection>
      <InfoSuggestBox art={infoPhotos.suggest} />
    </VStack>
  );
}
