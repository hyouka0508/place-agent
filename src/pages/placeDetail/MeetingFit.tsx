/**
 * 상세 화면 머리의 우리 모임 조건 줄입니다(G11 A, 2026-12-16). 누르면 후보 카드와 같은 조건 비교 시트가 열립니다.
 * 추천받은 가게일 때만 보입니다. 대화 밖(미리보기)에서는 그리지 않습니다.
 */
import {use} from 'react';
import {VStack} from '@astryxdesign/core/Stack';
import {FitStrip} from '../../cards/CandidateList';
import {findRanked} from '../../cards/v2helpers';
import type {PlaceId} from '../../shared/places';
import {ChatContext} from '../../state/room';
import {useDetailFrame} from './detailContext';

export function MeetingFit() {
  const chat = use(ChatContext);
  const {placeId} = useDetailFrame();
  const item = chat ? findRanked(chat.room, chat.me, placeId as PlaceId)?.item : undefined;
  if (!item?.evidence?.length) return null;
  return (
    <VStack style={{paddingInline: 'var(--pa-page-inset)'}}>
      <FitStrip place={item.place} evidence={item.evidence} from="place_detail" />
    </VStack>
  );
}
