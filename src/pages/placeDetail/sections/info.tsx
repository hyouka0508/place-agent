/**
 * 음식점 상세 화면의 정보 탭 부품입니다. 자매수산, 구구당 강남본점, 할머니의 부뚜막 강남역점이 함께 씁니다.
 * 캡처(네이버 플레이스 정보 탭)의 소개 말풍선, 편의시설 아이콘 격자, 주차, 좌석, 결제수단, SNS, 정보 수정 제안 상자를
 * 컴포넌트로 다시 그렸습니다. 글과 사진은 탭 파일에 둡니다.
 * 정보 탭의 구역 사이는 굵은 띠가 아니라 얇은 선입니다(소개 아래만 굵은 띠).
 *
 * 누를 수 있는 것(모두 누를 때 반응만 보이고, 화면은 바뀌지 않습니다):
 * - 소개의 펼치기 화살표: 캡처에서 잘린 곳까지만 글이 있어서 펼칠 내용이 없습니다.
 * - 인근 대체 주차장 상자, SNS 줄, 정보 수정 제안 상자: 실제 앱에서는 지도나 다른 화면이 열리는 곳입니다.
 * 가게 계정 그림은 작은 표시라서 눌러도 크게 보지 않습니다(소식 탭과 같음).
 */
import type {ComponentType, CSSProperties, ReactNode, SVGProps} from 'react';
import {Icon} from '@astryxdesign/core/Icon';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {Pressable} from '../../../components/Pressable';
import {Camera, ChevronDown, ChevronRight, Globe} from 'lucide-react';
import {GapBand, Line, PlacePhoto, PlaceSection, type PlacePhotoData} from '../parts';
import {tone} from '../tone';

type IconType = ComponentType<SVGProps<SVGSVGElement>>;

const SUPPORTING: CSSProperties = {fontSize: 'var(--text-supporting-size)', lineHeight: 'var(--text-supporting-leading, 18px)'};

const AVATAR: CSSProperties = {
  position: 'relative',
  borderRadius: '14px',
  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
};
const BUBBLE: CSSProperties = {
  position: 'relative',
  width: '100%',
  padding: '15px',
  borderRadius: '16px',
  backgroundColor: 'var(--pa-place-warm-white)',
  boxShadow: '0 2px 10px rgba(0, 0, 0, 0.06)',
};
const BUBBLE_TAIL: CSSProperties = {
  position: 'absolute',
  insetBlockStart: '-5px',
  insetInlineStart: 'calc(50% - 6px)',
  width: '12px',
  height: '12px',
  transform: 'rotate(45deg)',
  borderRadius: '2px',
  backgroundColor: 'var(--pa-place-warm-white)',
};
const INTRO_TEXT: CSSProperties = {...tone.text, lineHeight: 1.6, whiteSpace: 'pre-line'};
const INTRO_FADE: CSSProperties = {
  maskImage: 'linear-gradient(to bottom, #000 calc(100% - 30px), transparent)',
  WebkitMaskImage: 'linear-gradient(to bottom, #000 calc(100% - 30px), transparent)',
};
const INTRO_MORE: CSSProperties = {paddingBlockStart: '8px', paddingBlockEnd: '5px', ...tone.text};

const FACILITY_GRID: CSSProperties = {rowGap: '18px', marginInline: 'calc(var(--spacing-4) * -1)'};
const FACILITY_ITEM: CSSProperties = {width: '25%'};
const FACILITY_ICON: CSSProperties = {width: '22px', height: '22px', strokeWidth: 1.4, ...tone.text};
const FACILITY_LABEL: CSSProperties = {...tone.text, whiteSpace: 'pre-line', textAlign: 'center', lineHeight: '15px'};

