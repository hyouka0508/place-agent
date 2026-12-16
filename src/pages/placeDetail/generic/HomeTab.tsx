/**
 * 공통 상세 화면의 홈 탭과 머리 부분입니다. 장소 데이터(R1 스키마)로 그립니다.
 * 순서는 네이버 플레이스 홈 탭과 같습니다: 예약 → 정보 줄 → 메뉴 → 리뷰 → 지도.
 * 데이터에 없는 구역은 그리지 않습니다.
 */
import {use} from 'react';
import {Icon} from '@astryxdesign/core/Icon';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {AlertTriangle, CheckCircle2, Clock, Phone, Store, TrainFront, Wallet} from 'lucide-react';
import {ChatContext} from '../../../state/room';
import {conditionSummary, findRanked} from '../../../cards/v2helpers';
import type {PlaceId} from '../../../shared/places';
import {useDetailFrame, useDetailRecord} from '../detailContext';
import {Line, MoreButton, PlaceSection} from '../parts';
import {MenuSection} from '../sections/menu';
import {BookingSection, CopyLink, Dot, HomeHeaderView, InfoRow} from '../sections/home';
import {tone} from '../tone';
import {budgetLabel} from '../../../shared/places';
import {
  capacityOf,
  chipDates,
  confirmLabel,
  hoursStatus,
  isReservable,
  keywordEmoji,
  menuItems,
  photosOf,
  reviewLine,
  stationLine,
} from './data';
import {EmptyNote, PlaceMapSection, ReviewItem} from './parts';

/** 머리 사진 줄에 넣는 사진 수입니다. */
const HEADER_PHOTOS = 5;

/** 탭 줄 위의 머리 부분입니다(이름, 분류·별점·리뷰, 영업 상태, 핵심 4액션, 모임 조건 요약). */
export function HomeHeader() {
  const record = useDetailRecord();
  const {goTab, placeId} = useDetailFrame();
  const chat = use(ChatContext);
  const ranked = chat ? findRanked(chat.room, chat.me, placeId as PlaceId)?.item : undefined;
  const cond = chat && ranked ? conditionSummary(chat.room, ranked) : null;
  const photos = photosOf(record, ['food', 'interior', 'exterior']).slice(0, HEADER_PHOTOS);
  return (
    <VStack>
      <HomeHeaderView
        data={{
          name: record.name,
          category: record.categoryLabel,
          rating: record.rating ? record.rating.toFixed(2).replace(/0$/, '') : undefined,
          reviews: reviewLine(record),
          hours: hoursStatus(record),
          photos: photos.map((photo) => ({photo, width: photos.length === 1 ? 370 : 250})),
          hasPlusBadge: false,
        }}
        onReserve={() => goTab('booking')}
        contextBanner={
          cond ? (
            <VStack style={{paddingInline: 'var(--pa-page-inset)'}}>
              <HStack
                gap={2}
                vAlign="center"
                paddingBlock={3}
                paddingInline={3}
                style={{
                  borderRadius: 'var(--pa-radius-notice)',
                  backgroundColor: 'var(--color-background-muted)',
                }}>
                {cond.allMet ? (
                  <Icon icon={CheckCircle2} size="sm" style={{color: 'var(--pa-color-positive)', flexShrink: 0}} />
                ) : (
                  <Icon icon={AlertTriangle} size="sm" style={{color: 'var(--color-text-warning)', flexShrink: 0}} />
                )}
                <Text size="sm" weight="bold" style={{flex: 1, minWidth: 0, wordBreak: 'keep-all'}}>
                  {cond.allMet
                    ? `${cond.fraction} · 세 분 조건에 모두 맞아요`
                    : cond.warnings > 0
                      ? `${cond.fraction} · 미리 알아둘 점 ${cond.warnings}개`
                      : cond.fraction}
                </Text>
              </HStack>
            </VStack>
          ) : undefined
        }
      />
    </VStack>
  );
}

