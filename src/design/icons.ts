/**
 * 앱에서 쓰는 아이콘 목록입니다(design/foundation, 2026-12-16).
 *
 * - 기본 세트는 SEED 모노크롬 아이콘(@karrotmarket/react-monochrome-icon, Apache-2.0)입니다.
 *   모든 아이콘에 Line과 Fill이 짝으로 있어서, 고른 상태(투표함, 저장함)를 모양으로 보여 줄 수 있습니다.
 *   원화, 지하철, 투표함처럼 한국 서비스에서 쓰는 그림도 들어 있습니다.
 * - SEED에 없는 링크, 바깥 링크 두 개만 Lucide에서 가져옵니다(strokeWidth 2로 SEED 굵기와 맞춤).
 * - 당근을 떠올리게 하는 브랜드 그림(IconCarrot, IconDaangnHouse 등)과 여러 색 세트는 쓰지 않습니다(SEED NOTICE).
 * - 화면에서는 이 목록의 이름으로 씁니다: <AppIcon name="calendar" />.
 *   새 아이콘이 필요하면 아래에 이름을 더하고, docs/design/foundation/icons.md 표에도 적습니다.
 *
 * 근거와 크기 규칙: docs/design/foundation/icons.md
 */
import {createElement, type ComponentType, type SVGProps} from 'react';
import {ExternalLink, Link} from 'lucide-react';
import {
  IconArrowClockwiseCircularFill,
  IconArrowClockwiseCircularLine,
  IconArrowLeftFill,
  IconArrowLeftLine,
  IconArrowUpBracketDownFill,
  IconArrowUpBracketDownLine,
  IconArrowUpFill,
  IconArrowUpLine,
  IconBellFill,
  IconBellLine,
  IconBookmarkFill,
  IconBookmarkLine,
  IconBusFrontsideFill,
  IconBusFrontsideLine,
  IconCalendarFill,
  IconCalendarLine,
  IconCarFill,
  IconCarLine,
  IconCheckmarkBallotboxFill,
  IconCheckmarkBallotboxLine,
  IconCheckmarkCalendarFill,
  IconCheckmarkCalendarLine,
  IconCheckmarkCircleFill,
  IconCheckmarkCircleLine,
  IconCheckmarkFill,
  IconCheckmarkLine,
  IconChevronDownFill,
  IconChevronDownLine,
  IconChevronLeftFill,
  IconChevronLeftLine,
  IconChevronRightFill,
  IconChevronRightLine,
  IconChevronRightSmallFill,
  IconChevronRightSmallLine,
  IconClockFill,
  IconClockLine,
  IconCrosshairFill,
  IconCrosshairLine,
  IconCrownFill,
  IconCrownLine,
  IconCupHeatwaveFill,
  IconCupHeatwaveLine,
  IconDot3HorizontalFill,
  IconDot3HorizontalLine,
  IconExclamationmarkCircleFill,
  IconExclamationmarkCircleLine,
  IconExclamationmarkTriangleFill,
  IconExclamationmarkTriangleLine,
  IconFigureWalkFill,
  IconFigureWalkLine,
  IconFlagFill,
  IconFlagLine,
  IconForkSpoonFill,
  IconForkSpoonLine,
  IconGearFill,
  IconGearLine,
  IconHeartFill,
  IconHeartLine,
  IconHorizline3VerticalFill,
  IconHorizline3VerticalLine,
  IconILowercaseSerifCircleFill,
  IconILowercaseSerifCircleLine,
  IconLocationpinFill,
  IconLocationpinLine,
  IconLockFill,
  IconLockLine,
  IconMagnifyingglassFill,
  IconMagnifyingglassLine,
  IconMapFill,
  IconMapLine,
  IconMetroFrontsideFill,
  IconMetroFrontsideLine,
  IconMinusFill,
  IconMinusLine,
  IconPaperclipFill,
  IconPaperclipLine,
  IconPaperplaneTiltedFill,
  IconPaperplaneTiltedLine,
  IconPencilFill,
  IconPencilLine,
  IconPeople3Fill,
  IconPeople3Line,
  IconPerson2Fill,
  IconPerson2Line,
  IconPersonPlusFill,
  IconPersonPlusLine,
  IconPhoneFill,
  IconPhoneLine,
  IconPlusFill,
  IconPlusLine,
  IconQuestionmarkCircleFill,
  IconQuestionmarkCircleLine,
  IconSlider2HorizontalFill,
  IconSlider2HorizontalLine,
  IconSparkle2Fill,
  IconSparkle2Line,
  IconSquare2StackedFill,
  IconSquare2StackedLine,
  IconStarFill,
  IconStarLine,
  IconThumbUpFill,
  IconThumbUpLine,
  IconTimerFill,
  IconTimerLine,
  IconTrashcanFill,
  IconTrashcanLine,
  IconVotingstampFill,
  IconVotingstampLine,
  IconWonFill,
  IconWonLine,
  IconXmarkFill,
  IconXmarkLine,
} from '@karrotmarket/react-monochrome-icon';

export type IconGlyph = ComponentType<SVGProps<SVGSVGElement>>;

/** 같은 뜻의 선 모양(line)과 채운 모양(fill)입니다. 채운 모양이 없으면 선 모양을 함께 씁니다. */
export type IconPair = {line: IconGlyph; fill: IconGlyph; source: 'seed' | 'lucide'};