const LINE_ICON: CSSProperties = {width: '20px', height: '20px', strokeWidth: 1.4, marginBlockStart: '1px', flexShrink: 0, ...tone.text};
const ICON_LINE: CSSProperties = {gap: '10px'};
const TAG: CSSProperties = {height: '20px', paddingInline: '5px', borderRadius: 'var(--pa-place-radius-sm)', flexShrink: 0};
const TAG_SOFT: CSSProperties = {...TAG, backgroundColor: 'var(--pa-place-box)', ...tone.red};
const TAG_FILLED: CSSProperties = {...TAG, borderRadius: 'var(--radius-full)', paddingInline: '7px', backgroundColor: 'var(--pa-place-red)', color: '#fff'};
const TAG_MUTED: CSSProperties = {...TAG_FILLED, backgroundColor: 'var(--pa-place-tag-gray)'};
const GRAY_CHIP: CSSProperties = {height: '22px', paddingInline: '5px', borderRadius: 'var(--pa-place-radius-sm)', backgroundColor: 'var(--pa-place-box)'};
const CHIP_LIST: CSSProperties = {gap: '3px'};

const PARKING_BOX: CSSProperties = {padding: '14px 15px', borderRadius: '12px', backgroundColor: 'var(--pa-place-box)'};
const NOTE: CSSProperties = {...SUPPORTING, ...tone.sub};

const COLUMN: CSSProperties = {width: '50%'};

const SNS_LIST: CSSProperties = {gap: '15px'};
const SNS_CIRCLE: CSSProperties = {
  width: '32px',
  height: '32px',
  borderRadius: 'var(--radius-full)',
  backgroundColor: 'var(--pa-place-text)',
  color: '#fff',
  flexShrink: 0,
};
const SNS_ICON: CSSProperties = {width: '17px', height: '17px', strokeWidth: 2};
const SNS_BLOG: CSSProperties = {color: '#fff', fontSize: '10px', letterSpacing: '-0.3px'};
const SNS_TEXT: CSSProperties = {flex: 1, minWidth: 0};

const SUGGEST_AREA: CSSProperties = {backgroundColor: 'var(--pa-place-gap)', paddingBlockStart: '16px', paddingBlockEnd: '22px'};
const SUGGEST_BOX: CSSProperties = {
  position: 'relative',
  height: '88px',
  paddingInlineStart: '17px',
  borderRadius: '12px',
  overflow: 'hidden',
  backgroundColor: 'var(--color-background-surface)',
};
const SUGGEST_TEXT: CSSProperties = {...tone.text, lineHeight: '21px', whiteSpace: 'pre-line', position: 'relative'};
const SUGGEST_ART: CSSProperties = {position: 'absolute', insetBlock: 0, insetInlineEnd: 0, width: '132px', height: '88px'};

/**
 * 맨 위 소개 구역입니다. 따뜻한 회색 바탕에 가게 계정 그림과 말풍선 상자가 있습니다.
 * isClipped이면 글 끝을 흐리게 하고 아래에 펼치기 화살표를 둡니다(캡처에서 접혀 있는 상태).
 */
export function InfoIntro({avatar, text, isClipped = false}: {avatar: PlacePhotoData; text: string; isClipped?: boolean}) {
  return (
    <VStack>
      <PlaceSection title="소개" hasBand={false} background="var(--pa-place-warm-bg)">
        <VStack hAlign="center" gap={4}>
          <VStack style={AVATAR}>
            <PlacePhoto photo={avatar} width={46} height={46} radius="14px" isStatic />
          </VStack>
          <VStack style={BUBBLE}>
            <VStack style={BUBBLE_TAIL} aria-hidden />
            <VStack style={isClipped ? INTRO_FADE : undefined}>
              <Text size="base" style={INTRO_TEXT}>
                {text}
              </Text>
            </VStack>
            {isClipped && (
              <Pressable isRow hAlign="center" label="소개 펼치기" style={INTRO_MORE}>
                <Icon icon={ChevronDown} size="sm" />
              </Pressable>
            )}
          </VStack>
        </VStack>
      </PlaceSection>
      <GapBand />
    </VStack>
  );
}

