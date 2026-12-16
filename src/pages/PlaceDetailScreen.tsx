/**
 * 음식점 상세 화면입니다(F01-2 후보 상세, 738:1655). 네이버 플레이스 모양입니다.
 * 2026-12-07에 팀 요청으로 캡처 그림 대신 컴포넌트로 다시 만들었습니다. 사진만 캡처에서 잘라 씁니다.
 * 탭별 내용은 placeDetail/<가게>/<탭>Tab.tsx에 있고, 함께 쓰는 부품은 placeDetail/parts.tsx에 있습니다.
 *
 * - 맨 위 줄: 뒤로 가기를 누르면 대화로 돌아갑니다. 홈이 아닌 탭에서는 가운데에 가게 이름을 씁니다.
 * - 홈 탭에서는 가게 머리 부분(이름, 별점, 버튼, 사진)이 탭 줄 위에 있습니다.
 * - 탭 줄은 화면을 넘겨도 맨 위에 붙어 있습니다. 모양은 팀 테마의 tab-list, tab, tab-indicator에서 정합니다.
 * - 시계와 배터리 줄, 광고는 그리지 않습니다.
 * - 인터랙션(2026-12-07): 탭을 바꾸면 밑줄이 새 탭으로 미끄러지고,
 *   내용이 서서히 나타나며 화면 맨 위로 돌아갑니다. 사진을 누르면 크게 봅니다(placeDetail/PhotoViewer).
 * - 2026-12-15(C5): 모든 가게가 상세를 엽니다. 손작업 세 곳은 예전 화면, 나머지는 데이터로 그리는 공통 화면입니다
 *   (placeDetail/index.ts의 getPlaceDetail). 탭 내용은 DetailFrameContext로 가게 데이터, 탭 바꾸기, 닫기를 받습니다.
 *   다른 가게로 넘어가면(주변 탭) 첫 탭부터 새로 엽니다.
 */
import {useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {useEntryAnimation} from '@astryxdesign/core/hooks';
import {Icon} from '@astryxdesign/core/Icon';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Tab, TabList} from '@astryxdesign/core/TabList';
import {Text} from '@astryxdesign/core/Text';
import {ChevronLeft, Share} from 'lucide-react';
import {glassSurfaceStyle} from '../design/glassStyle';
import {useReducedTransparency} from '../design/useReducedTransparency';
import {getPlaceDetail, type PlaceDetail, type PlaceDetailKey} from './placeDetail';
import {DetailCta} from './placeDetail/DetailCta';
import {DetailFrameContext, type DetailFrame} from './placeDetail/detailContext';
import {PlaceFooter} from './placeDetail/parts';
import {PhotoViewer} from './placeDetail/PhotoViewer';

const SCROLL: CSSProperties = {flex: '1 1 0', minHeight: 0, overflowY: 'auto', backgroundColor: 'var(--color-background-surface)'};
// 홈 화면에 추가해 열거나 상단이 가려지는 기기에서도 뒤로 가기 버튼이 상태 표시줄 아래에 오게 안전 영역만큼 띄웁니다(2026-12-16 검수).
const TOP_BAR: CSSProperties = {height: 'var(--pa-header-height)', flexShrink: 0, paddingBlockStart: 'env(safe-area-inset-top, 0px)', boxSizing: 'content-box', backgroundColor: 'var(--color-background-surface)'};
const TAB_BAR: CSSProperties = {
  position: 'sticky',
  insetBlockStart: 0,
  zIndex: 1,
  backgroundColor: 'var(--color-background-surface)',
  borderBlockEnd: '1px solid var(--pa-color-place-tab-divider)',
};
const TITLE: CSSProperties = {flex: '1 1 0', minWidth: 0, color: 'var(--pa-place-text)'};

/** 탭 줄이 위아래로 옮겨 가는 시간과 움직임입니다. */
const BAR_MOVE: KeyframeAnimationOptions = {duration: 340, easing: 'cubic-bezier(0.4, 0, 0.1, 1)'};
/** 밑줄이 옆 탭으로 미끄러지는 시간과 움직임입니다. */
const SLIDE: KeyframeAnimationOptions = {duration: 250, easing: 'cubic-bezier(0.2, 0, 0, 1)'};

/**
 * Astryx TabList는 탭마다 밑줄을 따로 두고 고른 탭의 밑줄만 보입니다.
 * 탭을 바꾸면 새 밑줄을 예전 밑줄 자리에서 출발시켜 제자리로 옮깁니다(FLIP).
 */
function indicatorOf(root: HTMLElement | null, key: string) {
  return root?.querySelector<HTMLElement>(`[data-tab-value="${key}"] .astryx-tab-indicator`) ?? null;
}

/** 탭 내용입니다. 탭이 바뀔 때마다 새로 그려지면서 서서히 나타납니다. */
function TabContent({children}: {children: ReactNode}) {
  const entryStyle = useEntryAnimation('fadeIn');
  return <VStack xstyle={entryStyle ?? undefined}>{children}</VStack>;
}

export default function PlaceDetailScreen({place, onClose}: {place: PlaceDetailKey; onClose: () => void}) {
  const detail = getPlaceDetail(place);
  if (!detail) return <MissingPlace onClose={onClose} />;
  return <DetailBody key={place} place={place} detail={detail} onClose={onClose} />;
}

