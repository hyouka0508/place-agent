/**
 * 공통 상세 화면의 메뉴 탭입니다. 대표 메뉴를 앞에 두고 모든 메뉴를 보여 줍니다.
 * 메뉴판 사진(photos의 menuBoard)이 있으면 '메뉴판 이미지로 보기' 줄을 위에 둡니다.
 */
import {VStack} from '@astryxdesign/core/Stack';
import {useDetailRecord} from '../detailContext';
import {PlaceSection} from '../parts';
import {MenuBoardSection, MenuSection} from '../sections/menu';
import {menuItems, photosOf} from './data';
import {EmptyNote} from './parts';

export default function MenuTab() {
  const record = useDetailRecord();
  const boards = photosOf(record, ['menuBoard']);
  const items = menuItems(record);
  return (
    <VStack paddingBlockEnd={4}>
      {boards.length > 0 && <MenuBoardSection count={boards.length} photos={boards} size={140} />}
      {items.length > 0 ? (
        <MenuSection title="메뉴" items={items} photoSize={88} hasBand={boards.length > 0} updatedAt={record.menuUpdatedAt} />
      ) : (
        <PlaceSection title="메뉴" hasBand={false}>
          <EmptyNote>메뉴 정보를 준비하고 있어요</EmptyNote>
        </PlaceSection>
      )}
    </VStack>
  );
}