/** 정보 탭의 구역 하나입니다. 위에 얇은 선을 둡니다(hasLine). */
export function InfoSection({title, hasLine = true, children}: {title: ReactNode; hasLine?: boolean; children: ReactNode}) {
  return (
    <VStack>
      {hasLine && <Line />}
      <PlaceSection title={title} hasBand={false}>
        {children}
      </PlaceSection>
    </VStack>
  );
}

export type Facility = {icon: IconType; label: string};

/** 편의시설 및 서비스 아이콘 격자입니다(한 줄에 네 칸). 이름의 줄바꿈(\n)은 캡처와 같게 넣습니다. */
export function FacilityGrid({items}: {items: Facility[]}) {
  return (
    <HStack wrap="wrap" style={FACILITY_GRID}>
      {items.map((item) => (
        <VStack key={item.label} hAlign="center" gap={2} style={FACILITY_ITEM}>
          <Icon icon={item.icon} style={FACILITY_ICON} />
          <Text size="sm" style={FACILITY_LABEL}>
            {item.label}
          </Text>
        </VStack>
      ))}
    </HStack>
  );
}

/**
 * 아이콘이 앞에 붙는 줄입니다(콜키지 가능, 주차가능, 주차 불가). 글 옆에 작은 표시(tag)를 둘 수 있고,
 * children은 글 아래에 같은 들여쓰기로 놓습니다.
 * - tagTone 'soft': 회색 바탕 빨간 글자(매장 판매 주류 제외), 'filled': 빨간 바탕 흰 글자(유료),
 *   'muted': 회색 바탕 흰 글자(할머니의 부뚜막의 '무료')
 */
export function IconLine({
  icon,
  title,
  tag,
  tagTone = 'soft',
  children,
}: {
  icon: IconType;
  title: string;
  tag?: string;
  tagTone?: 'soft' | 'filled' | 'muted';
  children?: ReactNode;
}) {
  return (
    <HStack vAlign="start" style={ICON_LINE}>
      <Icon icon={icon} style={LINE_ICON} />
      <VStack gap={0.5}>
        <HStack gap={1.5} vAlign="center">
          <Text size="base" style={tone.text}>
            {title}
          </Text>
          {tag && (
            <HStack vAlign="center" style={tagTone === 'filled' ? TAG_FILLED : tagTone === 'muted' ? TAG_MUTED : TAG_SOFT}>
              <Text size="sm" weight={tagTone === 'soft' ? 'medium' : 'bold'} style={{color: 'inherit'}}>
                {tag}
              </Text>
            </HStack>
          )}
        </HStack>
        {children}
      </VStack>
    </HStack>
  );
}

/** 콜키지 목록입니다(회색 칩 + 회색 글). */
export function GrayChipList({items}: {items: {label: string; value: string}[]}) {
  return (
    <VStack style={CHIP_LIST}>
      {items.map((item) => (
        <HStack key={item.label} gap={1.5} vAlign="center">
          <HStack vAlign="center" style={GRAY_CHIP}>
            <Text size="base" style={tone.text}>
              {item.label}
            </Text>
          </HStack>
          <Text size="base" style={tone.sub}>
            {item.value}
          </Text>
        </HStack>
      ))}
    </VStack>
  );
}

/** 작은 회색 안내 글입니다(주차 요금, 콜키지 안내, 주차장 가는 길). */
export function InfoNote({children, color = 'sub'}: {children: ReactNode; color?: 'sub' | 'text'}) {
  return <Text style={color === 'text' ? {...SUPPORTING, ...tone.text} : NOTE}>{children}</Text>;
}

