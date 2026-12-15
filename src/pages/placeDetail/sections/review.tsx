/**
 * 리뷰 탭에서 여러 가게가 함께 쓰는 부품입니다(네이버 플레이스 리뷰 탭 캡처를 옮겼습니다).
 * 방문자 리뷰/블로그 리뷰 전환, '이런 점이 좋았어요' 키워드 막대, 별점 요약, 사진·영상 리뷰 줄, 리뷰 쓰기 안내,
 * 리뷰 수와 필터 칩, 정렬 줄, 리뷰 클렌징 안내 띠, 리뷰 카드, 펼쳐서 더보기, 키워드·별점 리뷰 줄을 그립니다.
 * 글과 사진은 각 가게의 ReviewTab.tsx에 둡니다.
 *
 * 누를 때 반응과 동작(2026-12-07 인터랙션)입니다. 상태는 화면 안에서만 기억하고, 목록 데이터는 바뀌지 않습니다.
 * - 방문자 리뷰/블로그 리뷰: 누른 쪽이 골라집니다. blog 내용을 넘기면 블로그 리뷰를 고를 때 아래 내용이 바뀝니다.
 * - '이런 점이 좋았어요' 아래 ⌄: 가려 둔 다섯 번째 막대까지 모두 펼칩니다. 다시 누르면 접습니다.
 * - 필터 칩, 추천순/최신순, '사진/영상 리뷰만': 누른 것이 골라집니다.
 * - 리뷰 카드: 팔로우 ↔ 팔로잉, 반응 남기기(누르면 빨갛게, 반응 수가 있으면 1 늘어남), 사진은 같은 줄의 사진을 크게 봅니다.
 * - 본문 더보기, 펼쳐서 더보기, 리뷰 쓰기 등: 더 보여 줄 내용이 데이터에 없어서 누를 때 반응만 보입니다.
 *
 * 테마에 없는 색 두 가지는 가까운 토큰을 섞어서 씁니다.
 * - 키워드 숫자의 청록색(캡처 #1D8486): 초록과 링크 파랑을 반씩 섞었습니다.
 * - '점심에 방문'의 금색(캡처 #B58911): Astryx 경고 글자색을 씁니다.
 */
import {useState, type CSSProperties, type ReactNode} from 'react';
import {Icon} from '@astryxdesign/core/Icon';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {
  Check,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  CircleHelp,
  Info,
  Moon,
  Pencil,
  Smile,
  SquareCheck,
  Star,
  Sun,
} from 'lucide-react';
import {Pressable} from '../../../components/Pressable';
import {GapBand, HScroll, Line, MoreButton, PlacePhoto, type PlacePhotoData} from '../parts';
import {tone} from '../tone';

/* ---------- 데이터 모양 ---------- */

/** '이런 점이 좋았어요' 막대 한 줄입니다. */
/** count가 없으면(R1 자료는 순서만 있습니다) 막대는 순위대로 짧아지고 수는 보이지 않습니다. */
export type KeywordStat = {emoji: string; label: string; count?: number};

/** 리뷰 카드 아래의 키워드 칩 하나입니다. */
export type ReviewKeyword = {emoji: string; label: string};

/** 리뷰 카드의 사진 한 장입니다. width는 402px 화면 기준이고, isCut은 화면 오른쪽 끝에서 잘린 사진입니다. */
export type ReviewPhoto = {photo: PlacePhotoData; width: number; isCut?: boolean};

/** 방문 정보 줄입니다(저녁에 방문 | 예약 후 이용 | 대기 시간 바로 입장 | 친목 | 지인·동료). */
export type VisitInfo = {
  time: 'lunch' | 'dinner';
  reservation: string;
  wait: string;
  /** 방문 목적입니다. 캡처에 없으면 비워 두고, 줄에서 그 칸과 구분선을 뺍니다(예: 할머니의 부뚜막 '혼자'만 있는 리뷰). */
  purpose?: string;
  companion: string;
};

/** 가게 주인의 답글입니다. body는 줄바꿈(\n)을 그대로 보여 줍니다. */
export type OwnerReply = {name: string; date: string; body: string};

export type ReviewData = {
  author: string;
  reviewCount: number;
  photoCount: number;
  /** 이름 아래 줄을 통째로 바꿉니다. 팔로워, 테마 수가 붙거나 숫자에 쉼표가 있을 때 씁니다(예: '리뷰 6,709 · 사진 33,563 · 팔로워 692 · 테마 2'). */
  statsText?: string;
  photos: ReviewPhoto[];
  /** 별점 아래 굵은 예약 정보 (예: 4~7인 예약) */
  booking?: string;
  visit: VisitInfo;
  /** 본문입니다. 캡처에서 말줄임표로 잘린 그대로 적고, 줄바꿈(\n)은 그대로 보여 줍니다. */
  body: string;
  keywords: ReviewKeyword[];
  /** 날짜, 방문 차수, 인증 방법 (예: ['11.24.화', '1번째 방문', '영수증']) */
  meta: string[];
  /** '반응 남기기' 대신 보이는 반응 수 (예: 😍 1명) */
  reaction?: {emoji: string; label: string};
  reply?: OwnerReply;
};

