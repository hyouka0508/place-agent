/**
 * 음식점 상세 화면입니다(F01-2 후보 상세, 738:1655). 네이버 플레이스 모양입니다.
 * 2026-12-07에 팀 요청으로 캡처 그림 대신 컴포넌트로 다시 만들었습니다. 사진만 캡처에서 잘라 씁니다.
 * 탭별 내용은 placeDetail/<가게>/<탭>Tab.tsx에 있고, 함께 쓰는 부품은 placeDetail/parts.tsx에 있습니다.
 *
 * - 맨 위 줄: ‹(뒤로), ☆, ✕(닫기). 홈이 아닌 탭에서는 가운데에 가게 이름을 씁니다. ‹와 ✕를 누르면 대화로 돌아갑니다.
 * - 홈 탭에서는 가게 머리 부분(이름, 별점, 버튼, 사진)이 탭 줄 위에 있습니다.
 * - 탭 줄은 화면을 넘겨도 맨 위에 붙어 있습니다. 모양은 팀 테마의 tab-list, tab, tab-indicator에서 정합니다.
 * - 시계와 배터리 줄, 광고는 그리지 않습니다.
 */
import {useState, type CSSProperties} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Icon} from '@astryxdesign/core/Icon';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Tab, TabList} from '@astryxdesign/core/TabList';
import {Text} from '@astryxdesign/core/Text';
import {ChevronLeft, Star, X} from 'lucide-react';
import {placeDetails, type PlaceDetailKey} from './placeDetail';
import {PlaceFooter} from './placeDetail/parts';

const SCROLL: CSSProperties = {flex: '1 1 0', minHeight: 0, overflowY: 'auto', backgroundColor: 'var(--color-background-surface)'};
const TOP_BAR: CSSProperties = {height: 'var(--pa-header-height)', flexShrink: 0, backgroundColor: 'var(--color-background-surface)'};
const TAB_BAR: CSSProperties = {
  position: 'sticky',
  insetBlockStart: 0,
  zIndex: 1,
  backgroundColor: 'var(--color-background-surface)',
  borderBlockEnd: '1px solid var(--pa-color-place-tab-divider)',
};
const TITLE: CSSProperties = {flex: '1 1 0', minWidth: 0, color: 'var(--pa-place-text)'};

export default function PlaceDetailScreen({place, onClose}: {place: PlaceDetailKey; onClose: () => void}) {
  const detail = placeDetails[place];
  const [tabKey, setTabKey] = useState(detail.tabs[0].key);
  const tab = detail.tabs.find((item) => item.key === tabKey) ?? detail.tabs[0];
  const isHome = tab.key === 'home';
  const {Header, tabs} = detail;
  const Content = tab.Content;

  return (
    <VStack height="100%">
      <HStack vAlign="center" gap={1} paddingInline={1} style={TOP_BAR}>
        <Button variant="ghost" isIconOnly label="뒤로 가기" icon={<Icon icon={ChevronLeft} />} onClick={onClose} />
        <Text size="lg" weight="bold" style={TITLE}>
          {isHome ? '' : detail.name}
        </Text>
        <Button variant="ghost" isIconOnly label="저장" icon={<Icon icon={Star} />} />
        <Button variant="ghost" isIconOnly label="닫기" icon={<Icon icon={X} />} onClick={onClose} />
      </HStack>
      <VStack key={tab.key} style={SCROLL}>
        {isHome && <Header />}
        <VStack style={TAB_BAR}>
          <TabList value={tab.key} onChange={setTabKey} size="sm" overflow="scroll">
            {tabs.map((item) => (
              <Tab key={item.key} value={item.key} label={item.label} />
            ))}
          </TabList>
        </VStack>
        <Content />
        <PlaceFooter />
      </VStack>
    </VStack>
  );
}
