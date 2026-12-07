/**
 * 화면 위쪽 헤더입니다. 피그마 Header 컴포넌트(681:1106)와 같은 모양입니다.
 *
 * - 왼쪽에 흰 원형 메뉴 버튼이 있고, 가운데에 캐릭터와 이름표가 있습니다.
 * - 화면 맨 위에서 --pa-header-top(8과 휴대폰 안전 영역)만큼 띄웁니다. 붙어 있으면 버튼과 캐릭터 위쪽이 잘려 보입니다.
 * - 캐릭터와 이름표는 헤더 아래로 넘쳐 있습니다. 그래서 대화는 위에서 --pa-chat-top(113px + 위 여백)부터 시작합니다.
 * - 헤더는 대화 위에 겹쳐 놓습니다. 대화를 위로 올리면 헤더의 흰 그러데이션과 흐림 층 아래로 지나갑니다.
 *   흐림 층은 입력창 뒤의 층(Astryx ChatLayout)과 같은 모양을 위아래로 뒤집은 것입니다(2026-12-07 팀 요청).
 *   버튼만 누를 수 있고, 나머지 부분은 아래 대화를 누를 수 있게 비워 둡니다.
 * - 피그마의 상태 표시줄(9:41, 신호, 와이파이, 배터리)은 그리지 않습니다. 휴대폰에는 휴대폰의 상태 표시줄이 있고,
 *   데스크톱에서는 화면 틀이 브라우저에 꽉 차서 휴대폰 모양이 아니기 때문입니다(2026-12-05 팀 요청).
 *
 * 겹쳐 놓기 위한 위치 값은 인라인 스타일로 넣었습니다. Astryx에는 겹치는 헤더를 만드는 부품이 없습니다.
 * 이 부품을 쓰는 화면의 바깥 틀은 position: relative여야 합니다(src/App.tsx).
 */
import type {CSSProperties, ReactNode} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {HStack} from '@astryxdesign/core/HStack';
import {Icon} from '@astryxdesign/core/Icon';
import {VStack} from '@astryxdesign/core/Stack';
import {Token} from '@astryxdesign/core/Token';
import {Menu} from 'lucide-react';
import type {MascotState} from '../assets';
import Mascot from './Mascot';

const HEADER: CSSProperties = {
  position: 'absolute',
  insetBlockStart: 0,
  insetInline: 0,
  zIndex: 1,
  paddingBlockStart: 'var(--pa-header-top)',
  backgroundImage: 'var(--pa-header-gradient)',
  pointerEvents: 'none',
};

// 헤더 뒤 흐림 층: 뒤의 대화를 흐리게 하고, 아래쪽 36px에서 서서히 사라집니다. 값은 팀 테마의 --pa-header-fog-*에 있습니다.
const FOG: CSSProperties = {
  position: 'absolute',
  insetBlockStart: 0,
  insetInline: 0,
  height: 'var(--pa-header-fog-height)',
  backdropFilter: 'var(--pa-header-fog-blur)',
  WebkitBackdropFilter: 'var(--pa-header-fog-blur)',
  maskImage: 'var(--pa-header-fog-mask)',
  WebkitMaskImage: 'var(--pa-header-fog-mask)',
};

const TITLE_BAR: CSSProperties = {position: 'relative'};

const CLICKABLE: CSSProperties = {pointerEvents: 'auto'};

// 피그마에서는 캐릭터와 이름표 묶음 전체에 그림자가 한 겹 더 있습니다.
const CENTER: CSSProperties = {
  position: 'absolute',
  insetBlockStart: 0,
  insetInlineStart: '50%',
  transform: 'translateX(-50%)',
  filter: 'drop-shadow(var(--pa-shadow-tag))',
};

type AppHeaderProps = {
  /** 캐릭터 상태입니다. */
  mascotState?: MascotState;
  /** 캐릭터 이름표에 쓰는 글입니다. */
  name?: string;
  /** 왼쪽 메뉴 버튼을 보여 줄지 정합니다. */
  hasMenuButton?: boolean;
  onMenuClick?: () => void;
  /** 오른쪽에 둘 버튼입니다. 피그마에서는 기본으로 숨겨져 있습니다. */
  endButton?: ReactNode;
};

export default function AppHeader({
  mascotState = 'Default',
  name = '그린이',
  hasMenuButton = true,
  onMenuClick,
  endButton,
}: AppHeaderProps) {
  return (
    <VStack as="header" style={HEADER}>
      <VStack style={FOG} aria-hidden />
      <HStack
        height="var(--pa-header-button-size)"
        paddingInline={4}
        hAlign="between"
        vAlign="start"
        style={TITLE_BAR}>
        <HStack style={CLICKABLE}>
          {hasMenuButton && (
            <Button
              variant="float"
              isIconOnly
              label="메뉴"
              icon={<Icon icon={Menu} size="lg" />}
              onClick={onMenuClick}
            />
          )}
        </HStack>
        <HStack style={CLICKABLE}>{endButton}</HStack>
        <VStack hAlign="center" gap={2} style={CENTER}>
          <Mascot state={mascotState} />
          <Token label={name} color="tag" size="lg" />
        </VStack>
      </HStack>
    </VStack>
  );
}
