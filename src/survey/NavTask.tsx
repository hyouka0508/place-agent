/**
 * 찾기 질문(NAV1~3, 토스 TNS식)입니다. 시연이 끝난 앱 위에 질문을 띄우고, 응답자가 앱을 직접 눌러 찾게 합니다.
 *
 * 1. 질문 카드가 위에서 내려옵니다. [찾아볼게요]를 누르면 카드가 위쪽 작은 줄(질문 다시 보기, 모르겠어요)로 줄고 앱을 쓸 수 있어요.
 *    카드에서 바로 [건너뛰기]를 누르면 skip입니다.
 * 2. 정답 이벤트(item.target_events)가 오면 correct, [모르겠어요]는 quit, 60초가 지나면 timeout입니다.
 * 3. 기록: nav_task_shown, nav_task_started, nav_task_result{task, result, ms, transitions, path, used_in_demo}.
 *    transitions는 시작과 끝 사이 screen_enter 수, path는 거친 화면 이름(>로 이음)입니다.
 *
 * 화면 틀(App.tsx의 position: relative) 위에 겹쳐 그립니다. Astryx에 위에서 내려오는 시트가 없어서 위치를 인라인 스타일로 정했습니다.
 */
import {useEffect, useRef, useState, type CSSProperties} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {HStack} from '@astryxdesign/core/HStack';
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {itemOf} from './core';
import {logEvent, onLogEvent} from './log';

export type NavResult = 'correct' | 'quit' | 'skip' | 'timeout';

const SCRIM: CSSProperties = {
  position: 'absolute',
  inset: 0,
  zIndex: 30,
  backgroundColor: 'var(--color-overlay)',
};
const TOP: CSSProperties = {position: 'absolute', insetInline: 0, top: 0, zIndex: 31};
const SHADOW: CSSProperties = {boxShadow: 'var(--shadow-high)'};
const GROW: CSSProperties = {flex: '1 1 0', minWidth: 0};

type NavTaskProps = {
  task: string;
  number: number;
  total: number;
  /** 시연 중에 이 입구를 이미 써 봤는지 */
  usedInDemo: boolean;
  onDone: (result: NavResult) => void;
};

export default function NavTask({task, number, total, usedInDemo, onDone}: NavTaskProps) {
  const item = itemOf(task);
  const [mode, setMode] = useState<'intro' | 'active' | 'peek'>('intro');
  const run = useRef<{start: number; transitions: number; path: string[]; done: boolean} | null>(null);
  const doneRef = useRef(onDone);
  useEffect(() => {
    doneRef.current = onDone;
  }, [onDone]);

  useEffect(() => {
    logEvent('nav_task_shown', {task});
  }, [task]);

  const finish = (result: NavResult) => {
    const current = run.current;
    if (current?.done) return;
    const start = current?.start ?? Date.now();
    if (current) current.done = true;
    logEvent('nav_task_result', {
      task,
      result,
      ms: result === 'skip' ? 0 : Date.now() - start,
      transitions: current?.transitions ?? 0,
      path: (current?.path ?? []).join('>'),
      used_in_demo: usedInDemo,
    });
    doneRef.current(result);
  };
  const finishRef = useRef(finish);
  useEffect(() => {
    finishRef.current = finish;
  });

  useEffect(() => {
    if (mode === 'intro' || !run.current) return;
    const targets = new Set(item.target_events ?? []);
    const stop = onLogEvent((event) => {
      const current = run.current;
      if (!current || current.done) return;
      if (event.type === 'screen_enter') {
        current.transitions += 1;
        current.path.push(String(event.payload?.screen ?? ''));
      }
      if (targets.has(event.type)) finishRef.current('correct');
    });
    const left = (item.timeout_ms ?? 60000) - (Date.now() - run.current.start);
    const timer = window.setTimeout(() => finishRef.current('timeout'), Math.max(0, left));
    return () => {
      stop();
      window.clearTimeout(timer);
    };
    // 시작한 뒤 한 번만 붙입니다. peek(질문 다시 보기)에서도 시간은 계속 갑니다.
  }, [mode === 'intro', item]); // eslint-disable-line react-hooks/exhaustive-deps

  const begin = () => {
    if (!run.current) {
      run.current = {start: Date.now(), transitions: 0, path: [], done: false};
      logEvent('nav_task_started', {task});
    }
    setMode('active');
  };

  if (mode === 'active') {
    return (
      <VStack style={TOP} paddingInline={4} paddingBlockStart={3}>
        <Card padding={2} width="100%" style={SHADOW}>
          <HStack gap={2} vAlign="center" paddingInlineStart={2}>
            <Text size="sm" weight="medium" color="secondary" style={GROW} maxLines={1}>
              찾기 질문 {number}/{total}
            </Text>
            <Button variant="secondary" size="sm" label="질문 다시 보기" onClick={() => setMode('peek')} />
            <Button variant="ghost" size="sm" label="모르겠어요" onClick={() => finish('quit')} />
          </HStack>
        </Card>
      </VStack>
    );
  }

  return (
    <>
      <VStack style={SCRIM} aria-hidden />
      <VStack style={TOP} paddingInline={4} paddingBlockStart={3}>
        <Card padding={5} width="100%" style={SHADOW} role="dialog" aria-label={`찾기 질문 ${number}`}>
          <VStack gap={4}>
            <VStack gap={2}>
              <Text size="sm" weight="bold" color="accent">
                찾기 질문 {number}/{total}
              </Text>
              <Text size="xl" weight="bold">
                {item.ko}
              </Text>
              {mode === 'intro' && (
                <Text size="sm" color="secondary">
                  그린이를 더 쉽게 만들려고 물어봐요. 직접 눌러 찾아 주세요.
                </Text>
              )}
            </VStack>
            <HStack gap={2}>
              {mode === 'intro' ? (
                <>
                  <Button variant="secondary" size="lg" label="건너뛰기" onClick={() => finish('skip')} />
                  <Button variant="primary" size="lg" label="찾아볼게요" width="100%" onClick={begin} style={GROW} />
                </>
              ) : (
                <>
                  <Button variant="secondary" size="lg" label="모르겠어요" onClick={() => finish('quit')} />
                  <Button variant="primary" size="lg" label="계속 찾기" width="100%" onClick={() => setMode('active')} style={GROW} />
                </>
              )}
            </HStack>
          </VStack>
        </Card>
      </VStack>
    </>
  );
}
