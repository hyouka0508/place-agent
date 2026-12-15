/**
 * 설문 화면 조각입니다. 앱의 온보딩과 같은 부품(SelectableCard, SelectionMark, TextArea, 버튼)을 써서
 * 지금 앱과 같은 모양으로 보이게 합니다.
 *
 * - SurveyFrame: 위 줄(뒤로 가기, 설문 단계 이름, 쪽 번호), 진행 막대, 내용(넘기기), 아래 고정 버튼
 * - ItemView: 문항 하나(종류마다 다르게 그림)
 * - Scale7: 1~7점 한 줄. 7칸이 한 줄에 같은 너비로 들어가고 양 끝 뜻을 아래에 씁니다.
 * - StimulusView: 비교 화면 이미지(public/survey/ev-a.png 같은 이름). 없으면 준비 중 칸을 보여 줍니다.
 *
 * 인라인 스타일은 토큰 값만 씁니다. Astryx Stack에 넘기기·채우기 속성이 없어서 넣었습니다.
 */
import {useState, type CSSProperties, type ReactNode} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {HStack} from '@astryxdesign/core/HStack';
import {Icon} from '@astryxdesign/core/Icon';
import {SelectableCard} from '@astryxdesign/core/SelectableCard';
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {TextArea} from '@astryxdesign/core/TextArea';
import {ChevronLeft, ImageOff} from 'lucide-react';
import SelectionMark from '../components/SelectionMark';
import {ChoiceChips} from '../components/chips';
import {useKeyboardInset} from '../components/useKeyboardInset';
import {
  MULTI_SEPARATOR,
  OPEN_MAX,
  displayOptions,
  flParts,
  scaleEnds,
  shownValue,
  storeValue,
  type AB,
  type Stimulus,
  type SurveyItem,
  type SurveyOrder,
} from './core';

const SCROLL: CSSProperties = {flex: '1 1 0', minHeight: 0, overflowY: 'auto'};
const TRACK: CSSProperties = {
  height: '4px',
  borderRadius: 'var(--pa-radius-full)',
  backgroundColor: 'var(--color-border-emphasized)',
  overflow: 'hidden',
};
const LABEL_STYLE: CSSProperties = {color: 'var(--pa-color-text-mid)'};
const GROW: CSSProperties = {flex: '1 1 0', minWidth: 0};
/** 이보다 긴 질문 글은 앞 문장을 보통 글로 나눕니다. */
const LONG_QUESTION = 90;
/** 선택지가 모두 이 글자 수 이하면 사전설문(S01)처럼 칩으로, 길면 목록 카드로 보여 줍니다. */
const CHIP_MAX = 14;

/* ---------- 틀 ---------- */

type SurveyFrameProps = {
  section: string;
  /** 0~1 */
  ratio: number;
  onBack?: () => void;
  footer: ReactNode;
  children: ReactNode;
};