/* ---------- 스타일 ---------- */

const TEAL = 'var(--pa-place-teal)';
const TEAL_TEXT: CSSProperties = {color: TEAL};
const DINNER_COLOR = 'var(--pa-place-slate)';
const LUNCH_COLOR = 'var(--pa-place-gold)';

const PAGE_TOP: CSSProperties = {paddingBlockStart: 'var(--spacing-4)'};
const TOGGLE: CSSProperties = {height: '36px', borderRadius: 'var(--pa-place-radius)', overflow: 'hidden'};
const TOGGLE_ON: CSSProperties = {flex: 1, backgroundColor: 'var(--pa-place-text-mid)'};
const TOGGLE_OFF: CSSProperties = {flex: 1, backgroundColor: 'var(--pa-place-box)'};
/** 펼친 키워드 막대 목록입니다. 자르지 않고 위 간격만 둡니다. */
const BAR_OPEN: CSSProperties = {marginBlockStart: '10px'};
const CERT_BADGE: CSSProperties = {
  paddingInline: 'var(--spacing-1)',
  borderRadius: 'var(--radius-full)',
  border: '1.5px solid var(--pa-place-green)',
  color: 'var(--pa-place-green)',
  lineHeight: '14px',
};
const WHITE_TEXT: CSSProperties = {color: '#fff'};

const BAR_HEIGHT = 40;
const BAR_GAP = 4;
/** 막대 4줄과 5번째 줄의 위쪽 일부만 보이게 자릅니다(캡처처럼 아래로 갈수록 흐려집니다). */
const BAR_CLIP: CSSProperties = {
  position: 'relative',
  height: `${BAR_HEIGHT * 4 + BAR_GAP * 4 + 30}px`,
  marginBlockStart: '10px',
  overflow: 'hidden',
};
const BAR_LIST: CSSProperties = {gap: `${BAR_GAP}px`};
const STEP_10: CSSProperties = {paddingBlockStart: '10px'};
const GAP_10: CSSProperties = {gap: '10px'};
const BAR_FADE: CSSProperties = {
  position: 'absolute',
  insetInline: 0,
  insetBlockEnd: 0,
  height: '56px',
  background: 'linear-gradient(rgba(255, 255, 255, 0), var(--color-background-surface, #fff))',
  pointerEvents: 'none',
};
const BAR_ROW: CSSProperties = {
  position: 'relative',
  flexShrink: 0,
  height: `${BAR_HEIGHT}px`,
  borderRadius: 'var(--pa-place-radius-sm)',
  backgroundColor: 'var(--pa-place-box)',
  overflow: 'hidden',
};
const BAR_FILLS = [
  'var(--pa-place-bar)',
  'color-mix(in srgb, var(--pa-place-bar) 55%, var(--pa-place-bar-weak))',
  'color-mix(in srgb, var(--pa-place-bar) 30%, var(--pa-place-bar-weak))',
  'color-mix(in srgb, var(--pa-place-bar) 15%, var(--pa-place-bar-weak))',
];
const BAR_FILL: CSSProperties = {position: 'absolute', insetBlock: 0, insetInlineStart: 0};
const BAR_CONTENT: CSSProperties = {position: 'relative', height: '100%'};
const EMOJI: CSSProperties = {fontSize: '18px', lineHeight: 1};
const EMOJI_SM: CSSProperties = {fontSize: '14px', lineHeight: 1};
const FOLD_LINE: CSSProperties = {flex: 1, height: '1px', backgroundColor: 'var(--pa-place-line)'};
const FOLD_BUTTON: CSSProperties = {width: '34px', height: '34px', borderRadius: 'var(--radius-full)', backgroundColor: 'var(--pa-place-box)'};
const STAR_FILL: CSSProperties = {...tone.star, fill: 'var(--pa-place-star)'};
const HELP_ICON: CSSProperties = tone.link;

const WRITE_BUTTON: CSSProperties = {height: '36px', borderRadius: 'var(--pa-place-radius)', backgroundColor: 'var(--pa-place-stats-bg)'};
const WRITE_TITLE: CSSProperties = {...tone.text, lineHeight: '23px'};

const FILTER_LABEL: CSSProperties = {...tone.text, flexShrink: 0, width: '40px'};
const FILTER_SCROLL: CSSProperties = {overflowX: 'auto', scrollbarWidth: 'none', flexWrap: 'nowrap', flex: 1, minWidth: 0};
const FILTER_CHIP: CSSProperties = {
  flexShrink: 0,
  height: '34px',
  paddingInline: 'var(--spacing-3)',
  borderRadius: 'var(--radius-full)',
  border: '1px solid var(--pa-place-line)',
  whiteSpace: 'nowrap',
};
/** 고른 필터 칩입니다. 바탕은 팀 테마의 '골라진 칩 바탕'입니다. */
const FILTER_CHIP_ON: CSSProperties = {...FILTER_CHIP, backgroundColor: 'var(--pa-place-text-mid)', border: '1px solid var(--pa-place-text-mid)'};
const FILTER_COUNT_ON: CSSProperties = {color: 'var(--pa-place-line-strong)'};
const CLEANSE: CSSProperties = {height: '40px', borderRadius: 'var(--pa-place-radius)', backgroundColor: 'var(--pa-place-stats-bg)'};