const seed = (line: unknown, fill: unknown): IconPair => ({line: line as IconGlyph, fill: fill as IconGlyph, source: 'seed'});
// Lucide는 채운 모양이 없습니다. 선 굵기 2로 SEED 선 모양과 같은 굵기로 맞춥니다.
const lucide = (glyph: unknown): IconPair => {
  const Glyph = glyph as IconGlyph;
  const Stroked: IconGlyph = (props) => createElement(Glyph, {strokeWidth: 2, ...props});
  return {line: Stroked, fill: Stroked, source: 'lucide'};
};

export const appIcons = {
  // 이동과 닫기
  back: seed(IconChevronLeftLine, IconChevronLeftFill), // 헤더 뒤로 가기
  backArrow: seed(IconArrowLeftLine, IconArrowLeftFill), // 전체 화면을 닫고 돌아가기
  close: seed(IconXmarkLine, IconXmarkFill),
  menu: seed(IconHorizline3VerticalLine, IconHorizline3VerticalFill),
  more: seed(IconDot3HorizontalLine, IconDot3HorizontalFill),
  chevronRight: seed(IconChevronRightLine, IconChevronRightFill),
  chevronRightSmall: seed(IconChevronRightSmallLine, IconChevronRightSmallFill), // 목록 줄 끝의 약한 화살표
  chevronDown: seed(IconChevronDownLine, IconChevronDownFill),

  // 대화
  send: seed(IconPaperplaneTiltedLine, IconPaperplaneTiltedFill),
  sendUp: seed(IconArrowUpLine, IconArrowUpFill), // 둥근 보내기 버튼 안 위쪽 화살표
  attach: seed(IconPaperclipLine, IconPaperclipFill),
  ai: seed(IconSparkle2Line, IconSparkle2Fill), // AI가 만든 결과 표시 한 곳에만

  // 모임과 사람
  person2: seed(IconPerson2Line, IconPerson2Fill),
  people: seed(IconPeople3Line, IconPeople3Fill),
  invite: seed(IconPersonPlusLine, IconPersonPlusFill),
  host: seed(IconCrownLine, IconCrownFill), // 주최자

  // 장소와 지도
  pin: seed(IconLocationpinLine, IconLocationpinFill),
  map: seed(IconMapLine, IconMapFill),
  myLocation: seed(IconCrosshairLine, IconCrosshairFill),
  restaurant: seed(IconForkSpoonLine, IconForkSpoonFill),
  cafe: seed(IconCupHeatwaveLine, IconCupHeatwaveFill),
  star: seed(IconStarLine, IconStarFill),
  heart: seed(IconHeartLine, IconHeartFill),
  bookmark: seed(IconBookmarkLine, IconBookmarkFill),
  flag: seed(IconFlagLine, IconFlagFill),

  // 이동 수단
  subway: seed(IconMetroFrontsideLine, IconMetroFrontsideFill),
  bus: seed(IconBusFrontsideLine, IconBusFrontsideFill),
  walk: seed(IconFigureWalkLine, IconFigureWalkFill),
  car: seed(IconCarLine, IconCarFill),

  // 날짜, 시간, 돈
  calendar: seed(IconCalendarLine, IconCalendarFill),
  calendarDone: seed(IconCheckmarkCalendarLine, IconCheckmarkCalendarFill), // 날짜가 정해짐
  clock: seed(IconClockLine, IconClockFill),
  timer: seed(IconTimerLine, IconTimerFill),
  won: seed(IconWonLine, IconWonFill),

  // 투표와 확인
  vote: seed(IconCheckmarkBallotboxLine, IconCheckmarkBallotboxFill),
  voted: seed(IconVotingstampLine, IconVotingstampFill), // 투표를 마침
  check: seed(IconCheckmarkLine, IconCheckmarkFill),
  checkCircle: seed(IconCheckmarkCircleLine, IconCheckmarkCircleFill),
  thumbUp: seed(IconThumbUpLine, IconThumbUpFill),

  // 도구
  search: seed(IconMagnifyingglassLine, IconMagnifyingglassFill),
  filter: seed(IconSlider2HorizontalLine, IconSlider2HorizontalFill),
  edit: seed(IconPencilLine, IconPencilFill),
  delete: seed(IconTrashcanLine, IconTrashcanFill),
  copy: seed(IconSquare2StackedLine, IconSquare2StackedFill),
  share: seed(IconArrowUpBracketDownLine, IconArrowUpBracketDownFill), // iOS 모양 공유
  refresh: seed(IconArrowClockwiseCircularLine, IconArrowClockwiseCircularFill),
  plus: seed(IconPlusLine, IconPlusFill),
  minus: seed(IconMinusLine, IconMinusFill),
  phone: seed(IconPhoneLine, IconPhoneFill),
  bell: seed(IconBellLine, IconBellFill),
  settings: seed(IconGearLine, IconGearFill),
  lock: seed(IconLockLine, IconLockFill), // 나만 보기·다른 사람에게 안 보이는 조건
  link: lucide(Link),
  externalLink: lucide(ExternalLink),

  // 알림
  info: seed(IconILowercaseSerifCircleLine, IconILowercaseSerifCircleFill),
  help: seed(IconQuestionmarkCircleLine, IconQuestionmarkCircleFill),
  warning: seed(IconExclamationmarkTriangleLine, IconExclamationmarkTriangleFill),
  error: seed(IconExclamationmarkCircleLine, IconExclamationmarkCircleFill),
} satisfies Record<string, IconPair>;

export type AppIconName = keyof typeof appIcons;