export function SurveyFrame({section, ratio, onBack, footer, children}: SurveyFrameProps) {
  const fill: CSSProperties = {
    width: `${Math.round(Math.min(1, Math.max(0, ratio)) * 100)}%`,
    height: '100%',
    borderRadius: 'var(--pa-radius-full)',
    backgroundColor: 'var(--pa-color-selected-border)',
    transition: 'width var(--duration-fast) var(--ease-standard)',
  };
  // 휴대폰 키보드가 뜨면 아래 버튼이 키보드 위에 오도록 틀의 아래를 그만큼 줄입니다.
  const keyboard = useKeyboardInset();
  return (
    <VStack height={keyboard ? `calc(100% - ${keyboard}px)` : '100%'}>
      <HStack height={52} paddingInline={4} hAlign="between" vAlign="center" style={{paddingBlockStart: 'env(safe-area-inset-top, 0px)', boxSizing: 'content-box'}}>
        {onBack ? (
          <Button variant="ghost" isIconOnly label="이전 질문" icon={<Icon icon={ChevronLeft} size="lg" />} onClick={onBack} />
        ) : (
          <HStack />
        )}
        <Text weight="bold" color="secondary">
          {section}
        </Text>
        <HStack width={40} />
      </HStack>
      <VStack paddingInline={4} paddingBlock={2}>
        <HStack
          style={TRACK}
          role="progressbar"
          aria-valuenow={Math.round(ratio * 100)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="설문 진행">
          <HStack style={fill} />
        </HStack>
      </VStack>
      <VStack style={SCROLL} data-pa-keyboard-scroll>{children}</VStack>
      <VStack paddingInline={4} paddingBlockStart={4} paddingBlockEnd={keyboard ? 4 : 10}>
        {footer}
      </VStack>
    </VStack>
  );
}

export function SurveyTitle({title, description}: {title: string; description?: string}) {
  return (
    <VStack gap={1.5} paddingInline={4} paddingBlockStart={5} paddingBlockEnd={2}>
      <Text as="h1" size="2xl" weight="bold">
        {title}
      </Text>
      {description && <Text color="secondary">{description}</Text>}
    </VStack>
  );
}

/* ---------- 문항 ---------- */

type ItemViewProps = {
  item: SurveyItem;
  order: SurveyOrder;
  /** 저장 값입니다. */
  value: string;
  onChange: (value: string) => void;
  /** 한 쪽에 문항이 여럿이면 번호를 붙입니다. */
  number?: number;
};

/** 고르는 방법 안내입니다. 문구는 사전설문(S01)과 같습니다. */
function hint(item: SurveyItem): string | null {
  if (item.type === 'multi') return '해당하는 항목을 모두 골라 주세요';
  if ((item.type === 'single' || item.type === 'kano') && (item.options?.length ?? 0) > 1) return '하나만 골라 주세요';
  if (item.type === 'open') return '적지 않아도 돼요. 이름이나 연락처는 적지 마세요.';
  return null;
}

/** 질문 글에서 '(선택)', '(모두 고르기)'처럼 안내로 따로 보여 줄 부분을 뺍니다. */
function questionText(item: SurveyItem): string {
  return item.ko.replace(/^\(선택\)\s*/, '').replace(/\s*\([^)]*모두 고르기\)\s*$/, '');
}

export function ItemView({item, order, value, onChange, number}: ItemViewProps) {
  if (item.type === 'info') {
    return (
      <VStack gap={3} paddingBlock={2}>
        {item.ko.split(/(?<=[.요다])\s+(?=\S)/).reduce<string[][]>((groups, sentence, index) => {
          // 두 문장씩 한 문단으로 묶어 읽기 쉽게 합니다.
          if (index % 2 === 0) groups.push([sentence]);
          else groups[groups.length - 1].push(sentence);
          return groups;
        }, []).map((group) => (
          <Text key={group[0]} size="lg">
            {group.join(' ')}
          </Text>
        ))}
      </VStack>
    );
  }
  const fl = item.id === 'FL_PREF' ? flParts(item, order) : null;
  const full = fl ? fl.question : questionText(item);
  // 동의처럼 긴 글은 앞부분을 보통 글로, 마지막 문장만 질문 모양으로 씁니다.
  const sentences = full.length > LONG_QUESTION ? full.split(/(?<=[.요다])\s+(?=\S)/) : [full];
  const title = sentences.at(-1) ?? full;
  const lead = sentences.slice(0, -1).join(' ');
  const help = hint(item);
  return (
    <VStack gap={2} paddingBlock={4}>
      {lead && <Text>{lead}</Text>}
      <VStack gap={1.5}>
        <Text weight="bold" color="inherit" style={LABEL_STYLE}>
          {number !== undefined ? `Q${number}. ` : ''}
          {title}
        </Text>
        {help && (
          <Text size="sm" color="secondary">
            {help}
          </Text>
        )}
      </VStack>
      {fl && <FlSides sides={fl.sides} />}
      <Answer item={item} order={order} value={value} onChange={onChange} label={title} />
    </VStack>
  );
}

