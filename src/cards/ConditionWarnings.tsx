import {HStack, VStack} from '@astryxdesign/core/Stack';
import {Icon} from '@astryxdesign/core/Icon';
import {Text} from '@astryxdesign/core/Text';
import {Ban, Car, CircleAlert, CircleCheck, LockKeyhole, MapPin, TrainFront, Utensils, Wallet} from 'lucide-react';
import type {Evidence} from '../shared/places';
import {nameOf} from '../shared/room';
import {useChat} from '../state/room';

const icons = {budget: Wallet, foods: Utensils, avoid: Ban, parking: Car, hidden: LockKeyhole, start: MapPin, transport: TrainFront};

const colors = {budget: 'orange', foods: 'pink', avoid: 'red', parking: 'blue', hidden: 'purple', start: 'green', transport: 'teal'} as const;

export function ConditionWarnings({evidence, compact = false}: {evidence: Evidence[]; compact?: boolean}) {
  const {room, me} = useChat();
  const groups = new Map<string, {key: Evidence['key']; label: string; names: Set<string>}>();
  for (const item of evidence) {
    if (item.fit === 'ok') continue;
    const key = item.hidden ? 'hidden' : item.key;
    const label = key === 'hidden' ? '비공개 조건' : item.label.replace(/ 빼기$/, ' 제외');
    const id = key + ':' + label;
    const group = groups.get(id) ?? {key, label, names: new Set<string>()};
    group.names.add(item.owner === me ? '나' : nameOf(room, item.owner));
    groups.set(id, group);
  }
  if (!groups.size && compact) return null;
  return (
    <VStack gap={3} padding={4} style={{borderRadius: 'var(--pa-study-radius)', background: 'var(--color-background-muted)'}}>
      <HStack gap={2} vAlign="center">
        {groups.size ? (
          <Icon icon={CircleAlert} style={{color: 'var(--color-on-error)', fill: 'var(--color-error)', background: 'var(--color-error)', borderRadius: 'var(--pa-radius-full)'}} />
        ) : <Icon icon={CircleCheck} color="success" />}
        <Text size={compact ? 'base' : 'lg'} weight="bold" style={{flex: 1, wordBreak: 'keep-all'}}>
          {groups.size ? (compact ? '미리 알아둘 점' : '요청한 조건과 다른 점이 있어요') : '맞지 않는 조건이 없어요'}
        </Text>
      </HStack>
      <HStack gap={2} wrap="wrap">
        {[...groups].map(([id, group]) => (
          <HStack key={id} gap={1.5} vAlign="center" paddingInline={3} paddingBlock={2}
            style={{maxWidth: '100%', background: 'var(--color-background-body)', borderRadius: 'var(--pa-radius-full)'}}>
            <HStack hAlign="center" vAlign="center" width="var(--spacing-6)" height="var(--spacing-6)"
              style={{flexShrink: 0, background: `var(--color-background-${colors[group.key]})`, borderRadius: 'var(--pa-radius-full)'}}>
              <Icon icon={icons[group.key]} size="sm" color={colors[group.key]} />
            </HStack>
            <Text size="sm" weight="medium" style={{minWidth: 0, wordBreak: 'keep-all', overflowWrap: 'anywhere'}}>
              {group.label} · {[...group.names].join(', ')}
            </Text>
          </HStack>
        ))}
      </HStack>
      {!compact && groups.size > 0 && (
        <Text size="sm" color="secondary" style={{wordBreak: 'keep-all'}}>
          일부만 맞는 조건도 포함했어요. 비공개 조건은 내용을 표시하지 않아요.
        </Text>
      )}
    </VStack>
  );
}
