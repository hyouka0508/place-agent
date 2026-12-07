/**
 * 할머니의 부뚜막 강남역점 정보 탭입니다. 팀 피그마 12주차_화면의 '정보'(795:3067) 캡처를 컴포넌트로 옮겼습니다.
 * 소개(접힌 상태) → 편의시설 및 서비스 → 주차 → 좌석·공간 → 결제수단 → SNS → 정보 수정 제안 순서입니다.
 * 글은 캡처에 적힌 그대로이고, 소개 글은 캡처에서 흐리게 잘린 곳까지만 옮겼습니다.
 */
import {VStack} from '@astryxdesign/core/Stack';
import {Baby, CircleParking, ShoppingBag, Toilet, Users, Wifi} from 'lucide-react';
import {infoPhotos} from '../../../assets/places/halmeoni/photos/info';
import {FacilityGrid, IconLine, InfoIntro, InfoNote, InfoSection, InfoSuggestBox, SnsList, TwoColumnList} from '../sections/info';

const INTRO = `강남역 한식 맛집 할머니의 부뚜막 강남역점입니다.

아침마다 장에 나가
제일 신선한 재료부터 고르던 할머니의 마음으로
오늘도 부엌에 불을 지폈습니다.

매일 정성껏 만드는 반찬들과
집안 대대로 내려온 비법 파무침을 얹은 불향 가득한 불백,
묵은지와 여러 재료들을 넣고
구수하게 푹 끓여낸 청국장을 드실 수 있답니다.`;

const FACILITIES = [
  {icon: Users, label: '단체 이용 가능'},
  {icon: Wifi, label: '무선 인터넷'},
  {icon: Toilet, label: '남/녀 화장실\n구분'},
  {icon: ShoppingBag, label: '포장'},
  {icon: Baby, label: '유아의자'},
];

const SEATS = [{title: '좌식'}];

const PAYMENTS = [{title: '지역화폐 (모바일형)'}, {title: '제로페이'}, {title: '간편결제'}];

export default function InfoTab() {
  return (
    <VStack>
      <InfoIntro avatar={infoPhotos.avatar} text={INTRO} isClipped />
      <InfoSection title="편의시설 및 서비스" hasLine={false}>
        <FacilityGrid items={FACILITIES} />
      </InfoSection>
      <InfoSection title="주차">
        <VStack gap={4}>
          <IconLine icon={CircleParking} title="주차가능" tag="무료" tagTone="muted" />
          <InfoNote>대우도씨에빛2 지하주차장 1시간 무료 지원됩니다!</InfoNote>
        </VStack>
      </InfoSection>
      <InfoSection title="좌석·공간">
        <TwoColumnList items={SEATS} rowGap="12px" />
      </InfoSection>
      <InfoSection title="결제수단">
        <TwoColumnList items={PAYMENTS} rowGap="15px" />
      </InfoSection>
      <InfoSection title="SNS">
        <SnsList items={[{kind: 'web', label: 'https://www.grandmabuttumak.com'}]} />
      </InfoSection>
      <InfoSuggestBox art={infoPhotos.suggest} />
    </VStack>
  );
}