function Answer({item, order, value, onChange, label}: ItemViewProps & {label: string}) {
  switch (item.type) {
    case 'likert7':
    case 'trust7':
    case 'seq7':
      return <Scale7 label={label} type={item.type} value={value} onChange={onChange} />;
    case 'multi':
      return <MultiList item={item} value={value} onChange={onChange} label={label} />;
    case 'open':
      return (
        <TextArea
          label={label}
          isLabelHidden
          htmlMaxLength={OPEN_MAX}
          rows={4}
          value={value}
          onChange={(next) => onChange(next.slice(0, OPEN_MAX))}
          placeholder="자유롭게 적어 주세요"
        />
      );
    default: {
      const options = displayOptions(item, order);
      const shown = value ? shownValue(item, value, order) : '';
      return (
        <OptionList
          label={label}
          options={options}
          selected={shown ? [shown] : []}
          shape="circle"
          onToggle={(option) => onChange(storeValue(item, option, order))}
        />
      );
    }
  }
}

function MultiList({item, value, onChange, label}: {item: SurveyItem; value: string; onChange: (value: string) => void; label: string}) {
  const options = item.options ?? [];
  const selected = value ? value.split(MULTI_SEPARATOR) : [];
  // '연결하지 않겠다', '잘 모르겠다'처럼 다른 것과 같이 고를 수 없는 마지막 선택지입니다.
  const exclusive = options.at(-1);
  const isExclusive = (option: string) => option === exclusive && /않|모르|없/.test(option);
  return (
    <OptionList
      label={label}
      options={options}
      selected={selected}
      shape="check"
      onToggle={(option) => {
        let next: string[];
        if (selected.includes(option)) next = selected.filter((s) => s !== option);
        else if (isExclusive(option)) next = [option];
        else next = [...selected.filter((s) => !isExclusive(s)), option];
        // 선택지 순서대로 저장합니다.
        onChange(options.filter((o) => next.includes(o)).join(MULTI_SEPARATOR));
      }}
    />
  );
}

type OptionListProps = {
  /** 칩 묶음의 읽기 이름(질문 글)입니다. */
  label: string;
  options: string[];
  selected: string[];
  shape: 'circle' | 'check';
  onToggle: (option: string) => void;
};

export function OptionList({label, options, selected, shape, onToggle}: OptionListProps) {
  if (options.every((option) => option.length <= CHIP_MAX)) {
    const chipOptions = options.map((option) => ({value: option, label: option}));
    return shape === 'circle' ? (
      <ChoiceChips label={label} type="single" options={chipOptions} value={selected[0] ?? ''} onChange={(next) => next && onToggle(next)} />
    ) : (
      <ChoiceChips
        label={label}
        type="multiple"
        options={chipOptions}
        value={selected}
        onChange={(next) => {
          const changed = [...next.filter((o) => !selected.includes(o)), ...selected.filter((o) => !next.includes(o))];
          if (changed[0]) onToggle(changed[0]);
        }}
      />
    );
  }
  return (
    <VStack gap={2}>
      {options.map((option) => {
        const isSelected = selected.includes(option);
        return (
          <SelectableCard key={option} label={option} isSelected={isSelected} onChange={() => onToggle(option)} padding={4} width="100%">
            <HStack gap={2} vAlign="center">
              <Text weight="medium" color={isSelected ? 'accent' : 'primary'} style={GROW}>
                {option}
              </Text>
              <SelectionMark isSelected={isSelected} shape={shape} />
            </HStack>
          </SelectableCard>
        );
      })}
    </VStack>
  );
}

/* ---------- 7점 ---------- */

const SCALE_CELL: CSSProperties = {flex: '1 1 0', minWidth: 0};

