/**
 * 디자인 기반(토큰, 글자 역할, 아이콘, 리퀴드 글라스)을 한 화면에서 확인하는 개발용 페이지입니다.
 * - 열기: npm run dev 후 http://localhost:5173/foundation.html
 * - 찍기: node scripts/capture.mjs --url http://localhost:5173/foundation.html --out <파일>
 * 화면 작업을 하기 전에 여기서 값을 먼저 보고, 새 부품을 만들면 여기에 예시를 더합니다.
 */
import type {CSSProperties, ReactNode} from 'react';
import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import gugudang from '../../assets/places/gugudang.webp';
import {AppIcon} from '../AppIcon';
import {appIcons, type AppIconName} from '../icons';
import {GlassButtonGroup, GlassIconButton, LiquidGlass} from '../LiquidGlass';
import {glassSurfaceStyle} from '../glassStyle';

const PAGE: CSSProperties = {
  maxWidth: 402,
  marginInline: 'auto',
  paddingBlockEnd: 'var(--pa-space-screen-bottom)',
  backgroundColor: 'var(--color-background-body, #FFFFFF)',
  color: 'var(--color-text-primary)',
};

function Section({title, note, children}: {title: string; note?: string; children: ReactNode}) {
  return (
    <VStack gap={3} style={{paddingInline: 'var(--pa-space-gutter)', paddingBlockStart: 'var(--pa-space-section)'}}>
      <VStack gap={1}>
        <Text as="h2" weight="bold" style={{fontSize: 'var(--pa-text-subtitle-size)', lineHeight: 'var(--pa-text-subtitle-leading)'}}>
          {title}
        </Text>
        {note && (
          <Text color="secondary" style={{fontSize: 'var(--pa-text-body-size)', lineHeight: 'var(--pa-text-note-leading)'}}>
            {note}
          </Text>
        )}
      </VStack>
      {children}
    </VStack>
  );
}

const TEXT_ROLES: Array<{role: string; weight: 'bold' | 'semibold' | 'medium' | 'normal'; sample: string; use: string}> = [
  {role: 'display', weight: 'bold', sample: '사당에서 만나요', use: '결과·확정 화면 큰 제목 26/35'},
  {role: 'title', weight: 'bold', sample: '후보 3곳을 골랐어요', use: '화면 제목 20/27'},
  {role: 'subtitle', weight: 'bold', sample: '구구당 사당점', use: '시트·카드 제목 18/24'},
  {role: 'article', weight: 'normal', sample: '모두에게 가까운 곳으로 골랐어요.', use: '채팅·본문 16/24'},
  {role: 'label', weight: 'semibold', sample: '이 곳으로 투표하기', use: '버튼·목록 제목 16/22'},
  {role: 'body', weight: 'normal', sample: '사당역 4번 출구에서 걸어서 3분', use: '보조 설명 14/19(여러 줄은 22)'},
  {role: 'caption', weight: 'medium', sample: '4명 중 3명 투표', use: '메타 정보 13/18'},
  {role: 'micro', weight: 'bold', sample: '1순위', use: '칩·배지 12/16'},
];

const SPACES: Array<{token: string; px: string; use: string}> = [
  {token: '--pa-space-tight', px: '2', use: '제목과 붙은 보조 줄'},
  {token: '--pa-space-between-text', px: '6', use: '글 줄 사이'},
  {token: '--pa-space-between-chips', px: '8', use: '칩 사이'},
  {token: '--pa-space-component', px: '12', use: '부품 안 기본'},
  {token: '--pa-space-gutter', px: '16', use: '화면 좌우 여백'},
  {token: '--pa-space-block', px: '20', use: '덩어리 사이'},
  {token: '--pa-space-section', px: '32', use: '구역 사이'},
  {token: '--pa-space-screen-bottom', px: '56', use: '화면 맨 아래'},
];

function TypeRoles() {
  return (
    <VStack gap={4}>
      {TEXT_ROLES.map(({role, weight, sample, use}) => (
        <VStack key={role} gap={0.5}>
          <Text
            weight={weight}
            style={{fontSize: `var(--pa-text-${role}-size)`, lineHeight: `var(--pa-text-${role}-leading)`}}
          >
            {sample}
          </Text>
          <Text color="secondary" style={{fontSize: 'var(--pa-text-micro-size)', lineHeight: 'var(--pa-text-micro-leading)'}}>
            {role} · {use}
          </Text>
        </VStack>
      ))}
    </VStack>
  );
}

function Spaces() {
  return (
    <VStack gap={2}>
      {SPACES.map(({token, px, use}) => (
        <HStack key={token} gap={3} vAlign="center">
          <HStack style={{width: 56, flexShrink: 0}}>
            <VStack style={{width: `var(${token})`, height: 12, borderRadius: 2, backgroundColor: 'var(--color-accent, #006CFF)'}} />
          </HStack>
          <Text style={{fontSize: 'var(--pa-text-body-size)', lineHeight: 'var(--pa-text-body-leading)'}}>
            {px} · {use}
          </Text>
        </HStack>
      ))}
    </VStack>
  );
}

