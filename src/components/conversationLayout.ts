import {createContext, type CSSProperties} from 'react';

// 대화가 옆으로 밀려나도 메뉴와 그 안에서 여는 기록은 화면 전체를 쓸 수 있게 둡니다.
export const DrawerHost = createContext<{
  target: HTMLElement | null;
  setOpen: (open: boolean) => void;
  /** 끄는 동안 본 화면이 손가락을 따라옵니다(왼쪽이 음수). null이면 손을 뗀 것입니다. */
  drag: (px: number | null) => void;
} | null>(null);

// 대화가 헤더 뒤로 지나가며 위로 갈수록 옅어져 하늘색에 녹습니다. 흐림은 ConversationSky.tsx의 HeaderFade가 맡습니다.
const fade = 'linear-gradient(to bottom, rgb(0 0 0 / 0), rgb(0 0 0 / 0.34) calc(var(--pa-chat-head) * 0.45), rgb(0 0 0 / 0.6) calc(var(--pa-chat-head) * 0.8), #000 var(--pa-chat-head))';
export const SCROLL_EDGE: CSSProperties = {maskImage: fade, WebkitMaskImage: fade, scrollPaddingBlockStart: 'var(--pa-chat-head)'};