export function Scale7({label, type, value, onChange}: {label: string; type: string; value: string; onChange: (value: string) => void}) {
  const [low, high] = scaleEnds(type);
  return (
    <VStack gap={2}>
      <HStack gap={1.5} role="radiogroup" aria-label={label}>
        {[1, 2, 3, 4, 5, 6, 7].map((n) => {
          const isSelected = value === String(n);
          return (
            <SelectableCard
              key={n}
              label={`${n}점${n === 1 ? ` (${low})` : n === 7 ? ` (${high})` : ''}`}
              isSelected={isSelected}
              onChange={() => onChange(String(n))}
              padding={0}
              height={48}
              style={SCALE_CELL}>
              <VStack height="100%" hAlign="center" vAlign="center">
                <Text weight="bold" size="lg" color={isSelected ? 'accent' : 'primary'}>
                  {n}
                </Text>
              </VStack>
            </SelectableCard>
          );
        })}
      </HStack>
      <HStack hAlign="between" gap={2}>
        <Text size="sm" color="secondary">
          {low}
        </Text>
        <Text size="sm" color="secondary" justify="end">
          {high}
        </Text>
      </HStack>
    </VStack>
  );
}

/* ---------- FL: 두 흐름 ---------- */

function FlSides({sides}: {sides: {side: AB; text: string}[]}) {
  return (
    <VStack gap={2}>
      {sides.map(({side, text}) => (
        <Card key={side} variant="muted" padding={4} width="100%">
          <HStack gap={3} vAlign="start">
            <Text weight="bold" color="accent">
              {side}
            </Text>
            <Text style={GROW}>{text}</Text>
          </HStack>
        </Card>
      ))}
    </VStack>
  );
}

/* ---------- 비교 화면 ---------- */

/** 비교 화면 이미지 주소입니다. C2·C4·v2-base 화면을 찍어 자른 것(public/survey/, LOG-SPEC의 비교 화면 이미지 줄). */
function stimulusSrc(compare: string, variant: AB): string {
  return `/survey/${compare.toLowerCase()}-${variant.toLowerCase()}.png`;
}

export function StimulusView({stimulus}: {stimulus: Stimulus}) {
  if ('both' in stimulus) {
    return (
      <HStack gap={3} paddingInline={4} paddingBlock={2} vAlign="start">
        {stimulus.both.map((variant, index) => (
          <VStack key={variant} gap={1.5} style={GROW}>
            <Text weight="bold" size="sm" color="secondary">
              {stimulus.labels[index]}
            </Text>
            <StimulusImage compare={stimulus.compare} variant={variant} alt={stimulus.labels[index]} />
          </VStack>
        ))}
      </HStack>
    );
  }
  return (
    <VStack gap={1.5} paddingInline={4} paddingBlock={2}>
      <Text weight="bold" size="sm" color="secondary">
        {stimulus.label}
      </Text>
      <StimulusImage compare={stimulus.compare} variant={stimulus.variant} alt={stimulus.label} />
    </VStack>
  );
}

const IMAGE: CSSProperties = {
  width: '100%',
  height: 'auto',
  display: 'block',
  borderRadius: 'var(--pa-radius-photo)',
  border: 'var(--border-width) solid var(--color-border)',
};

function StimulusImage({compare, variant, alt}: {compare: string; variant: AB; alt: string}) {
  const [isMissing, setIsMissing] = useState(false);
  if (isMissing) {
    return (
      <Card variant="muted" padding={6} width="100%">
        <VStack gap={2} hAlign="center">
          <Icon icon={ImageOff} size="lg" />
          <Text size="sm" color="secondary" justify="center">
            {alt} 화면을 준비하고 있어요
          </Text>
        </VStack>
      </Card>
    );
  }
  return <img src={stimulusSrc(compare, variant)} alt={`${alt} 화면`} style={IMAGE} onError={() => setIsMissing(true)} />;
}
