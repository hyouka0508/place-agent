/**
 * 온보딩 화면(A02~A04-2)이 함께 쓰는 틀과, 2판 연결·조건 화면이 쓰는 자료와 부품입니다.
 *
 * - OnboardingFrame: 위에서부터 상태 표시줄, 뒤로 가기 줄, 내용(위아래로 넘기기), 아래 고정 버튼 순서입니다.
 * - StepBar: 진행 막대(높이 4, 회색 바탕에 파란 막대)입니다. 단계마다 total분의 1씩 찹니다(2판 온보딩은 연결 1/2, 조건 2/2).
 * - OnboardingTitle: 제목 24 Bold와 설명 14 회색입니다.
 *
 * - ServiceIcon, CiteChip: 2판 네이버 연동 한 화면(R5 CONNECT-SPEC)의 아이콘과 근거 칩입니다. 글은 assets/services/naverServices.ts에 있습니다.
 * - ConditionForm, ConditionPreview: 2판 조건 입력(출발지 → 이동수단 → 예산 → 먹고 싶은 것 → 빼고 싶은 것, 앞일수록 크게)과
 *   보내기 전 확인 시트의 내용입니다. 대화의 조건 카드(C2)도 같은 부품을 쓸 수 있게 여기에 둡니다. 초안 함수는 assets/onboarding/conditionDraft.ts에 있습니다.
 *
 * 내용 칸이 남은 높이를 채우고 넘치면 위아래로 넘기도록 인라인 스타일을 넣었습니다.
 * Astryx Stack에는 넘기기를 정하는 속성이 없습니다.
 */
import type {CSSProperties, ReactNode} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Divider} from '@astryxdesign/core/Divider';
import {Grid} from '@astryxdesign/core/Grid';
import {HStack} from '@astryxdesign/core/HStack';
import {Icon} from '@astryxdesign/core/Icon';
import {Popover} from '@astryxdesign/core/Popover';
import {SelectableCard} from '@astryxdesign/core/SelectableCard';
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {Token} from '@astryxdesign/core/Token';
import {Car, ChevronLeft, Eye, EyeOff, MapPin, TrainFront} from 'lucide-react';
import {naverServiceIcons} from '../assets';
import {
  HIDEABLE_CONDITIONS,
  changeDraft,
  conditionText,
  toggleHidden,
  type ConditionDraft,
} from '../assets/onboarding/conditionDraft';
import {SERVICE_BY_ID, isServiceId, type ServiceId} from '../assets/services/naverServices';
import {AVOID_OPTIONS, BUDGET_OPTIONS, CONDITION_LABEL, CONDITION_SOURCES, FOOD_OPTIONS, TRANSPORT_LABEL, type ConditionKey} from '../shared/people';
import {HOST_ORIGINS, ORIGINS} from '../shared/v2/travel';
import {ChoiceChips} from './chips';
import {Pressable} from './Pressable';

const SCROLL: CSSProperties = {flex: '1 1 0', minHeight: 0, overflowY: 'auto'};
const TRACK: CSSProperties = {
  height: '4px',
  borderRadius: '2px',
  backgroundColor: 'var(--color-border-emphasized)',
  overflow: 'hidden',
};

type OnboardingFrameProps = {
  /** 뒤로 가기를 누르면 부릅니다. 없으면 버튼을 숨깁니다. */
  onBack?: () => void;
  /** 오른쪽 위의 단계 글입니다. 예: 1 / 2 */
  step?: number;
  /** 전체 단계 수입니다. 사전설문 화면은 3, 2판 온보딩은 2입니다. */
  total?: number;
  section?: string;
  children: ReactNode;
  /** 아래에 고정할 버튼입니다(높이 52). */
  footer: ReactNode;
};

export function OnboardingFrame({onBack, step, total = 3, section, children, footer}: OnboardingFrameProps) {
  return (
    <VStack height="100%">
      <HStack height={52} paddingInline={4} hAlign="between" vAlign="center">
        {onBack ? (
          <Button
            variant="ghost"
            isIconOnly
            label="뒤로 가기"
            icon={<Icon icon={ChevronLeft} size="lg" />}
            onClick={onBack}
          />
        ) : (
          section ? <Text weight="bold" color="accent">{section}</Text> : <HStack />
        )}
        {step !== undefined && (
          <Text weight="bold" color="secondary">
            {step} / {total}
          </Text>
        )}
      </HStack>
      {step !== undefined && <StepBar step={step} total={total} />}
      <VStack style={SCROLL}>{children}</VStack>
      <VStack paddingInline={4} paddingBlockStart={3} style={{flexShrink: 0, paddingBlockEnd: 'max(var(--spacing-2), env(safe-area-inset-bottom))'}}>
        {footer}
      </VStack>
    </VStack>
  );
}