const AVATAR: CSSProperties = {
  flexShrink: 0,
  width: '36px',
  height: '36px',
  borderRadius: 'var(--radius-full)',
  backgroundColor: 'var(--pa-place-box)',
};
const FOLLOW: CSSProperties = {
  flexShrink: 0,
  height: '28px',
  paddingInline: 'var(--spacing-3)',
  borderRadius: 'var(--pa-place-radius)',
  backgroundColor: 'var(--pa-place-stats-bg)',
};
/** 팔로잉 상태입니다. 회색 바탕에 회색 글자로 차분하게 둡니다. */
const FOLLOWING: CSSProperties = {...FOLLOW, backgroundColor: 'var(--pa-place-box)'};
const REACTED_ICON: CSSProperties = {...tone.red, fill: 'color-mix(in srgb, var(--pa-place-red) 15%, transparent)'};
const PHOTO_RADIUS = 'var(--pa-radius-photo)';
const SUPPORTING: CSSProperties = {fontSize: 'var(--text-supporting-size)'};
const BODY: CSSProperties = {...tone.text, lineHeight: '24px', whiteSpace: 'pre-line'};
const MORE_TEXT: CSSProperties = {...tone.sub, lineHeight: '18px'};
const KEYWORD_WRAP: CSSProperties = {rowGap: '6px', columnGap: 'var(--spacing-1)'};
const KEYWORD_CHIP: CSSProperties = {
  height: '26px',
  paddingInline: 'var(--spacing-2)',
  borderRadius: 'var(--pa-place-radius-sm)',
  backgroundColor: 'var(--pa-place-box)',
  whiteSpace: 'nowrap',
};
const VISIT_WRAP: CSSProperties = {rowGap: '2px'};
const REPLY_BOX: CSSProperties = {padding: '14px', borderRadius: 'var(--pa-radius-notice)', backgroundColor: 'var(--pa-place-box)'};
const REPLY_BODY: CSSProperties = {...tone.text, lineHeight: '21px', whiteSpace: 'pre-line'};
const DIVIDER: CSSProperties = {...tone.weak, ...SUPPORTING};

/* ---------- 맨 위: 방문자 리뷰 / 블로그 리뷰 ---------- */

/**
 * 방문자 리뷰와 블로그 리뷰를 나란히 놓은 전환입니다. 고른 쪽이 진한 회색이 됩니다(처음은 방문자 리뷰).
 * children은 방문자 리뷰 내용입니다. blog를 넘기면 블로그 리뷰를 골랐을 때 children 대신 blog를 보여 주고,
 * 넘기지 않으면 전환 모양만 바뀌고 아래 내용은 그대로 둡니다.
 */
export function ReviewKindToggle({children, blog}: {children?: ReactNode; blog?: ReactNode}) {
  const [kind, setKind] = useState<'visitor' | 'blog'>('visitor');
  const isVisitor = kind === 'visitor';
  return (
    <VStack>
      <HStack paddingInline={4} style={PAGE_TOP}>
        <HStack style={{...TOGGLE, width: '100%'}}>
          <Pressable
            isRow
            gap={1.5}
            vAlign="center"
            hAlign="center"
            isPressed={isVisitor}
            onClick={() => setKind('visitor')}
            style={isVisitor ? TOGGLE_ON : TOGGLE_OFF}>
            <Text size="xsm" weight="bold" style={CERT_BADGE}>
              인증
            </Text>
            <Text size="base" weight={isVisitor ? 'bold' : 'medium'} style={isVisitor ? WHITE_TEXT : tone.text}>
              방문자 리뷰
            </Text>
          </Pressable>
          <Pressable
            isRow
            vAlign="center"
            hAlign="center"
            isPressed={!isVisitor}
            onClick={() => setKind('blog')}
            style={isVisitor ? TOGGLE_OFF : TOGGLE_ON}>
            <Text size="base" weight={isVisitor ? 'medium' : 'bold'} style={isVisitor ? tone.text : WHITE_TEXT}>
              블로그 리뷰
            </Text>
          </Pressable>
        </HStack>
      </HStack>
      {!isVisitor && blog ? blog : children}
    </VStack>
  );
}

/* ---------- 이런 점이 좋았어요 ---------- */

