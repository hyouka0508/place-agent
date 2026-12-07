/**
 * 음식점 상세 화면의 '사진 크게 보기'를 여는 함수를 나눠 주는 Context입니다.
 * 상세 화면 틀(PlaceDetailScreen)이 PhotoViewer로 감싸고, 사진(PlacePhoto)이 이 함수를 불러 엽니다.
 */
import {createContext, useContext} from 'react';
import type {PlacePhotoData} from './parts';

export type OpenPhotos = (photos: PlacePhotoData[], index: number) => void;

export const PhotoViewerContext = createContext<OpenPhotos | null>(null);

/** 사진 크게 보기를 여는 함수입니다. PhotoViewer 밖에서는 null입니다. */
export function usePhotoViewer(): OpenPhotos | null {
  return useContext(PhotoViewerContext);
}
