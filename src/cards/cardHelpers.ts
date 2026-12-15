import {placePhotos} from '../assets';
import {photosOf} from '../pages/placeDetail/generic/data';
import {PLACES, type PlaceId} from '../shared/places';
import {isLatestCard, type Card as FeedCard} from '../shared/room';
import {useChat} from '../state/room';

export function useIsLatest(entryId: number, kind: FeedCard['kind']): boolean {
  const {room, me} = useChat();
  return isLatestCard(room.people[me], entryId, kind);
}

/** 카드에 쓰는 대표 사진 한 장입니다. 1판 그림이 없으면 장소 자료(R1)의 음식 사진, 없으면 내부·외부 사진을 씁니다. */
export function placePhoto(id: PlaceId): string | undefined {
  if (id in placePhotos) return placePhotos[id as keyof typeof placePhotos];
  const record = PLACES[id]?.record;
  return record ? photosOf(record, ['food', 'interior', 'exterior'])[0]?.src : undefined;
}