/** 인근 대체 주차장 안내 상자입니다. 누를 때 반응만 보입니다. */
export function ParkingBox({name, distance, address}: {name: string; distance: string; address: string}) {
  return (
    <Pressable gap={1} style={PARKING_BOX}>
      <HStack gap={1} vAlign="center">
        <Text size="base" style={tone.text}>
          {name}
        </Text>
        <Text size="sm" style={tone.sub}>
          {distance}
        </Text>
      </HStack>
      <Text size="base" style={tone.text}>
        {address}
      </Text>
    </Pressable>
  );
}

/** 두 칸으로 놓는 목록입니다(좌석·공간, 결제수단). sub는 이름 아래 작은 회색 글입니다. */
export function TwoColumnList({items, rowGap}: {items: {title: string; sub?: string}[]; rowGap: string}) {
  return (
    <HStack wrap="wrap" style={{rowGap}}>
      {items.map((item) => (
        <VStack key={item.title} gap={0.5} style={COLUMN}>
          <Text size="base" style={tone.text}>
            {item.title}
          </Text>
          {item.sub && (
            <Text size="sm" style={tone.sub}>
              {item.sub}
            </Text>
          )}
        </VStack>
      ))}
    </HStack>
  );
}

export type SnsItem = {kind: 'web' | 'blog' | 'instagram'; label: string};

function SnsCircle({kind}: {kind: SnsItem['kind']}) {
  return (
    <HStack hAlign="center" vAlign="center" style={SNS_CIRCLE}>
      {kind === 'blog' ? (
        <Text weight="bold" style={SNS_BLOG}>
          blog
        </Text>
      ) : (
        <Icon icon={kind === 'web' ? Globe : Camera} style={SNS_ICON} />
      )}
    </HStack>
  );
}

/**
 * SNS 줄입니다. 홈페이지 주소는 파란 글자(한 줄, 넘치면 말줄임), 블로그와 인스타그램은 오른쪽에 '>'가 붙습니다.
 * 줄마다 누를 때 반응만 보입니다(바깥 주소를 열지 않습니다).
 */
export function SnsList({items}: {items: SnsItem[]}) {
  return (
    <VStack style={SNS_LIST}>
      {items.map((item) => (
        <Pressable key={item.label} isRow gap={2} vAlign="center">
          <SnsCircle kind={item.kind} />
          <VStack style={SNS_TEXT}>
            <Text size="base" maxLines={1} hasTruncateTooltip={false} style={item.kind === 'web' ? tone.link : tone.text}>
              {item.label}
            </Text>
          </VStack>
          {item.kind !== 'web' && <Icon icon={ChevronRight} size="sm" color="secondary" />}
        </Pressable>
      ))}
    </VStack>
  );
}

/**
 * 맨 아래 회색 바탕의 정보 수정 제안 상자입니다. 오른쪽 가게 그림은 캡처에서 잘라 냈습니다.
 * 상자 전체를 누를 수 있고, 누를 때 반응만 보입니다. 그림은 상자 안에 있어서 따로 누르지 않습니다.
 */
export function InfoSuggestBox({art}: {art: PlacePhotoData}) {
  return (
    <VStack paddingInline={4} style={SUGGEST_AREA}>
      <Pressable isRow vAlign="center" style={SUGGEST_BOX}>
        <PlacePhotoArt art={art} />
        <VStack gap={1} style={{position: 'relative'}}>
          <Text size="base" style={SUGGEST_TEXT}>
            {'알고 계신 정보와 다른 정보가 있나요?\n사진으로 간단하게 제보해 주세요.'}
          </Text>
          <HStack gap={0.5} vAlign="center" style={tone.link}>
            <Text size="sm" style={{color: 'inherit'}}>
              정보 수정 제안하기
            </Text>
            <Icon icon={ChevronRight} size="xsm" />
          </HStack>
        </VStack>
      </Pressable>
    </VStack>
  );
}

function PlacePhotoArt({art}: {art: PlacePhotoData}) {
  return (
    <VStack style={SUGGEST_ART}>
      <PlacePhoto photo={art} width="100%" height="100%" radius="0" isStatic />
    </VStack>
  );
}
