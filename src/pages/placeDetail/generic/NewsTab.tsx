/**
 * 공통 상세 화면의 소식 탭입니다. 데이터의 news(제목, 글, 날짜, 사진)를 최신순 그대로 보여 줍니다.
 * 소식이 없으면 안내 글을 둡니다.
 */
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {useDetailRecord} from '../detailContext';
import {Line, PlacePhoto, PlaceSection} from '../parts';
import {tone} from '../tone';
import {photoOf} from './data';
import {EmptyNote} from './parts';

export default function NewsTab() {
  const record = useDetailRecord();
  const news = record.news ?? [];
  const photos = news.flatMap((item) => {
    const photo = photoOf(record, item.photo, item.title);
    return photo ? [photo] : [];
  });
  return (
    <PlaceSection title="소식" count={news.length || undefined} hasBand={false}>
      {news.length === 0 ? (
        <EmptyNote>아직 올라온 소식이 없어요</EmptyNote>
      ) : (
        <VStack gap={4}>
          {news.map((item, index) => {
            const photo = photoOf(record, item.photo, item.title);
            return (
              <VStack key={`${item.title}-${index}`} gap={3}>
                {index > 0 && <Line />}
                {photo && <PlacePhoto photo={photo} width="100%" height={220} gallery={photos} galleryIndex={photos.findIndex((p) => p.src === photo.src)} />}
                <VStack gap={1.5}>
                  <Text size="lg" weight="bold" style={tone.text}>
                    {item.title}
                  </Text>
                  <Text size="base" style={{...tone.text, lineHeight: '22px', whiteSpace: 'pre-line'}}>
                    {item.body}
                  </Text>
                  {item.date && (
                    <Text size="sm" style={tone.weak}>
                      {item.date}
                    </Text>
                  )}
                </VStack>
              </VStack>
            );
          })}
        </VStack>
      )}
    </PlaceSection>
  );
}
