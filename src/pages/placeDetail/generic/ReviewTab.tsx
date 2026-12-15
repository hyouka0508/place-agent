/**
 * 공통 상세 화면의 리뷰 탭입니다. 방문자 리뷰·블로그 리뷰 전환, '이런 점이 좋았어요' 키워드 막대, 방문자 리뷰 목록입니다.
 * R1 리뷰에는 작성자가 없고, 작성자 이름과 프로필 사진은 쓰지 않습니다. 블로그 리뷰는 수만 있어 안내 글을 둡니다.
 */
import {VStack} from '@astryxdesign/core/Stack';
import {useDetailRecord} from '../detailContext';
import {GapBand, PlaceSection} from '../parts';
import {KeywordSummary, ReviewKindToggle} from '../sections/review';
import {formatCount, keywordEmoji, photoOf} from './data';
import {EmptyNote, ReviewItem} from './parts';

function BlogNote() {
  const record = useDetailRecord();
  const count = formatCount(record.blogReviewCount);
  return <EmptyNote>{count ? `블로그 리뷰 ${count}개는 네이버 플레이스에서 볼 수 있어요` : '블로그 리뷰가 아직 없어요'}</EmptyNote>;
}

export default function ReviewTab() {
  const record = useDetailRecord();
  const total = record.keywords.reduce((sum, keyword) => sum + (keyword.count ?? 0), 0);
  const gallery = record.reviews.flatMap((review) => {
    const photo = photoOf(record, review.photo, `${record.name} 방문자 사진`);
    return photo ? [photo] : [];
  });
  return (
    <VStack paddingBlockEnd={4}>
      <ReviewKindToggle blog={<BlogNote />}>
        {record.keywords.length > 0 && (
          <KeywordSummary
            total={total}
            totalLabel={total > 0 ? `${total.toLocaleString('ko-KR')}회` : ''}
            people={record.visitorReviewCount ? `방문자 리뷰 ${record.visitorReviewCount.toLocaleString('ko-KR')}개` : ''}
            items={record.keywords.map((keyword) => ({emoji: keywordEmoji(keyword.label), label: keyword.label, count: keyword.count}))}
            rating={record.rating ? {score: record.rating.toFixed(2).replace(/0$/, ''), detail: '방문자 별점'} : undefined}
          />
        )}
        {record.keywords.length > 0 && <GapBand />}
        <PlaceSection title="방문자 리뷰" count={formatCount(record.visitorReviewCount)} hasBand={false}>
          {record.reviews.length === 0 ? (
            <EmptyNote>리뷰를 준비하고 있어요</EmptyNote>
          ) : (
            <VStack gap={4}>
              {record.reviews.map((review, index) => (
                <ReviewItem key={`${review.text}-${index}`} record={record} review={review} index={index} gallery={gallery} />
              ))}
            </VStack>
          )}
        </PlaceSection>
      </ReviewKindToggle>
    </VStack>
  );
}