function KeywordBar({item, total, rank, size}: {item: KeywordStat; total: number; rank: number; size: number}) {
  const fill = BAR_FILLS[Math.min(rank, BAR_FILLS.length - 1)];
  const ratio = item.count !== undefined && total > 0 ? item.count / total : 0.6 * (1 - rank / Math.max(size, 1)) + 0.15;
  return (
    <VStack style={BAR_ROW}>
      <VStack style={{...BAR_FILL, width: `${ratio * 100}%`, backgroundColor: fill}} aria-hidden />
      <HStack vAlign="center" hAlign="between" paddingInline={4} gap={2} style={BAR_CONTENT}>
        <HStack gap={2} vAlign="center">
          <Text style={EMOJI} aria-hidden>
            {item.emoji}
          </Text>
          <Text size="base" weight="medium" style={tone.text}>
            "{item.label}"
          </Text>
        </HStack>
        {item.count !== undefined && (
          <Text size="sm" weight="bold" style={TEAL_TEXT}>
            {item.count}
          </Text>
        )}
      </HStack>
    </VStack>
  );
}

/**
 * '이런 점이 좋았어요' 구역입니다. 막대 길이는 키워드 수를 전체 선택 횟수로 나눈 비율입니다(캡처와 같습니다).
 * rating이 있으면 아래에 별점 요약 줄을 붙입니다. 끝에 굵은 띠는 붙이지 않습니다(다음 구역이 붙입니다).
 */
export function KeywordSummary({
  total,
  totalLabel,
  people,
  items,
  rating,
}: {
  /** 막대 비율을 셀 때 쓰는 전체 선택 횟수 (예: 949) */
  total: number;
  /** 화면에 쓰는 전체 횟수 글 (예: 949회) */
  totalLabel: string;
  /** 참여 인원 글 (예: 913명 참여) */
  people: string;
  items: KeywordStat[];
  rating?: {score: string; detail: string};
}) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <VStack paddingInline={4} paddingBlockStart={8} paddingBlockEnd={5}>
      <HStack gap={1} vAlign="center">
        <Text size="lg" weight="bold" style={tone.text}>
          이런 점이 좋았어요
        </Text>
        <Icon icon={CircleHelp} size="sm" style={HELP_ICON} />
      </HStack>
      {(totalLabel || people) && (
        <HStack gap={1} vAlign="center" paddingBlockStart={4}>
          <Icon icon={Check} size="sm" style={TEAL_TEXT} />
          <Text size="base" weight="bold" style={TEAL_TEXT}>
            {totalLabel}
          </Text>
          <Text size="base" style={tone.sub}>
            {people}
          </Text>
        </HStack>
      )}
      <VStack style={isOpen ? BAR_OPEN : BAR_CLIP}>
        <VStack style={BAR_LIST}>
          {items.map((item, index) => (
            <KeywordBar key={item.label} item={item} total={total} rank={index} size={items.length} />
          ))}
        </VStack>
        {!isOpen && <VStack style={BAR_FADE} aria-hidden />}
      </VStack>
      <HStack vAlign="center" style={STEP_10}>
        <VStack style={FOLD_LINE} aria-hidden />
        {/* 누르면 가려 둔 아래 막대까지 펼치고, 다시 누르면 접습니다. */}
        <Pressable
          isRow
          vAlign="center"
          hAlign="center"
          label={isOpen ? '키워드 접기' : '키워드 모두 보기'}
          onClick={() => setIsOpen((open) => !open)}
          style={FOLD_BUTTON}>
          <Icon icon={isOpen ? ChevronUp : ChevronDown} size="sm" color="secondary" />
        </Pressable>
        <VStack style={FOLD_LINE} aria-hidden />
      </HStack>
      {rating && (
        <HStack gap={1} vAlign="center" style={STEP_10}>
          <Icon icon={Star} size="sm" style={STAR_FILL} />
          <Text size="lg" weight="medium" style={tone.text}>
            {rating.score}
          </Text>
          <Text size="base" style={tone.weak}>
            ·
          </Text>
          <Text size="base" style={tone.sub}>
            {rating.detail}
          </Text>
          <Icon icon={CircleHelp} size="sm" style={HELP_ICON} />
        </HStack>
      )}
    </VStack>
  );
}

/* ---------- 사진·영상 리뷰 ---------- */

/** 사진·영상 리뷰 구역입니다. 영상 사진마다 오른쪽 위에 재생 표시를 그립니다. */
export function PhotoVideoReviews({clips, size}: {clips: ReviewPhoto[]; size: number}) {
  return (
    <VStack>
      <GapBand />
      <VStack gap={4} paddingBlock={5}>
        <HStack paddingInline={4}>
          <Text size="lg" weight="bold" style={tone.text}>
            사진·영상 리뷰
          </Text>
        </HStack>
        <HScroll gap={1}>
          {clips.map((clip, index) => (
            <PlacePhoto
              key={clip.photo.src}
              photo={clip.photo}
              width={clip.width}
              height={size}
              radius={PHOTO_RADIUS}
              isVideo={!clip.isCut}
              gallery={clips.map((item) => item.photo)}
              galleryIndex={index}
            />
          ))}
        </HScroll>
      </VStack>
    </VStack>
  );
}