export function StepBar({step, total = 3}: {step: number; total?: number}) {
  const fill: CSSProperties = {
    width: `${(step / total) * 100}%`,
    height: '100%',
    borderRadius: '2px',
    backgroundColor: 'var(--pa-color-selected-border)',
  };
  return (
    <VStack paddingInline={4} paddingBlock={2}>
      <HStack style={TRACK} role="progressbar" aria-valuenow={step} aria-valuemin={0} aria-valuemax={total} aria-label="온보딩 단계">
        <HStack style={fill} />
      </HStack>
    </VStack>
  );
}

/** 한국어 제목이 낱말 가운데서 줄이 바뀌지 않게 합니다(예: '빨라/져요'). */
const KEEP_WORDS: CSSProperties = {wordBreak: 'keep-all'};

export function OnboardingTitle({title, description}: {title: string; description?: string}) {
  return (
    <VStack gap={1.5} paddingInline={4} paddingBlock={5}>
      <Text as="h1" size="2xl" weight="bold" style={KEEP_WORDS}>
        {title}
      </Text>
      {description && <Text color="secondary" style={KEEP_WORDS}>{description}</Text>}
    </VStack>
  );
}

/**
 * 서비스 아이콘입니다. 그림마다 모양이 달라서(타일형·글자형) 모두 같은 크기의 회색 둥근 사각 받침에 담고,
 * 그림은 받침의 5/8 크기로 가운데에 둡니다. tile을 끄면 받침 없이 그림만(근거 칩 안 14) 그립니다.
 */
export function ServiceIcon({id, size = 32, isOff = false, tile = true}: {id: ServiceId; size?: number; isOff?: boolean; tile?: boolean}) {
  const inner = tile ? Math.round((size * 5) / 8) : size;
  const img = <img src={naverServiceIcons[id]} alt="" width={inner} height={inner} style={ICON_IMAGE} />;
  if (!tile) return <HStack style={{...ICON_PLAIN, opacity: isOff ? 0.4 : 1}}>{img}</HStack>;
  return (
    <HStack hAlign="center" vAlign="center" style={{...ICON_TILE, width: size, height: size, opacity: isOff ? 0.4 : 1}}>
      {img}
    </HStack>
  );
}
const ICON_IMAGE: CSSProperties = {display: 'block', objectFit: 'contain'};
const ICON_PLAIN: CSSProperties = {flexShrink: 0};
const ICON_TILE: CSSProperties = {flexShrink: 0, borderRadius: 'var(--radius-inner)', backgroundColor: 'var(--pa-service-tile-bg)'};

/** 근거 칩과 출처 칩이 여는 작은 창의 너비입니다. 두 곳이 같이 바뀌도록 하나로 둡니다. */
const POPOVER_WIDTH = 260;
/** 근거 칩은 테마 Token(color:source, 높이 22, 12 Medium)으로 그리고, 누르는 자리만 Pressable이 맡습니다. */
const CITE_PRESS: CSSProperties = {borderRadius: 'var(--pa-radius-full)', flexShrink: 0};

type CiteChipProps = {
  service: ServiceId;
  /** 그 서비스를 켜 두었는지입니다. 꺼 두었으면 점선 칩과 '꺼 두셨어요' 미리보기를 보여 줍니다. */
  isOn: boolean;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  /** 미리보기 아래 버튼입니다. 켜져 있으면 '가져오는 것 보기', 꺼져 있으면 '다시 켜기'입니다. */
  onAction: () => void;
};