function InfoLines() {
  const record = useDetailRecord();
  const hours = hoursStatus(record);
  const amenities = record.amenities.raw?.join(', ');
  return (
    <VStack gap={3} style={{paddingInline: 'var(--pa-page-inset)'}} paddingBlockStart={4} paddingBlockEnd={5}>
      <InfoRow icon={TrainFront}>
        <Text size="base" style={tone.text}>
          {stationLine(record)}
        </Text>
      </InfoRow>
      {hours && (
        <InfoRow icon={Clock}>
          <HStack vAlign="center" wrap="wrap">
            <Text size="base" weight="bold" style={tone.text}>
              {hours.status}
            </Text>
            <Dot />
            <Text size="base" style={tone.text}>
              {hours.detail}
            </Text>
          </HStack>
          {record.hours.holiday && (
            <Text size="sm" style={tone.sub}>
              {record.hours.holiday}
            </Text>
          )}
        </InfoRow>
      )}
      {record.phone && (
        <InfoRow icon={Phone}>
          <HStack gap={1} vAlign="center">
            <Text size="base" style={tone.text}>
              {record.phone}
            </Text>
            <CopyLink text={record.phone} what="전화번호" style={{marginInlineStart: '4px'}} />
          </HStack>
        </InfoRow>
      )}
      {record.budget && (
        <InfoRow icon={Wallet}>
          <Text size="base" style={tone.text}>
            {budgetLabel(record.budget)}
          </Text>
        </InfoRow>
      )}
      {amenities && (
        <InfoRow icon={Store}>
          <Text size="base" style={tone.text}>
            {amenities}
          </Text>
        </InfoRow>
      )}
    </VStack>
  );
}

/** 네이버 예약 구역입니다. 1판 3곳과 같은 회색 바탕 구역(BookingSection)을 씁니다. 모임 날짜를 골라 둡니다. */
function BookingPreview() {
  const record = useDetailRecord();
  const products = record.booking?.products ?? [];
  if (!products.length || !isReservable(record)) return null;
  const {labels, meetingIndex} = chipDates();
  const photo = photosOf(record, ['interior', 'food', 'exterior'])[0];
  return (
    <BookingSection
      count={String(products.length)}
      items={products.map((product) => ({photo, title: product.title, meta: `${capacityOf(product)} · ${confirmLabel(record)}`}))}
      dates={labels}
      selectedDate={meetingIndex}
    />
  );
}

function ReviewPreview() {
  const record = useDetailRecord();
  const {goTab} = useDetailFrame();
  const keywords = record.keywords.slice(0, 3);
  const reviews = record.reviews.slice(0, 2);
  if (!keywords.length && !reviews.length) return null;
  return (
    <PlaceSection title="방문자 리뷰" count={record.visitorReviewCount?.toLocaleString('ko-KR')}>
      <VStack gap={4}>
        {keywords.length > 0 && (
          <VStack gap={1.5}>
            {keywords.map((keyword) => (
              <HStack key={keyword.label} gap={2} vAlign="center">
                <Text size="base">{keywordEmoji(keyword.label)}</Text>
                <Text size="base" style={{...tone.text, flex: 1}}>
                  “{keyword.label}”
                </Text>
                {keyword.count !== undefined && (
                  <Text size="sm" style={tone.sub}>
                    {keyword.count.toLocaleString('ko-KR')}
                  </Text>
                )}
              </HStack>
            ))}
          </VStack>
        )}
        {keywords.length > 0 && reviews.length > 0 && <Line />}
        {reviews.map((review, index) => (
          <ReviewItem key={`${review.text}-${index}`} record={record} review={review} index={index} />
        ))}
        <HStack hAlign="center">
          <MoreButton label="리뷰 더보기" onClick={() => goTab('review')} />
        </HStack>
      </VStack>
    </PlaceSection>
  );
}

export default function HomeTab() {
  const record = useDetailRecord();
  const {goTab} = useDetailFrame();
  const menu = menuItems(record).slice(0, 4);
  return (
    <VStack>
      <BookingPreview />
      <InfoLines />
      {menu.length > 0 ? (
        <VStack>
          <MenuSection title="메뉴" items={menu} photoSize={88} hasCount={false} />
          <HStack hAlign="center" paddingBlockEnd={5}>
            <MoreButton label="메뉴 더보기" onClick={() => goTab('menu')} />
          </HStack>
        </VStack>
      ) : (
        <PlaceSection title="메뉴">
          <EmptyNote>메뉴 정보를 준비하고 있어요</EmptyNote>
        </PlaceSection>
      )}
      <ReviewPreview />
      <PlaceMapSection record={record} />
    </VStack>
  );
}