/* ---------- 리뷰 쓰기 안내 ---------- */

/** '○○ 다녀오셨나요? 클립과 리뷰로 경험을 남겨보세요!' 안내와 리뷰 쓰기 버튼 모양입니다. */
export function WriteReviewPrompt({placeName, art}: {placeName: string; art: PlacePhotoData}) {
  return (
    <VStack>
      <GapBand />
      <VStack paddingInline={4} paddingBlock={5} gap={0.5}>
        <HStack hAlign="between" vAlign="center" gap={2}>
          <VStack>
            <Text size="lg" weight="bold" style={WRITE_TITLE}>
              <Text size="lg" weight="bold" style={tone.accent}>
                {placeName}
              </Text>{' '}
              다녀오셨나요?
            </Text>
            <Text size="lg" weight="bold" style={WRITE_TITLE}>
              클립과 리뷰로 경험을 남겨보세요!
            </Text>
          </VStack>
          <PlacePhoto photo={art} width={99} height={63} radius="0" isStatic />
        </HStack>
        {/* 시안에 리뷰 쓰기 화면이 없어서 누를 때 반응만 보입니다. */}
        <Pressable isRow gap={1.5} vAlign="center" hAlign="center" style={WRITE_BUTTON}>
          <Icon icon={Pencil} size="sm" style={tone.accent} />
          <Text size="base" weight="bold" style={tone.accent}>
            리뷰 쓰기
          </Text>
        </Pressable>
      </VStack>
    </VStack>
  );
}

/* ---------- 리뷰 목록 머리 ---------- */

/** 필터 칩 하나입니다. 이름은 진하게, 숫자는 회색으로 씁니다. 예: ['방어', '241']. 고르면 진한 회색 바탕이 됩니다. */
function FilterChip({name, count, isSelected, onClick}: {name: string; count: string; isSelected: boolean; onClick: () => void}) {
  return (
    <Pressable isRow gap={1} vAlign="center" isPressed={isSelected} onClick={onClick} style={isSelected ? FILTER_CHIP_ON : FILTER_CHIP}>
      <Text size="base" style={isSelected ? WHITE_TEXT : tone.text}>
        {name}
      </Text>
      <Text size="base" style={isSelected ? FILTER_COUNT_ON : tone.sub}>
        {count}
      </Text>
    </Pressable>
  );
}

/** '메뉴', '특징' 이름표와 옆으로 넘기는 필터 칩 줄입니다. 고른 칩은 '이름표:칩 이름'으로 받습니다. */
function FilterRow({
  label,
  items,
  selected,
  onSelect,
}: {
  label: string;
  items: [string, string][];
  selected: string | null;
  onSelect: (key: string) => void;
}) {
  return (
    <HStack vAlign="center" paddingInlineStart={4}>
      <Text size="base" weight="bold" style={FILTER_LABEL}>
        {label}
      </Text>
      <HStack gap={2} paddingInlineEnd={4} style={FILTER_SCROLL}>
        {items.map(([name, count]) => (
          <FilterChip
            key={name}
            name={name}
            count={count}
            isSelected={selected === `${label}:${name}`}
            onClick={() => onSelect(`${label}:${name}`)}
          />
        ))}
      </HStack>
    </HStack>
  );
}

/**
 * 리뷰 목록의 머리입니다. 리뷰 수, 사진/영상 리뷰만 고르기, 메뉴·특징 필터 칩, 정렬 줄, 리뷰 클렌징 안내 띠를 그립니다.
 * 필터는 [이름, 숫자] 쌍으로 줍니다.
 * 필터 칩은 메뉴와 특징을 통틀어 하나만 고르고, 고른 칩을 다시 누르면 풉니다. 정렬은 둘 중 하나를 고릅니다.
 * 고르기만 하고 아래 리뷰 목록은 바뀌지 않습니다(데이터가 고정).
 */