/** 그린이 답의 문장 뒤에 붙는 근거 칩입니다. 누르면 그 서비스의 예시 기록을 작은 창으로 보여 줍니다. */
export function CiteChip({service, isOn, isOpen, onOpenChange, onAction}: CiteChipProps) {
  const info = SERVICE_BY_ID[service];
  const content = (
    <VStack gap={2}>
      <HStack gap={2} vAlign="center">
        <ServiceIcon id={service} size={24} />
        <Text size="sm" weight="bold">
          {info.name}
        </Text>
      </HStack>
      <VStack gap={0.5}>
        <Text weight="bold">{isOn ? info.example.title : '꺼 두셨어요'}</Text>
        <Text size="sm" color="secondary">
          {isOn ? info.example.detail : '이 부분은 직접 고르시게 돼요.'}
        </Text>
      </VStack>
      <HStack>
        <Button variant="ghost" size="sm" label={isOn ? '가져오는 것 보기' : '다시 켜기'} onClick={onAction} />
      </HStack>
    </VStack>
  );
  return (
    <Popover isOpen={isOpen} onOpenChange={onOpenChange} content={content} width={POPOVER_WIDTH} label={`${info.name} 기록`} hasAutoFocus={false}>
      <HStack aria-label={`${info.name} 근거 보기`} style={CITE_PRESS}>
        <Token label={info.short} size="md" color={isOn ? 'source' : 'sourceOff'} icon={<ServiceIcon id={service} size={14} tile={false} isOff={!isOn} />} />
      </HStack>
    </Popover>
  );
}

/* ---------- 2판 조건 입력: 출발지 → 이동수단 → 예산 → 먹고 싶은 것 → 빼고 싶은 것 ---------- */

/**
 * 앞 칸일수록 크게(DECISIONS-V2): 제목 크기는 모두 16으로 같게 두고(TOKEN-CHECK §2 '제목 위계는 두 단계까지', S1),
 * 고르는 칸의 크기와 자리로 위계를 줍니다. 출발지와 이동수단은 큰 카드(52), 예산은 칩, 먹고 싶은 것·빼고 싶은 것은
 * '안 골라도 돼요' 묶음 안의 칩입니다. 꼭 골라야 하는 칸과 아닌 칸 사이는 구분선으로 나눕니다.
 */
/** 공개 여부 토글입니다. 구역 제목보다 눈에 덜 띄게 회색 작은 글로 두고, 누르는 자리는 36으로 넉넉히 둡니다. */
const VISIBILITY_TOGGLE: CSSProperties = {minHeight: 'var(--pa-button-sm-height)', paddingInline: 'var(--spacing-1)'};

type ConditionSectionProps = {
  conditionKey: ConditionKey;
  hint: string;
  draft: ConditionDraft;
  services: readonly string[];
  onToggleHidden?: () => void;
  onSourceOpen?: (key: ConditionKey) => void;
  children: ReactNode;
};

function ConditionSection({conditionKey, hint, draft, services, onToggleHidden, onSourceOpen, children}: ConditionSectionProps) {
  const isHidden = draft.hidden.includes(conditionKey);
  const canHide = onToggleHidden && HIDEABLE_CONDITIONS.includes(conditionKey);
  return (
    <VStack gap={3} paddingInline={4} paddingBlock={4}>
      <HStack gap={2} vAlign="center" hAlign="between">
        <Text as="h2" size="lg" weight="bold">
          {CONDITION_LABEL[conditionKey]}
        </Text>
        {canHide && (
          <Pressable isRow gap={1} vAlign="center" isPressed={isHidden} onClick={onToggleHidden} style={VISIBILITY_TOGGLE}>
            <Icon icon={isHidden ? EyeOff : Eye} size="sm" color="secondary" />
            <Text size="sm" weight="medium" color="secondary">
              {isHidden ? '나만 봐요' : '모두에게 보여요'}
            </Text>
          </Pressable>
        )}
      </HStack>
      <HStack gap={2} vAlign="center" wrap="wrap">
        <Text size="sm" color="secondary">
          {isHidden ? `${hint} · 친구에게는 후보마다 '가능·어려움'만 가요` : hint}
        </Text>
        <SourceTag conditionKey={conditionKey} draft={draft} services={services} onOpen={onSourceOpen} />
      </HStack>
      {children}
    </VStack>
  );
}

