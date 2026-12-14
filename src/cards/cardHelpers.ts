import {placePhotos} from '../assets';
import type {PlaceId} from '../shared/places';
import {isLatestCard, type Card as FeedCard} from '../shared/room';
import {useChat} from '../state/room';

export function useIsLatest(entryId: number, kind: FeedCard['kind']): boolean {
  const {room, me} = useChat();
  return isLatestCard(room.people[me], entryId, kind);
}

export function placePhoto(id: PlaceId): string | undefined {
  return id in placePhotos ? placePhotos[id as keyof typeof placePhotos] : undefined;
}
