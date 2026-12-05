/**
 * Astryx 부품 안에 들어 있는 기본 아이콘(닫기, 화살표 등)을 Lucide 아이콘으로 바꾸는 목록입니다.
 * 이름 목록은 `npx astryx docs icons available-names`에서 볼 수 있습니다.
 * 화면에서 직접 쓰는 아이콘은 이 목록을 거치지 않고 `<Icon icon={MapPin} />`처럼 넣습니다.
 *
 * Astryx 테마 빌드 도구가 JSX를 읽지 못하므로, JSX 대신 createElement로 씁니다.
 */
import {createElement, type ComponentType} from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Calendar,
  Check,
  CheckCheck,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  CircleCheck,
  CircleX,
  Clock,
  Columns3,
  Copy,
  Ellipsis,
  ExternalLink,
  EyeOff,
  Funnel,
  GripVertical,
  Info,
  Menu,
  Mic,
  Search,
  Square,
  TriangleAlert,
  Upload,
  Wrench,
  X,
} from 'lucide-react';

const icon = (component: ComponentType) => createElement(component);

export const placeIcons = {
  close: icon(X),
  chevronDown: icon(ChevronDown),
  chevronLeft: icon(ChevronLeft),
  chevronRight: icon(ChevronRight),
  chevronsLeft: icon(ChevronsLeft),
  chevronsRight: icon(ChevronsRight),
  check: icon(Check),
  success: icon(CircleCheck),
  error: icon(CircleX),
  warning: icon(TriangleAlert),
  info: icon(Info),
  calendar: icon(Calendar),
  clock: icon(Clock),
  externalLink: icon(ExternalLink),
  menu: icon(Menu),
  moreHorizontal: icon(Ellipsis),
  search: icon(Search),
  upload: icon(Upload),
  arrowUp: icon(ArrowUp),
  arrowDown: icon(ArrowDown),
  arrowsUpDown: icon(ArrowUpDown),
  funnel: icon(Funnel),
  eyeSlash: icon(EyeOff),
  viewColumns: icon(Columns3),
  copy: icon(Copy),
  checkDouble: icon(CheckCheck),
  wrench: icon(Wrench),
  stop: icon(Square),
  microphone: icon(Mic),
  drag: icon(GripVertical),
};