/** 채워 둔 칸의 출처 칩입니다. 바꾸면 '직접 고름'이 됩니다. */
export function SourceTag({conditionKey, draft, services, onOpen}: {conditionKey: ConditionKey; draft: ConditionDraft; services: readonly string[]; onOpen?: (key: ConditionKey) => void}) {
  if (!draft.from.includes(conditionKey)) return null;
  if (draft.edited.includes(conditionKey)) {
    return (
      <Text size="sm" weight="medium" color="secondary">
        직접 고름
      </Text>
    );
  }
  const sources = CONDITION_SOURCES[conditionKey].services.filter((id): id is ServiceId => isServiceId(id) && services.includes(id));
  const content = (
    <VStack gap={2}>
      <Text size="sm" weight="bold">
        연결한 기록으로 채웠어요
      </Text>
      {sources.map((id) => (
        <HStack key={id} gap={2} vAlign="start">
          <ServiceIcon id={id} size={24} />
          <VStack gap={0.5}>
            <Text size="sm" weight="bold">
              {SERVICE_BY_ID[id].example.title}
            </Text>
            <Text size="sm" color="secondary">
              {SERVICE_BY_ID[id].name}
            </Text>
          </VStack>
        </HStack>
      ))}
      <Text size="sm" color="secondary">
        다르면 바로 바꾸시면 돼요.
      </Text>
    </VStack>
  );
  return (
    <Popover content={content} width={POPOVER_WIDTH} label={`${CONDITION_LABEL[conditionKey]} 출처`} hasAutoFocus={false} onOpenChange={(open) => open && onOpen?.(conditionKey)}>
      <HStack aria-label={`${CONDITION_LABEL[conditionKey]}을 채운 기록 보기`} style={CITE_PRESS}>
        <Token
          label={sources.length > 3 ? '외 ' + (sources.length - 3) + '개' : ''}
          size="md"
          color="source"
          icon={
            <HStack gap={0.5} vAlign="center">
              {sources.slice(0, 3).map((id) => (
                <ServiceIcon key={id} id={id} size={14} tile={false} />
              ))}
            </HStack>
          }
        />
      </HStack>
    </Popover>
  );
}

const BIG_CHOICE: CSSProperties = {minHeight: 'var(--pa-button-lg-height)'};

type ConditionFormProps = {
  draft: ConditionDraft;
  /** 한 칸을 바꾸면 새 초안과 바꾼 칸을 알려 줍니다. */
  onChange: (next: ConditionDraft, key: ConditionKey) => void;
  /** 연결한 서비스입니다. 출처 칩에 씁니다. */
  services: readonly string[];
  /** 숨김을 바꾸면 알려 줍니다. 없으면 숨김 버튼을 보여 주지 않습니다. */
  onToggleHidden?: (next: ConditionDraft, key: ConditionKey) => void;
  onSourceOpen?: (key: ConditionKey) => void;
};

/**
 * 조건 다섯 칸입니다. 순서와 크기는 출발지(가장 큼) → 이동수단 → 예산 → 먹고 싶은 것 → 빼고 싶은 것(가장 작음)입니다.
 * 출발지는 시나리오의 6곳(HOST_ORIGINS, R2 travel.json과 같음) 중에서 고르고, 미리 고르지 않습니다.
 */