const ICON_NAMES = Object.keys(appIcons) as AppIconName[];

function IconGrid() {
  return (
    <HStack gap={0} style={{flexWrap: 'wrap', rowGap: 12}}>
      {ICON_NAMES.map((name) => (
        <VStack key={name} gap={1} hAlign="center" style={{width: '20%'}}>
          <HStack gap={2} vAlign="center">
            <AppIcon name={name} size="lg" />
            <AppIcon name={name} size="sm" tone="secondary" />
          </HStack>
          <Text color="secondary" style={{fontSize: 10, lineHeight: '14px'}}>
            {name}
          </Text>
        </VStack>
      ))}
    </HStack>
  );
}

/** 사진·지도 위처럼 바탕이 복잡할 때 글라스가 어떻게 보이는지 확인합니다. */
function PhotoScene() {
  return (
    <VStack
      style={{
        position: 'relative',
        height: 420,
        borderRadius: 'var(--radius-page, 16px)',
        overflow: 'hidden',
        backgroundImage: `url(${gugudang})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* 머리: 막대 바탕 없이 둥근 유리 버튼만 둡니다. */}
      <HStack vAlign="center" style={{position: 'absolute', insetInline: 12, top: 12, justifyContent: 'space-between'}}>
        <GlassIconButton icon="back" label="뒤로 가기" />
        <HStack gap={2}>
          <GlassIconButton icon="share" label="공유하기" />
          <GlassIconButton icon="bookmark" label="저장하기" isPressed />
        </HStack>
      </HStack>
      {/* 지도 조작: 버튼 여러 개를 유리 하나로 묶습니다. */}
      <VStack style={{position: 'absolute', right: 12, top: 140}}>
        <GlassButtonGroup
          label="지도 조작"
          items={[
            {icon: 'plus', label: '지도 확대'},
            {icon: 'minus', label: '지도 축소'},
            {icon: 'myLocation', label: '내 위치'},
          ]}
        />
      </VStack>
      {/* 사진 위 정보 알약 */}
      <VStack style={{position: 'absolute', left: 12, top: 152}}>
        <LiquidGlass tone="regular" isRow gap={1.5} paddingInline={3} vAlign="center" height={32}>
          <AppIcon name="subway" size="sm" tone="accent" />
          <Text weight="semibold" style={{fontSize: 'var(--pa-text-caption-size)', lineHeight: 'var(--pa-text-caption-leading)'}}>
            사당역 4번 출구 3분
          </Text>
        </LiquidGlass>
      </VStack>
      {/* 아래 CTA 자리: 유리 위에 꽉 찬 파랑 버튼 하나 */}
      <VStack style={{position: 'absolute', insetInline: 12, bottom: 12}}>
        <LiquidGlass tone="strong" shape="card" elevation="floating" padding={3} gap={3}>
          <HStack vAlign="center" gap={2}>
            <VStack gap={0.5} style={{flex: 1, minWidth: 0}}>
              <Text weight="bold" style={{fontSize: 'var(--pa-text-subtitle-size)', lineHeight: 'var(--pa-text-subtitle-leading)'}}>
                구구당 사당점
              </Text>
              <Text color="secondary" style={{fontSize: 'var(--pa-text-body-size)', lineHeight: 'var(--pa-text-body-leading)'}}>
                4명 모두 30분 안에 와요
              </Text>
            </VStack>
            <AppIcon name="chevronRight" size="md" tone="secondary" />
          </HStack>
          <HStack
            as="span"
            hAlign="center"
            vAlign="center"
            style={{
              height: 52,
              borderRadius: 14,
              backgroundColor: 'var(--color-accent, #006CFF)',
              color: '#FFFFFF',
              fontWeight: 700,
              fontSize: 'var(--pa-text-label-size)',
            }}
          >
            이 곳으로 투표하기
          </HStack>
        </LiquidGlass>
      </VStack>
    </VStack>
  );
}

const BUBBLES: Array<{mine: boolean; text: string}> = [
  {mine: false, text: '모두에게 가까운 지역으로 사당과 강남을 골랐어요. 어디가 더 좋으세요?'},
  {mine: true, text: '사당이 좋아요. 저녁 7시 이후로요'},
  {mine: false, text: '사당역 근처에서 4명이 앉을 수 있는 곳 3곳을 찾았어요.'},
  {mine: true, text: '조용한 곳이면 좋겠어요'},
];

/** 흰 채팅 위에서 입력창 유리가 글자를 가리지 않는지 봅니다. */
function ChatScene() {
  return (
    <VStack
      style={{
        position: 'relative',
        height: 360,
        borderRadius: 'var(--radius-page, 16px)',
        overflow: 'hidden',
        border: '1px solid rgba(0,0,0,0.06)',
        backgroundColor: '#FFFFFF',
      }}
    >
      <VStack gap={2} style={{padding: 12, paddingBlockEnd: 80}}>
        {BUBBLES.map((bubble, index) => (
          <HStack key={index} hAlign={bubble.mine ? 'end' : 'start'}>
            <Text
              style={{
                maxWidth: '78%',
                padding: '10px 14px',
                borderRadius: 18,
                fontSize: 'var(--pa-text-article-size)',
                lineHeight: 'var(--pa-text-article-leading)',
                backgroundColor: bubble.mine ? 'var(--color-accent, #006CFF)' : '#F2F4F6',
                color: bubble.mine ? '#FFFFFF' : 'inherit',
              }}
            >
              {bubble.text}
            </Text>
          </HStack>
        ))}
      </VStack>
      <HStack gap={2} vAlign="center" style={{position: 'absolute', insetInline: 12, bottom: 12}}>
        <LiquidGlass tone="regular" isRow vAlign="center" paddingInline={4} height={48} style={{flex: 1}}>
          <Text color="secondary" style={{fontSize: 'var(--pa-text-article-size)'}}>
            메시지를 입력하세요
          </Text>
        </LiquidGlass>
        <HStack
          as="span"
          hAlign="center"
          vAlign="center"
          style={{width: 48, height: 48, borderRadius: '50%', backgroundColor: 'var(--color-accent, #006CFF)', color: '#FFFFFF'}}
        >
          <AppIcon name="sendUp" size="lg" tone="onAccent" />
        </HStack>
      </HStack>
    </VStack>
  );
}

/** 바탕별로 같은 유리를 놓아 봅니다. 마지막 칸은 '투명도 줄이기'를 켠 사용자에게 보이는 불투명 대체입니다. */
function Backdrops() {
  const backs: Array<{name: string; style: CSSProperties}> = [
    {name: '흰 바탕', style: {backgroundColor: '#FFFFFF', border: '1px solid rgba(0,0,0,0.06)'}},
    {name: '회색 바탕', style: {backgroundColor: '#F2F4F6'}},
    {name: '사진', style: {backgroundImage: `url(${gugudang})`, backgroundSize: 'cover', backgroundPosition: 'center'}},
  ];
  return (
    <VStack gap={2}>
      {backs.map(({name, style}) => (
        <HStack key={name} gap={2} vAlign="center" style={{padding: 12, borderRadius: 16, ...style}}>
          <GlassIconButton icon="close" label="닫기" />
          <GlassIconButton icon="close" label="닫기(투명)" tone="clear" />
          <LiquidGlass tone="regular" isRow vAlign="center" paddingInline={3} height={36}>
            <Text weight="semibold" style={{fontSize: 'var(--pa-text-body-size)'}}>
              {name}
            </Text>
          </LiquidGlass>
        </HStack>
      ))}
      <HStack
        gap={2}
        vAlign="center"
        style={{padding: 12, borderRadius: 16, backgroundImage: `url(${gugudang})`, backgroundSize: 'cover', backgroundPosition: 'center'}}
      >
        <HStack vAlign="center" style={{...glassSurfaceStyle({tone: 'regular', shape: 'pill'}, true), height: 36, paddingInline: 12}}>
          <Text weight="semibold" style={{fontSize: 'var(--pa-text-body-size)'}}>
            투명도 줄이기를 켠 경우
          </Text>
        </HStack>
      </HStack>
    </VStack>
  );
}

export function FoundationShowcase() {
  return (
    <VStack style={PAGE}>
      <Section title="리퀴드 글라스: 사진 위" note="떠 있는 조작에만 씁니다. 버튼 글자와 파랑은 유리가 아니라 꽉 찬 색으로 둡니다.">
        <PhotoScene />
      </Section>
      <Section title="리퀴드 글라스: 채팅 입력" note="입력창만 유리, 보내기는 꽉 찬 파랑입니다. 아래로 스크롤된 글이 비쳐도 읽혀야 합니다.">
        <ChatScene />
      </Section>
      <Section title="바탕별 유리" note="같은 유리가 흰 바탕, 회색, 사진에서 어떻게 보이는지 봅니다.">
        <Backdrops />
      </Section>
      <Section title="글자 역할" note="--pa-text-<역할>-size / -leading">
        <TypeRoles />
      </Section>
      <Section title="간격" note="--pa-space-*">
        <Spaces />
      </Section>
      <Section title="아이콘" note="왼쪽 24 선(Line), 오른쪽 16 채움(Fill). SEED 아이콘, 링크 두 개만 Lucide.">
        <IconGrid />
      </Section>
    </VStack>
  );
}