export function ReviewListHeader({
  count,
  menuFilters,
  featureFilters,
}: {
  count: string;
  menuFilters: [string, string][];
  featureFilters: [string, string][];
}) {
  const [filter, setFilter] = useState<string | null>(null);
  const [isMediaOnly, setIsMediaOnly] = useState(false);
  const [sort, setSort] = useState<'recommend' | 'latest'>('recommend');
  const toggleFilter = (key: string) => setFilter((current) => (current === key ? null : key));
  return (
    <VStack>
      <GapBand />
      <VStack paddingBlockStart={5} gap={3}>
        <HStack paddingInline={4} hAlign="between" vAlign="center" gap={2}>
          <HStack gap={1} vAlign="center">
            <Text size="lg" weight="bold" style={tone.text}>
              리뷰
            </Text>
            <Text size="lg" weight="medium" style={tone.sub}>
              {count}
            </Text>
            <Icon icon={CircleHelp} size="sm" style={HELP_ICON} />
          </HStack>
          {/* 누르면 체크 표시가 초록색으로 바뀝니다. */}
          <Pressable isRow gap={1} vAlign="center" isPressed={isMediaOnly} onClick={() => setIsMediaOnly((on) => !on)}>
            <Icon icon={SquareCheck} size="md" style={isMediaOnly ? tone.green : tone.weak} />
            <Text size="base" style={tone.text}>
              사진/영상 리뷰만
            </Text>
          </Pressable>
        </HStack>
        <VStack gap={3}>
          <FilterRow label="메뉴" items={menuFilters} selected={filter} onSelect={toggleFilter} />
          <FilterRow label="특징" items={featureFilters} selected={filter} onSelect={toggleFilter} />
        </VStack>
        <VStack paddingInline={4}>
          <Line />
        </VStack>
        <HStack paddingInline={4} paddingBlock={1} hAlign="between" vAlign="center">
          <HStack gap={3} vAlign="center">
            <Pressable isPressed={sort === 'recommend'} onClick={() => setSort('recommend')}>
              <Text size="base" weight={sort === 'recommend' ? 'medium' : undefined} style={sort === 'recommend' ? tone.text : tone.sub}>
                • 추천순
              </Text>
            </Pressable>
            <Pressable isPressed={sort === 'latest'} onClick={() => setSort('latest')}>
              <Text size="base" weight={sort === 'latest' ? 'medium' : undefined} style={sort === 'latest' ? tone.text : tone.sub}>
                • 최신순
              </Text>
            </Pressable>
          </HStack>
          {/* 리뷰 제공 기준 안내와 리뷰 클렌징 띠는 시안에 열리는 화면이 없어서 누를 때 반응만 보입니다. */}
          <Pressable isRow gap={1} vAlign="center">
            <Text type="supporting" style={tone.sub}>
              리뷰 제공 기준
            </Text>
            <Icon icon={Info} size="sm" style={HELP_ICON} />
          </Pressable>
        </HStack>
        <VStack paddingInline={4}>
          <Pressable isRow hAlign="between" vAlign="center" style={{...CLEANSE, paddingInline: 'var(--spacing-4)'}}>
            <Text size="base" weight="bold" style={tone.text}>
              <Text size="base" weight="bold" style={tone.accent}>
                리뷰 클렌징 시스템
              </Text>{' '}
              작동중입니다
            </Text>
            <Icon icon={ChevronRight} size="sm" style={tone.weak} />
          </Pressable>
        </VStack>
      </VStack>
    </VStack>
  );
}

/**
 * 메뉴·특징 필터 칩 두 줄만 그립니다. 리뷰 수와 정렬 줄 없이 필터부터 시작하는 캡처(할머니의 부뚜막 리뷰 탭)에 씁니다.
 * 고르는 방법은 ReviewListHeader와 같습니다(하나만 고르고, 다시 누르면 풉니다). 아래에 얇은 선을 긋습니다.
 */
export function ReviewFilterBar({menuFilters, featureFilters}: {menuFilters: [string, string][]; featureFilters: [string, string][]}) {
  const [filter, setFilter] = useState<string | null>(null);
  const toggleFilter = (key: string) => setFilter((current) => (current === key ? null : key));
  return (
    <VStack>
      <VStack gap={3} paddingBlock={3}>
        <FilterRow label="메뉴" items={menuFilters} selected={filter} onSelect={toggleFilter} />
        <FilterRow label="특징" items={featureFilters} selected={filter} onSelect={toggleFilter} />
      </VStack>
      <Line />
    </VStack>
  );
}

/* ---------- 리뷰 카드 ---------- */

/**
 * 리뷰 사진 줄입니다. 사진 사이는 2px이고, 줄의 양끝 모서리만 둥급니다(잘린 사진 쪽은 각집니다).
 * 사진을 누르면 이 줄의 사진을 크게 보고 옆으로 넘깁니다.
 */
function ReviewPhotoRow({photos, height}: {photos: ReviewPhoto[]; height: number}) {
  const gallery = photos.map((item) => item.photo);
  return (
    <HScroll gap={0.5}>
      {photos.map((item, index) => {
        const isFirst = index === 0;
        const isLast = index === photos.length - 1 && !item.isCut;
        const start = isFirst ? PHOTO_RADIUS : '0';
        const end = isLast ? PHOTO_RADIUS : '0';
        return (
          <PlacePhoto
            key={item.photo.src}
            photo={item.photo}
            width={item.width}
            height={height}
            radius={`${start} ${end} ${end} ${start}`}
            gallery={gallery}
            galleryIndex={index}
          />
        );
      })}
    </HScroll>
  );
}

/** 방문 정보 줄의 세로 구분선입니다. */
function Divider() {
  return (
    <Text style={DIVIDER} aria-hidden>
      |
    </Text>
  );
}