export function ConditionForm({draft, onChange, services, onToggleHidden, onSourceOpen}: ConditionFormProps) {
  const set = (key: ConditionKey, patch: Partial<ConditionDraft>) => onChange(changeDraft(draft, key, patch), key);
  const hide = onToggleHidden ? (key: ConditionKey) => () => onToggleHidden(toggleHidden(draft, key), key) : () => undefined;
  const common = {draft, services, onSourceOpen};
  return (
    <VStack>
      <ConditionSection conditionKey="start" hint="어디서 출발하세요? 한 곳만 골라요" {...common}>
        <Grid columns={2} gap={2}>
          {HOST_ORIGINS.map((id) => {
            const isSelected = draft.start === id;
            return (
              <SelectableCard key={id} label={ORIGINS[id].name} isSelected={isSelected} onChange={() => !isSelected && set('start', {start: id})} padding={0} width="100%">
                <HStack gap={2} vAlign="center" paddingInline={4} style={BIG_CHOICE}>
                  <Icon icon={MapPin} size="sm" color={isSelected ? 'accent' : 'secondary'} />
                  <Text size="lg" weight="bold" color={isSelected ? 'accent' : 'primary'}>
                    {ORIGINS[id].name}
                  </Text>
                </HStack>
              </SelectableCard>
            );
          })}
        </Grid>
      </ConditionSection>
      <ConditionSection conditionKey="transport" hint="주로 타고 갈 수단을 골라요" {...common}>
        <Grid columns={2} gap={2}>
          {(['transit', 'car'] as const).map((mode) => {
            const isSelected = draft.transport === mode;
            return (
              <SelectableCard key={mode} label={TRANSPORT_LABEL[mode]} isSelected={isSelected} onChange={() => !isSelected && set('transport', {transport: mode})} padding={0} width="100%">
                <HStack gap={2} vAlign="center" paddingInline={4} style={BIG_CHOICE}>
                  <Icon icon={mode === 'transit' ? TrainFront : Car} size="sm" color={isSelected ? 'accent' : 'secondary'} />
                  <VStack>
                    <Text weight="bold" color={isSelected ? 'accent' : 'primary'}>
                      {TRANSPORT_LABEL[mode]}
                    </Text>
                    <Text size="sm" color="secondary">
                      {mode === 'transit' ? '지하철·버스' : '직접 운전'}
                    </Text>
                  </VStack>
                </HStack>
              </SelectableCard>
            );
          })}
        </Grid>
      </ConditionSection>
      <ConditionSection conditionKey="budget" hint="1인 기준 · 하나만 골라요" onToggleHidden={hide('budget')} {...common}>
        <ChoiceChips
          label={CONDITION_LABEL.budget}
          type="single"
          options={BUDGET_OPTIONS.map((value) => ({value, label: value}))}
          value={draft.budget}
          onChange={(value) => value && set('budget', {budget: value})}
        />
      </ConditionSection>
      <Divider />
      <VStack gap={1} paddingInline={4} paddingBlockStart={5}>
        <Text size="sm" weight="bold" color="secondary">
          더 알려 주시면 좋아요
        </Text>
        <Text size="sm" color="secondary">
          안 골라도 돼요. 고르면 후보를 고를 때 함께 봐요.
        </Text>
      </VStack>
      <ConditionSection conditionKey="foods" hint="여러 개 고를 수 있어요" onToggleHidden={hide('foods')} {...common}>
        <ChoiceChips
          label={CONDITION_LABEL.foods}
          type="multiple"
          options={FOOD_OPTIONS.map((value) => ({value, label: value}))}
          value={draft.foods}
          onChange={(foods) => set('foods', {foods})}
        />
      </ConditionSection>
      <ConditionSection conditionKey="avoid" hint="못 먹는 것도 여기에 골라요" onToggleHidden={hide('avoid')} {...common}>
        <ChoiceChips
          label={CONDITION_LABEL.avoid}
          type="multiple"
          options={AVOID_OPTIONS.map((value) => ({value, label: value}))}
          value={draft.avoid}
          onChange={(avoid) => set('avoid', {avoid})}
        />
      </ConditionSection>
    </VStack>
  );
}

const PREVIEW_LABEL: CSSProperties = {width: '88px', flexShrink: 0};

function PreviewRow({conditionKey, draft, isHidden}: {conditionKey: ConditionKey; draft: ConditionDraft; isHidden: boolean}) {
  const fromRecord = draft.from.includes(conditionKey) && !draft.edited.includes(conditionKey);
  return (
    <HStack gap={3} vAlign="start" paddingBlock={1.5}>
      <Text size="sm" color="secondary" style={PREVIEW_LABEL}>
        {CONDITION_LABEL[conditionKey]}
      </Text>
      <Text size="sm" weight="bold" style={{flex: '1 1 0'}}>
        {conditionText(conditionKey, draft)}
        {isHidden ? ' · 나만 봐요' : ''}
      </Text>
      <Text size="sm" color="secondary">
        {fromRecord ? '연결한 기록' : '내 조건'}
      </Text>
    </HStack>
  );
}

/** 보내기 전 확인 시트의 내용입니다. 친구 쪽에 보이는 것과 숨긴 것을 나눠 보여 줍니다. */
export function ConditionPreview({draft}: {draft: ConditionDraft}) {
  const order: readonly ConditionKey[] = ['start', 'transport', 'budget', 'foods', 'avoid'];
  const shown = order.filter((key) => !draft.hidden.includes(key));
  const hidden = order.filter((key) => draft.hidden.includes(key));
  return (
    <VStack gap={4} paddingInline={4} paddingBlockEnd={2}>
      <VStack>
        <Text size="sm" weight="bold" color="secondary">
          보이는 것
        </Text>
        {shown.map((key) => (
          <PreviewRow key={key} conditionKey={key} draft={draft} isHidden={false} />
        ))}
      </VStack>
      <VStack>
        <Text size="sm" weight="bold" color="secondary">
          숨긴 것
        </Text>
        {hidden.length > 0 ? (
          <>
            {hidden.map((key) => (
              <PreviewRow key={key} conditionKey={key} draft={draft} isHidden />
            ))}
            <Text size="sm" color="secondary">
              친구 쪽에는 후보마다 &apos;가능·어려움&apos;만 가요.
            </Text>
          </>
        ) : (
          <Text size="sm" color="secondary">
            숨긴 조건이 없어요. 모두 민지·서연 님에게 보여요.
          </Text>
        )}
      </VStack>
    </VStack>
  );
}
