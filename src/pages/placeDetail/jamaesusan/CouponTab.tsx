/**
 * 자매수산 쿠폰 탭입니다. 네이버 플레이스 쿠폰 탭 캡처를 옮겼습니다.
 * 맨 위 '예약 2' 칩과 쿠폰 카드 두 장이 있습니다.
 */
import {VStack} from '@astryxdesign/core/Stack';
import {couponPhotos} from '../../../assets/places/jamaesusan/photos/coupon';
import {CouponCard, CouponFilter} from '../sections/news';
import type {CouponData} from '../sections/news';

const coupons: CouponData[] = [
  {photo: couponPhotos.wedding, title: '[청첩장모임] 대박 서비스 쿠폰'},
  {photo: couponPhotos.corkage, title: '콜키지프리 와인/위스키/사케 쿠폰', note: '알림받기한 고객님들께 드려요'},
];

export default function CouponTab() {
  return (
    <VStack paddingBlockEnd={10}>
      <CouponFilter label="예약" count={2} />
      <VStack gap={3} paddingInline={4} paddingBlockStart={4}>
        {coupons.map((coupon) => (
          <CouponCard key={coupon.title} coupon={coupon} />
        ))}
      </VStack>
    </VStack>
  );
}