function VisitRow({visit}: {visit: VisitInfo}) {
  const isLunch = visit.time === 'lunch';
  const timeColor: CSSProperties = {color: isLunch ? LUNCH_COLOR : DINNER_COLOR};
  return (
    <HStack gap={1} vAlign="center" wrap="wrap" style={VISIT_WRAP}>
      <HStack gap={0.5} vAlign="center">
        <Icon icon={isLunch ? Sun : Moon} size="xsm" style={timeColor} />
        <Text type="supporting" weight="bold" style={timeColor}>
          {isLunch ? '점심에 방문' : '저녁에 방문'}
        </Text>
      </HStack>
      <Text type="supporting" weight="medium" style={tone.sub}>
        {visit.reservation}
      </Text>
      <Divider />
      <Text type="supporting" style={tone.sub}>
        대기 시간{' '}
        <Text type="supporting" weight="medium" style={tone.sub}>
          {visit.wait}
        </Text>
      </Text>
      {visit.purpose && (
        <>
          <Divider />
          <Text type="supporting" weight="medium" style={tone.sub}>
            {visit.purpose}
          </Text>
        </>
      )}
      <Divider />
      <Text type="supporting" weight="medium" style={tone.sub}>
        {visit.companion}
      </Text>
    </HStack>
  );
}

function KeywordChips({keywords}: {keywords: ReviewKeyword[]}) {
  return (
    <HStack wrap="wrap" style={KEYWORD_WRAP}>
      {keywords.map((keyword) => (
        <HStack key={keyword.label} gap={1.5} vAlign="center" style={KEYWORD_CHIP}>
          <Text style={EMOJI_SM} aria-hidden>
            {keyword.emoji}
          </Text>
          <Text type="supporting" style={tone.text}>
            {keyword.label}
          </Text>
        </HStack>
      ))}
    </HStack>
  );
}

/** 날짜 · 방문 차수 · 인증 방법 줄입니다. 가운데 점은 연한 회색입니다. */
function MetaLine({items}: {items: string[]}) {
  return (
    <HStack gap={1} vAlign="center">
      {items.map((item, index) => (
        <HStack key={item} gap={1} vAlign="center">
          {index > 0 && (
            <Text type="supporting" style={tone.weak}>
              ·
            </Text>
          )}
          <Text type="supporting" style={tone.sub}>
            {item}
          </Text>
        </HStack>
      ))}
    </HStack>
  );
}

function ReplyBox({reply}: {reply: OwnerReply}) {
  return (
    <VStack gap={1} style={REPLY_BOX}>
      <HStack gap={1.5} vAlign="center">
        <Text size="base" weight="bold" style={tone.text}>
          {reply.name}
        </Text>
        <Divider />
        <Text type="supporting" style={tone.sub}>
          {reply.date}
        </Text>
      </HStack>
      {/* 답글은 캡처에서 잘린 데까지만 있어서 더보기는 누를 때 반응만 보입니다. */}
      <Pressable>
        <Text size="base" style={REPLY_BODY}>
          {reply.body}
        </Text>
        <Text size="base" style={MORE_TEXT}>
          더보기
        </Text>
      </Pressable>
    </VStack>
  );
}

/**
 * 리뷰 카드 하나입니다. 작성자 원(이름 첫 글자), 이름, 리뷰·사진 수, 팔로우, 사진 줄, 별점, 예약 정보, 방문 정보,
 * 본문과 더보기, 키워드 칩, 반응 남기기와 날짜 줄, 가게 답글 순서입니다. 작성자 프로필 사진은 옮기지 않았습니다.
 * 팔로우는 누르면 '팔로잉'으로, 반응 남기기는 누르면 빨간색으로 바뀝니다(반응 수가 있으면 1 늘어납니다).
 * 작성자 줄과 본문 더보기는 열리는 화면이 시안에 없어서 누를 때 반응만 보입니다.
 */
