/**
 * 상세 화면 틀(PlaceDetailScreen)이 탭 내용에 건네는 값입니다.
 * 탭 내용은 props 없이 그려지므로, 공통 상세 화면(generic)은 여기서 가게 데이터를 읽고
 * 다른 탭으로 넘어가거나(예: 머리 부분 '예약' → 예약 탭) 상세 화면을 닫을 때 씁니다.
 * 손작업 세 곳의 탭은 이 값을 쓰지 않습니다.
 */
import {createContext, useContext} from 'react';
import type {PlaceRecord} from '../../shared/v2/placeSchema';

export type DetailFrame = {
  /** 가게 id입니다(`<hub>-<slug>`). */
  placeId: string;
  record?: PlaceRecord;
  /** 탭을 바꿉니다. 없는 탭 이름이면 아무 일도 하지 않습니다. */
  goTab: (key: string) => void;
  /** 상세 화면을 닫고 대화로 돌아갑니다. */
  close: () => void;
};

export const DetailFrameContext = createContext<DetailFrame | null>(null);

export function useDetailFrame(): DetailFrame {
  const frame = useContext(DetailFrameContext);
  if (!frame) throw new Error('상세 화면 틀(PlaceDetailScreen) 안에서만 씁니다.');
  return frame;
}

/** 공통 상세 화면의 탭에서 가게 데이터를 읽습니다. */
export function useDetailRecord(): PlaceRecord {
  const {record} = useDetailFrame();
  if (!record) throw new Error('가게 데이터가 없습니다.');
  return record;
}
