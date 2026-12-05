/**
 * 음식점 상세 화면입니다(F01-2 후보 상세, 738:1655). 네이버 플레이스 모양의 캡처 조각을 위에서부터 이어 붙입니다.
 * 캡처 위쪽에 이미 상태 표시줄과 헤더(‹, ☆, ✕)가 그려져 있습니다. 캡처의 ‹와 ✕ 자리에 보이지 않는 버튼을 겹쳐 놓아서,
 * 누르면 대화로 돌아갑니다. 이 버튼은 첫 조각에 붙어 있어서 화면을 넘기면 함께 올라갑니다.
 *
 * 탭 이름(홈, 쿠폰, 소식…)은 캡처 그림 안에 있어서 그대로는 누를 수 없습니다. 그래서 캡처 속 탭 줄 자리에
 * 같은 모양의 진짜 탭 줄(TabList)을 겹쳐 놓았습니다(2026-12-05 팀 요청). 옆으로 밀면 주변, 정보 탭도 고를 수 있습니다.
 * 탭 줄의 위치는 캡처마다 재어서 TAB_BAND에 적었습니다. 모양은 팀 테마의 tab-list, tab, tab-indicator에서 정합니다.
 *
 * 넘기기와 겹쳐 놓기는 인라인 스타일로 넣었습니다. Astryx Stack에는 넘기기와 위치를 정하는 속성이 없습니다.
 */
import {useState, type CSSProperties} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Icon} from '@astryxdesign/core/Icon';
import {VStack} from '@astryxdesign/core/Stack';
import {Tab, TabList} from '@astryxdesign/core/TabList';
import {ChevronLeft, X} from 'lucide-react';
import {placeDetails} from '../assets';

type PlaceKey = 'gugudang' | 'jamaesusan';

/**
 * 첫 조각에서 캡처 속 탭 줄이 있는 자리입니다(402px 화면 기준, 위에서부터 px).
 * 홈 탭은 사진 아래에, 다른 탭은 헤더 바로 아래에 탭 줄이 있습니다. bottom은 탭 줄 아래 회색 선까지입니다.
 */
const TAB_BAND: Record<PlaceKey, {home: [number, number]; other: [number, number]}> = {
  jamaesusan: {home: [484.5, 528.5], other: [100, 144]},
  gugudang: {home: [483.5, 527.5], other: [112, 156]},
};

const SCROLL: CSSProperties = {flex: '1 1 0', minHeight: 0, overflowY: 'auto'};
const FIRST_SLICE: CSSProperties = {position: 'relative'};
// 캡처 속 ‹(왼쪽 위)와 ✕(오른쪽 위) 자리입니다. 402px 화면 기준 위에서 56px, 높이 44px입니다.
const HOTSPOT: CSSProperties = {position: 'absolute', insetBlockStart: '56px', width: '44px', height: '44px', opacity: 0};
const HOTSPOT_BACK: CSSProperties = {...HOTSPOT, insetInlineStart: '4px'};
const HOTSPOT_CLOSE: CSSProperties = {...HOTSPOT, insetInlineEnd: '4px'};
const SLICE: CSSProperties = {display: 'block', width: '100%', height: 'auto'};

/** 탭 줄을 캡처 속 자리에 겹칩니다. 화면 너비가 402가 아니어도 캡처와 같은 비율로 맞도록 높이에 대한 비율로 놓습니다. */
function bandStyle([top, bottom]: [number, number], sliceHeight: number): CSSProperties {
  return {
    position: 'absolute',
    insetInline: 0,
    insetBlockStart: `${(top / sliceHeight) * 100}%`,
    height: `${((bottom - top) / sliceHeight) * 100}%`,
    justifyContent: 'flex-end',
    backgroundColor: 'var(--color-background-surface)',
    borderBlockEnd: '1px solid var(--pa-color-place-tab-divider)',
  };
}

export default function PlaceDetailScreen({place, onClose}: {place: PlaceKey; onClose: () => void}) {
  const tabs = placeDetails[place];
  const [tabKey, setTabKey] = useState(tabs[0].key);
  const tab = tabs.find((item) => item.key === tabKey) ?? tabs[0];
  const band = TAB_BAND[place][tab.key === 'home' ? 'home' : 'other'];

  return (
    <VStack height="100%">
      <VStack key={tab.key} style={SCROLL}>
        {tab.slices.map((slice, index) =>
          index === 0 ? (
            <VStack key={slice.src} style={FIRST_SLICE}>
              <img src={slice.src} alt={`${tab.label} 화면`} width={slice.width} height={slice.height} style={SLICE} />
              <Button variant="ghost" isIconOnly label="뒤로 가기" icon={<Icon icon={ChevronLeft} />} onClick={onClose} style={HOTSPOT_BACK} />
              <Button variant="ghost" isIconOnly label="닫기" icon={<Icon icon={X} />} onClick={onClose} style={HOTSPOT_CLOSE} />
              <VStack style={bandStyle(band, slice.height)}>
                <TabList value={tab.key} onChange={setTabKey} size="sm" overflow="scroll">
                  {tabs.map((item) => (
                    <Tab key={item.key} value={item.key} label={item.label} />
                  ))}
                </TabList>
              </VStack>
            </VStack>
          ) : (
            <img key={slice.src} src={slice.src} alt="" width={slice.width} height={slice.height} style={SLICE} />
          ),
        )}
      </VStack>
    </VStack>
  );
}
