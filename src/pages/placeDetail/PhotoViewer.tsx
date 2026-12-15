/**
 * 사진 크게 보기입니다(2026-12-07 인터랙션). 사진을 누르면 화면 전체에 크게 보여 주고,
 * 같은 줄의 사진이 여러 장이면 옆으로 넘겨 볼 수 있습니다. Astryx Lightbox를 씁니다.
 * 닫기는 닫기 버튼, Esc, 사진 옆 누르기, 휴대폰에서는 사진을 아래로 끌기입니다.
 */
import {useCallback, useState, type ReactNode} from 'react';
import {Lightbox} from '@astryxdesign/core/Lightbox';
import type {PlacePhotoData} from './parts';
import {PhotoViewerContext} from './photoViewerContext';
import {useBackClose} from '../../components/useBackClose';

export function PhotoViewer({children}: {children: ReactNode}) {
  const [photos, setPhotos] = useState<PlacePhotoData[]>([]);
  const [index, setIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const open = useCallback((next: PlacePhotoData[], at: number) => {
    setPhotos(next);
    setIndex(at);
    setIsOpen(true);
  }, []);
  useBackClose(isOpen, () => setIsOpen(false));

  return (
    <PhotoViewerContext.Provider value={open}>
      {children}
      {photos.length > 0 && (
        <Lightbox
          isOpen={isOpen}
          onOpenChange={setIsOpen}
          media={photos.length === 1 ? photos[0] : photos}
          index={index}
          onIndexChange={setIndex}
          hasZoom
        />
      )}
    </PhotoViewerContext.Provider>
  );
}
