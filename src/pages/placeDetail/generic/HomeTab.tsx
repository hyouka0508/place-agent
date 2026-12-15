/**
 * 공통 상세 화면의 홈 탭과 머리 부분입니다. 장소 데이터(R1 스키마)로 그립니다.
 * 순서는 네이버 플레이스 홈 탭과 같습니다: 예약 → 정보 줄 → 메뉴 → 리뷰 → 지도.
 * 데이터에 없는 구역은 그리지 않습니다.
 */
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {Clock, Phone, Store, TrainFront, Wallet} from 'lucide-react';
import {useDetailFrame, useDetailRecord} from '../detailContext';
import {GapBand, Line, MoreButton, PlaceSection} from '../parts';
import {MenuSection} from '../sections/menu';
import {BookingProduct} from '../sections/news';
import {CopyLink, Dot, HomeHeaderView, InfoRow} from '../sections/home';
import {tone} from '../tone';
import {
  bookingDates,
  capacityOf,
  confirmLabel,
  hoursStatus,
  isReservable,
  keywordEmoji,
  menuItems,
  photosOf,
  reviewLine,
  stationLine,
} from './data';
import {EmptyNote, PhotoPlaceholder, PlaceMapSection, ReviewItem} from './parts';

/** 머리 사진 줄에 넣는 사진 수입니다. */
const HEADER_PHOTOS = 5;

/** 탭 줄 위의 머리 부분입니다(이름, 분류·별점·리뷰, 영업 상태, 버튼 줄, 사진 줄). */
export function HomeHeader() {
  const record = useDetailRecord();
  const {goTab} = useDetailFrame();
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
      />
      {photos.length === 0 && (
        <VStack paddingBlockEnd={4}>
          <PhotoPlaceholder />
        </VStack>
      )}
    </VStack>
  );
}

function InfoLines() {
  const record = useDetailRecord();
  const hours = hoursStatus(record);
  const amenities = record.amenities.raw?.join(', ');
  return (
    <VStack gap={3} paddingInline={4} paddingBlockStart={4} paddingBlockEnd={5}>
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
      <InfoRow icon={Wallet}>
        <Text size="base" style={tone.text}>
          1인 {record.budget.label}
        </Text>
      </InfoRow>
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

function BookingPreview() {
  const record = useDetailRecord();
  const {goTab} = useDetailFrame();
  const product = record.booking?.products[0];
  if (!product || !isReservable(record)) return null;
  const dates = bookingDates(2, 2);
  return (
    <PlaceSection title="네이버 예약" count={record.booking?.products.length} isFlush>
      <VStack gap={3}>
        <BookingProduct
          product={{
            badge: confirmLabel(record),
            title: product.title,
            capacity: capacityOf(product),
            description: product.description ?? '',
            dates: dates.map((date) => `${date.month}. ${date.day}. (${date.weekday})`),
            selectedDate: dates.findIndex((date) => date.isMeeting),
          }}
        />
        <HStack hAlign="center">
          <MoreButton label="예약 더보기" onClick={() => goTab('booking')} />
        </HStack>
      </VStack>
    </PlaceSection>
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
                <Text size="sm" style={tone.sub}>
                  {keyword.count.toLocaleString('ko-KR')}
                </Text>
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
      {isReservable(record) && <GapBand />}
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