/** 장소 데이터에 없는 가게 id가 들어왔을 때입니다(데이터를 바꾼 직후 예전 대화의 버튼 등). */
function MissingPlace({onClose}: {onClose: () => void}) {
  return (
    <VStack height="100%">
      <HStack vAlign="center" gap={1} paddingInline={1} style={TOP_BAR}>
        <Button variant="ghost" isIconOnly label="뒤로 가기" icon={<Icon icon={ChevronLeft} />} onClick={onClose} />
      </HStack>
      <VStack hAlign="center" vAlign="center" gap={2} style={SCROLL}>
        <Text weight="bold">가게 정보를 찾지 못했어요</Text>
        <Text color="secondary">대화로 돌아가 다른 가게를 골라 주세요.</Text>
      </VStack>
    </VStack>
  );
}

function DetailBody({place, detail, onClose}: {place: PlaceDetailKey; detail: PlaceDetail; onClose: () => void}) {
  const opaque = useReducedTransparency();
  const [isPastPhoto, setPastPhoto] = useState(false);
  const [tabKey, setTabKey] = useState(detail.tabs[0].key);
  const tab = detail.tabs.find((item) => item.key === tabKey) ?? detail.tabs[0];
  const isHome = tab.key === 'home';
  const {Header, tabs} = detail;
  const Content = tab.Content;
  const scrollRef = useRef<HTMLElement>(null);
  const tabBarRef = useRef<HTMLElement>(null);
  const lastIndicator = useRef<DOMRect | null>(null);
  const lastBarTop = useRef<number | null>(null);

  const changeTab = (key: string) => {
    lastIndicator.current = indicatorOf(tabBarRef.current, tab.key)?.getBoundingClientRect() ?? null;
    lastBarTop.current = tabBarRef.current?.getBoundingClientRect().top ?? null;
    setPastPhoto(false);
    setTabKey(key);
    scrollRef.current?.scrollTo({top: 0});
  };

  useLayoutEffect(() => {
    const from = lastIndicator.current;
    const fromTop = lastBarTop.current;
    lastIndicator.current = null;
    lastBarTop.current = null;
    const bar = tabBarRef.current;
    const indicator = indicatorOf(bar, tab.key);
    if (!from || !indicator || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // 가게 사진은 홈 탭에만 있어서, 탭을 바꾸면 탭 줄이 한 번에 뛰었습니다. 예전 자리에서 새 자리로 이어서 옮깁니다.
    const moved = bar && fromTop !== null ? fromTop - bar.getBoundingClientRect().top : 0;
    if (bar && Math.abs(moved) > 1) {
      for (const part of [bar, bar.nextElementSibling]) part?.animate([{transform: `translateY(${moved}px)`}, {transform: 'none'}], BAR_MOVE);
    }
    const to = indicator.getBoundingClientRect();
    if (!to.width) return;
    indicator.animate(
      [
        {transformOrigin: 'left center', transform: `translateX(${from.left - to.left}px) scaleX(${from.width / to.width})`},
        {transformOrigin: 'left center', transform: 'none'},
      ],
      SLIDE,
    );
  }, [tab.key]);

  const frame: DetailFrame = {
    placeId: place,
    record: detail.record,
    goTab: (key) => {
      if (tabs.some((item) => item.key === key) && key !== tab.key) changeTab(key);
    },
    close: onClose,
  };

  return (
    <DetailFrameContext value={frame}>
      <PhotoViewer>
        <VStack height="100%" style={{position: 'relative'}}>
          <HStack vAlign="center" gap={3} style={{
            ...TOP_BAR, height: 'var(--pa-detail-top)', boxSizing: 'border-box',
            paddingInline: 'var(--pa-page-inset)', pointerEvents: 'none',
            ...(isHome ? {position: 'absolute', insetInline: 0, top: 0, zIndex: 3} : {}),
            backgroundColor: !isHome || isPastPhoto ? 'var(--color-background-surface)' : 'transparent',
          }}>
            <Button variant="ghost" isIconOnly label="뒤로 가기" icon={<Icon icon={ChevronLeft} size="lg" />} onClick={onClose}
              style={{...glassSurfaceStyle({shape: 'circle', tone: 'strong'}, opaque), width: 44, height: 44, pointerEvents: 'auto', flexShrink: 0}} />
            <Text size="lg" weight="bold" style={TITLE} maxLines={1}>
              {isHome && !isPastPhoto ? '' : detail.name}
            </Text>
            {isHome && (
              <Button variant="ghost" isIconOnly label="공유하기" icon={<Icon icon={Share} size="md" />}
                onClick={() => navigator.clipboard?.writeText(detail.name).catch(() => undefined)}
                style={{...glassSurfaceStyle({shape: 'circle', tone: 'strong'}, opaque), width: 44, height: 44, pointerEvents: 'auto', flexShrink: 0}} />
            )}
          </HStack>
          <VStack ref={scrollRef} style={SCROLL} onScroll={event => {
            if (!isHome) return;
            const node = event.currentTarget;
            const height = node.querySelector<HTMLElement>('[data-place-photos]')?.offsetHeight ?? 0;
            const past = node.scrollTop > height - 52;
            if (past !== isPastPhoto) setPastPhoto(past);
          }}>
            {isHome && <Header />}
            <VStack ref={tabBarRef} style={isHome ? {...TAB_BAR, insetBlockStart: 'var(--pa-detail-top)'} : TAB_BAR} data-place-tabbar="">
              <TabList value={tab.key} onChange={changeTab} size="sm" layout="fill" overflow="scroll">
                {tabs.map((item) => (
                  <Tab key={item.key} value={item.key} label={item.label} />
                ))}
              </TabList>
            </VStack>
            <TabContent key={tab.key}>
              <Content />
            </TabContent>
            <PlaceFooter />
          </VStack>
          <DetailCta tab={tab.key} />
        </VStack>
      </PhotoViewer>
    </DetailFrameContext>
  );
}
