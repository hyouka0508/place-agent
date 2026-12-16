import {createContext, type CSSProperties} from 'react';

// 대화가 옆으로 밀려나도 메뉴와 그 안에서 여는 기록은 화면 전체를 쓸 수 있게 둡니다.
export const DrawerHost = createContext<{
  target: HTMLElement | null;
  setOpen: (open: boolean) => void;
} | null>(null);

// 처음 30px은 헤더 아래에 겹쳐 있습니다. 이 구간에서만 내용이 점차 흐려집니다.
const fade = 'linear-gradient(to bottom, transparent, #000 var(--pa-scroll-overlap))';
export const SCROLL_EDGE: CSSProperties = {maskImage: fade, WebkitMaskImage: fade};