export function ReviewCard({review, photoHeight}: {review: ReviewData; photoHeight: number}) {
  const [isFollowing, setIsFollowing] = useState(false);
  const [isReacted, setIsReacted] = useState(false);
  const reactionCount = review.reaction ? Number.parseInt(review.reaction.label, 10) : Number.NaN;
  const reactionLabel =
    review.reaction && isReacted && !Number.isNaN(reactionCount) ? `${reactionCount + 1}명` : review.reaction?.label;
  return (
    <VStack paddingBlock={6} gap={3}>
      <HStack paddingInline={4} gap={2} vAlign="center" hAlign="between">
        <Pressable isRow vAlign="center" style={GAP_10}>
          <HStack vAlign="center" hAlign="center" style={AVATAR} aria-hidden>
            <Text size="sm" weight="bold" style={tone.sub}>
              {review.author.slice(0, 1)}
            </Text>
          </HStack>
          <VStack>
            <Text size="lg" weight="bold" style={tone.text}>
              {review.author}
            </Text>
            <Text type="supporting" style={tone.sub}>
              {review.statsText ?? `리뷰 ${review.reviewCount} · 사진 ${review.photoCount}`}
            </Text>
          </VStack>
        </Pressable>
        <Pressable
          isRow
          vAlign="center"
          isPressed={isFollowing}
          label={isFollowing ? `${review.author} 팔로잉, 누르면 팔로우를 그만둡니다` : `${review.author} 팔로우`}
          onClick={() => setIsFollowing((on) => !on)}
          style={isFollowing ? FOLLOWING : FOLLOW}>
          <Text type="supporting" weight="bold" style={isFollowing ? tone.sub : tone.accent}>
            {isFollowing ? '팔로잉' : '팔로우'}
          </Text>
        </Pressable>
      </HStack>

      <ReviewPhotoRow photos={review.photos} height={photoHeight} />

      <VStack paddingInline={4} gap={1.5}>
        <HStack gap={0.5} vAlign="center">
          <Icon icon={Star} size="sm" style={STAR_FILL} />
          <Text size="base" weight="bold" style={tone.star}>
            5
          </Text>
        </HStack>
        {review.booking && (
          <Text size="base" weight="bold" style={tone.text}>
            {review.booking}
          </Text>
        )}
        <VisitRow visit={review.visit} />
        <Pressable>
          <Text size="base" style={BODY}>
            {review.body}
          </Text>
          <Text size="base" style={MORE_TEXT}>
            더보기
          </Text>
        </Pressable>
      </VStack>

      <VStack paddingInline={4} paddingBlockEnd={2}>
        <KeywordChips keywords={review.keywords} />
      </VStack>

      <HStack paddingInline={4} hAlign="between" vAlign="center" gap={2}>
        {review.reaction ? (
          <Pressable
            isRow
            gap={1.5}
            vAlign="center"
            isPressed={isReacted}
            label={`반응 ${reactionLabel}`}
            onClick={() => setIsReacted((on) => !on)}>
            <Text style={EMOJI} aria-hidden>
              {review.reaction.emoji}
            </Text>
            <Text size="base" weight="bold" style={isReacted ? tone.red : tone.text}>
              {reactionLabel}
            </Text>
            <Icon icon={ChevronRight} size="xsm" style={isReacted ? tone.red : tone.text} />
          </Pressable>
        ) : (
          <Pressable isRow gap={1.5} vAlign="center" isPressed={isReacted} onClick={() => setIsReacted((on) => !on)}>
            <Icon icon={Smile} size="md" style={isReacted ? REACTED_ICON : tone.text} />
            <Text size="base" style={isReacted ? tone.red : tone.text}>
              반응 남기기
            </Text>
          </Pressable>
        )}
        <MetaLine items={review.meta} />
      </HStack>

      {review.reply && (
        <VStack paddingInline={4} paddingBlockStart={2}>
          <ReplyBox reply={review.reply} />
        </VStack>
      )}
    </VStack>
  );
}

/**
 * '펼쳐서 더보기 ⌄' 버튼을 가로선 가운데에 놓습니다.
 * 캡처에 보이는 리뷰를 모두 이미 그리고 있어서 더 펼칠 리뷰가 없습니다. 그래서 누를 때 반응만 보입니다.
 */
function ExpandMore() {
  return (
    <HStack vAlign="center" paddingInline={4} paddingBlockEnd={5}>
      <VStack style={FOLD_LINE} aria-hidden />
      <MoreButton label="펼쳐서 더보기" isDown />
      <VStack style={FOLD_LINE} aria-hidden />
    </HStack>
  );
}

/** 리뷰 카드 목록입니다. 카드 사이에 얇은 선을 긋고, hasMore면 끝에 '펼쳐서 더보기'를 붙입니다. */
export function ReviewList({reviews, photoHeight, hasMore = false}: {reviews: ReviewData[]; photoHeight: number; hasMore?: boolean}) {
  return (
    <VStack>
      {reviews.map((review, index) => (
        <VStack key={review.author}>
          {index > 0 && <Line />}
          <ReviewCard review={review} photoHeight={photoHeight} />
        </VStack>
      ))}
      {hasMore && <ExpandMore />}
    </VStack>
  );
}

/** 맨 아래 '키워드·별점 리뷰 232 · 펼쳐보기 ⌄' 줄입니다. */
export function KeywordRatingReviews({count}: {count: string}) {
  return (
    <VStack>
      <GapBand />
      <HStack paddingInline={4} paddingBlock={5} hAlign="between" vAlign="center">
        <HStack gap={1} vAlign="center">
          <Text size="lg" weight="bold" style={tone.text}>
            키워드·별점 리뷰
          </Text>
          <Text size="lg" weight="medium" style={tone.sub}>
            {count}
          </Text>
        </HStack>
        {/* 키워드·별점 리뷰 글은 캡처에 없어서 누를 때 반응만 보입니다. */}
        <Pressable isRow gap={1} vAlign="center">
          <Text size="base" style={tone.text}>
            펼쳐보기
          </Text>
          <Icon icon={ChevronDown} size="sm" style={tone.text} />
        </Pressable>
      </HStack>
    </VStack>
  );
}
