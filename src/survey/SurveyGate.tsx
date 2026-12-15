/**
 * 앱 안 설문(2판)입니다. 응답자 화면(Participant)을 감싸서 순서대로 보여 줍니다.
 *
 * 1. 시연 전(pre): 참여 조건 → 동의 → 시나리오 → 나에 대해 → 비교 화면(EV·CN·RG)
 * 2. 시연(demo): 앱을 그대로 씁니다. 짧은 판은 단계 질문이 없고, 예약 신청 2.5초 뒤 '설문 이어 가기' 시트가 올라옵니다.
 *    (SEQ1~5를 다시 넣으면 단계가 끝나고 0.6초 뒤 한 줄 질문이 올라옵니다.)
 * 3. 시연 뒤(post): 화면에서 본 것(N) → A~F 의견 → 정하는 순서(FL)
 * 4. 찾기 질문(nav): 앱 위에 NavTask(짧은 판은 NAV2 하나)
 * 5. 마지막(final): Kano → 자유 의견 → 평소 생각 → 마침(session_end, 응답 완료)
 *
 * 문항과 순서는 src/survey/items.ts(R4 items.json에서 만듦)와 core.ts의 buildPlan이 정합니다.
 * 답과 진행 위치는 이 브라우저(localStorage pa:v2:survey:{sid}:{attempt})와 서버(/api/log)에 남겨
 * 새로 고침하거나 다른 기기에서 같은 링크를 열어도 이어 합니다. 진행자가 초기화하면 시도 번호가 바뀌어 처음부터 합니다.
 */
import {useEffect, useMemo, useRef, useState, type ReactNode} from 'react';
import {BottomSheet} from '@astryxdesign/core/BottomSheet';
import {Button} from '@astryxdesign/core/Button';
import {Spinner} from '@astryxdesign/core/Spinner';
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import type {Room} from '../shared/room';
import {currentSid, useRoomQuery} from '../state/room';
import {buildPlan, endsSurvey, isValidAnswer, itemOf, type Page, type SurveyOrder, type SurveyPlan} from './core';
import {logEvent, logScreen, onLogEvent, setLogAttempt} from './log';
import NavTask, {type NavResult} from './NavTask';
import {ItemView, Scale7, StimulusView, SurveyFrame, SurveyTitle} from './parts';
import {START, fetchServerProgress, loadLocal, saveLocal, sendAnswers, type Phase, type Progress} from './progress';

/** 예약 신청이 끝났는지입니다(SEQ5가 열리던 때). */
const demoDone = (room: Room) => room.reservation?.status === 'requested' || room.reservation?.status === 'confirmed';

/** 예약 신청 화면을 읽을 시간을 두고 안내 시트를 띄웁니다. */
const DEMO_END_DELAY_MS = 2500;

/** 시연 중 단계 질문이 열리는 조건입니다(items.json trigger.after_event와 같은 때). */
const SEQ_READY: Record<string, (room: Room) => boolean> = {
  SEQ1: (room) => room.people.me.cond === 'submitted', // conditions_set
  SEQ2: (room) => room.people.seoyeon.cond === 'submitted', // friends_ready(서연 조건 도착)
  SEQ3: (room) => room.hub !== undefined, // region_confirmed
  SEQ4: (room) => room.finalPlace !== undefined, // final_place
  SEQ5: (room) => demoDone(room), // reservation_submitted
};

/** 시연 중 이런 기록이 있었는지 적어 둡니다(D6 show_if, 찾기 질문 used_in_demo). */
const WATCHED = new Set(['proactive_card_shown', 'travel_detail_opened', 'evidence_opened', 'history_opened']);

export default function SurveyGate({children}: {children: ReactNode}) {
  const query = useRoomQuery('me');
  const room = query.data;
  const sid = currentSid();
  // 1판 방이나 아직 불러오는 중이면 앱(불러오는 화면)을 그대로 둡니다.
  if (!room?.session || !sid) return <>{children}</>;
  const {attempt, cell} = room.session;
  // ?survey=off: 설문 없이 앱만 봅니다(팀 검수·시연 연습용). 화면 기록은 그대로 서버에 남깁니다.
  if (new URLSearchParams(window.location.search).get('survey') === 'off') {
    return (
      <LogOnly key={`${sid}:${attempt}`} attempt={attempt}>
        {children}
      </LogOnly>
    );
  }
  const order: SurveyOrder = {evFirst: cell.evFirst, cnFirst: cell.cnFirst, rgFirst: cell.rgFirst, flLeft: cell.flLeft};
  return (
    <Gate key={`${sid}:${attempt}`} sid={sid} attempt={attempt} order={order} room={room}>
      {children}
    </Gate>
  );
}

/** 설문 없이 기록만 켭니다. 시도 번호가 있어야 logEvent가 서버로 보냅니다. */
function LogOnly({attempt, children}: {attempt: number; children: ReactNode}) {
  useEffect(() => {
    setLogAttempt(attempt);
    return () => setLogAttempt(null);
  }, [attempt]);
  return <>{children}</>;
}

type GateProps = {sid: string; attempt: number; order: SurveyOrder; room: Room; children: ReactNode};

function Gate({sid, attempt, order, room, children}: GateProps) {
  const plan = useMemo(() => buildPlan(order, sid), [order.evFirst, order.cnFirst, order.rgFirst, order.flLeft, sid]); // eslint-disable-line react-hooks/exhaustive-deps
  const [progress, setProgress] = useState<Progress | null>(() => loadLocal(sid, attempt));
  const progressRef = useRef(progress);
  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    setLogAttempt(attempt);
    return () => setLogAttempt(null);
  }, [attempt]);

  // 이 브라우저에 기록이 없으면 서버에서 이어 받습니다(다른 기기에서 같은 링크).
  useEffect(() => {
    if (progress) return;
    let alive = true;
    fetchServerProgress().then((server) => {
      if (!alive) return;
      setProgress(server && server.attempt === attempt ? server.progress : START);
    });
    return () => {
      alive = false;
    };
  }, [progress, attempt]);

  const update = (next: Progress, send = true, complete = false) => {
    progressRef.current = next;
    setProgress(next);
    saveLocal(sid, attempt, next);
    if (send) void sendAnswers(attempt, next.answers, next, complete);
  };

  // 제안 카드와 찾기 입구를 시연 중에 썼는지 적어 둡니다.
  useEffect(
    () =>
      onLogEvent((event) => {
        const current = progressRef.current;
        if (!current || !WATCHED.has(event.type) || current.seen[event.type]) return;
        if (current.phase === 'nav' || current.phase === 'final') return;
        update({...current, seen: {...current.seen, [event.type]: true}}, false);
      }),
    [], // eslint-disable-line react-hooks/exhaustive-deps
  );

  // 시연 중 화면 이름(대략)입니다. 대화 안 시트·상세 화면은 각 화면이 useScreenLog로 더 자세히 남깁니다.
  const onboarding = room.people.me.onboarding;
  const phase = progress?.phase;
  useEffect(() => {
    if (phase !== 'demo' && phase !== 'nav') return;
    logScreen(onboarding === 'done' ? 'chat' : `onboarding:${onboarding}`);
  }, [phase, onboarding]);

  if (!progress) {
    return (
      <VStack height="100%" hAlign="center" vAlign="center">
        <Spinner label="설문을 불러오는 중" />
      </VStack>
    );
  }

  const go = (patch: Partial<Progress>) => update({...progress, ...patch});

  if (progress.phase === 'demo') {
    return (
      <>
        {children}
        {plan.seq.length > 0 ? (
          <SeqLayer room={room} plan={plan} progress={progress} onAnswer={(id, value) => {
            const seqDone = [...progress.seqDone, id];
            const isLast = plan.seq.every((seq) => seqDone.includes(seq));
            if (isLast) logEvent('demo_end');
            go({seqDone, answers: {...progress.answers, [id]: value}, ...(isLast ? {phase: 'post' as Phase, page: 0} : {})});
          }} />
        ) : (
          <DemoEndSheet room={room} onContinue={() => {
            logEvent('demo_end');
            go({phase: 'post', page: 0});
          }} />
        )}
      </>
    );
  }

  if (progress.phase === 'nav') {
    const task = plan.nav[progress.nav];
    if (!task) return <Advance onAdvance={() => go({phase: 'final', page: 0})} />;
    const target = itemOf(task).target_events?.[0] ?? '';
    return (
      <>
        {children}
        <NavTask
          key={task}
          task={task}
          number={progress.nav + 1}
          total={plan.nav.length}
          usedInDemo={Boolean(progress.seen[target])}
          onDone={(result: NavResult) => {
            const next = progress.nav + 1;
            go({nav: next, answers: {...progress.answers, [task]: result}, ...(next >= plan.nav.length ? {phase: 'final' as Phase, page: 0} : {})});
          }}
        />
      </>
    );
  }

  if (progress.phase === 'ended') return <Closing title="여기서 마칠게요" description="이번 설문은 참여 조건에 맞는 분께만 여쭤보고 있어요. 시간 내 주셔서 고마워요." />;

  const pages = visiblePages(progress.phase === 'pre' ? plan.pre : progress.phase === 'post' ? plan.post : plan.final, progress);
  const page = pages[Math.min(progress.page, pages.length - 1)];
  if (progress.phase === 'done' || page?.screen === 'end') {
    return <EndScreen progress={progress} onComplete={(next) => update(next, true, true)} />;
  }

  const position = stepPosition(plan, progress, pages.length);
  return (
    <PageScreen
      key={`${progress.phase}:${page.id}`}
      page={page}
      order={order}
      answers={progress.answers}
      ratio={position}
      section={progress.phase === 'pre' ? '시작 전 질문' : progress.phase === 'post' ? '시연 뒤 질문' : '마지막 질문'}
      onBack={progress.page > 0 ? () => go({page: progress.page - 1}) : undefined}
      onNext={(answers) => {
        const merged = {...progress.answers, ...answers};
        if (endsSurvey(page, merged)) {
          logEvent('screened_out', {screen: page.id});
          go({phase: 'ended', answers: merged});
          return;
        }
        if (progress.page + 1 < pages.length) return go({page: progress.page + 1, answers: merged});
        if (progress.phase === 'pre') {
          logEvent('demo_start');
          return go({phase: 'demo', page: 0, answers: merged});
        }
        if (progress.phase === 'post') return go({phase: 'nav', page: 0, nav: 0, answers: merged});
        go({phase: 'done', answers: merged});
      }}
    />
  );
}

/** show_if 문항(D6)을 뺀 쪽 목록입니다. 문항이 모두 빠진 쪽은 건너뜁니다. */
function visiblePages(pages: Page[], progress: Progress): Page[] {
  return pages
    .map((page) => ({...page, items: page.items.filter((id) => {
      const event = itemOf(id).show_if?.event;
      return !event || progress.seen[event];
    })}))
    .filter((page) => page.items.length > 0);
}

/** 진행 막대 값(0~1)입니다. 시연과 찾기 질문은 한 칸씩 셉니다. */
function stepPosition(plan: SurveyPlan, progress: Progress, count: number): number {
  const total = plan.pre.length + 1 + plan.post.length + 1 + plan.final.length;
  const before = progress.phase === 'pre' ? 0 : progress.phase === 'post' ? plan.pre.length + 1 : plan.pre.length + plan.post.length + 2;
  return (before + Math.min(progress.page, count)) / total;
}

/* ---------- 쪽 ---------- */

type PageScreenProps = {
  page: Page;
  order: SurveyOrder;
  answers: Record<string, string>;
  ratio: number;
  section: string;
  onBack?: () => void;
  onNext: (answers: Record<string, string>) => void;
};

function PageScreen({page, order, answers, ratio, section, onBack, onNext}: PageScreenProps) {
  const items = page.items.map(itemOf);
  const [draft, setDraft] = useState<Record<string, string>>(() =>
    Object.fromEntries(items.filter((item) => answers[item.id] !== undefined).map((item) => [item.id, answers[item.id]])),
  );
  const [enteredAt] = useState(() => Date.now());

  useEffect(() => {
    logScreen(`survey:${page.id}`, {back: false});
  }, [page.id]);

  const questions = items.filter((item) => item.type !== 'info');
  const missing = questions.filter((item) => item.required && !isValidAnswer(item, draft[item.id] ?? ''));
  const info = items.find((item) => item.type === 'info');
  const isNumbered = questions.length > 1;

  const next = () => {
    if (page.logEvent === 'scenario_viewed') logEvent('scenario_viewed', {ms: Date.now() - enteredAt});
    logEvent('survey_page', {page: page.id, ms: Date.now() - enteredAt});
    // 선택 문항에 적지 않은 글은 보내지 않습니다.
    onNext(Object.fromEntries(Object.entries(draft).filter(([id, value]) => value !== '' && isValidAnswer(itemOf(id), value))));
  };

  return (
    <SurveyFrame
      section={section}
      ratio={ratio}
      onBack={onBack}
      footer={
        <Button
          variant="primary"
          size="lg"
          width="100%"
          label={info?.button ?? (missing.length > 1 ? `${missing.length}개 더 답해 주세요` : '다음')}
          isDisabled={missing.length > 0}
          onClick={next}
        />
      }>
      <SurveyTitle title={page.title} description={page.description} />
      {page.stimulus && <StimulusView stimulus={page.stimulus} />}
      <VStack paddingInline={4} paddingBlockEnd={6}>
        {items.map((item) => (
          <ItemView
            key={item.id}
            item={item}
            order={order}
            number={isNumbered && item.type !== 'info' ? questions.indexOf(item) + 1 : undefined}
            value={draft[item.id] ?? ''}
            onChange={(value) => setDraft((current) => ({...current, [item.id]: value}))}
          />
        ))}
      </VStack>
    </SurveyFrame>
  );
}

/* ---------- 시연 중 단계 질문 ---------- */

type SeqLayerProps = {room: Room; plan: SurveyPlan; progress: Progress; onAnswer: (id: string, value: string) => void};

function SeqLayer({room, plan, progress, onAnswer}: SeqLayerProps) {
  const pending = plan.seq.find((id) => !progress.seqDone.includes(id));
  const isReady = pending !== undefined && (SEQ_READY[pending]?.(room) ?? false);
  const [openId, setOpenId] = useState<string | null>(null);
  const [value, setValue] = useState('');
  const shownAt = useRef(0);

  useEffect(() => {
    if (!isReady || !pending) return;
    const delay = itemOf(pending).trigger?.delay_ms ?? 600;
    const timer = window.setTimeout(() => {
      shownAt.current = Date.now();
      setValue('');
      setOpenId(pending);
      logEvent('seq_shown', {item: pending});
    }, delay);
    return () => window.clearTimeout(timer);
  }, [isReady, pending]);

  if (!openId || openId !== pending) return null;
  const item = itemOf(openId);
  const isLast = openId === plan.seq.at(-1);
  return (
    <BottomSheet isOpen label="방금 단계 질문" purpose="required" height="hug" padding={5} onOpenChange={() => undefined}>
      <VStack gap={5} paddingBlockEnd={4}>
        <VStack gap={2}>
          <Text size="sm" weight="bold" color="accent">
            잠깐, 하나만 물어볼게요
          </Text>
          <Text size="xl" weight="bold">
            {item.ko}
          </Text>
        </VStack>
        <Scale7 label={item.ko} type={item.type} value={value} onChange={setValue} />
        <Button
          variant="primary"
          size="lg"
          width="100%"
          label={isLast ? '답하고 설문 이어 가기' : '답하고 계속하기'}
          isDisabled={!value}
          onClick={() => {
            logEvent('seq_answered', {item: openId, value: Number(value), ms: Date.now() - shownAt.current});
            setOpenId(null);
            onAnswer(openId, value);
          }}
        />
      </VStack>
    </BottomSheet>
  );
}

/** 짧은 판: 단계 질문 없이, 예약 신청 화면을 잠깐 보여 준 뒤 설문으로 넘어가는 안내 시트입니다. */
function DemoEndSheet({room, onContinue}: {room: Room; onContinue: () => void}) {
  const isDone = demoDone(room);
  const [isOpen, setOpen] = useState(false);
  useEffect(() => {
    if (!isDone) return;
    const timer = window.setTimeout(() => setOpen(true), DEMO_END_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [isDone]);
  if (!isOpen) return null;
  return (
    <BottomSheet isOpen label="시연 마침" purpose="required" height="hug" padding={5} onOpenChange={() => undefined}>
      <VStack gap={5} paddingBlockEnd={4}>
        <VStack gap={2}>
          <Text size="sm" weight="bold" color="accent">
            시연을 마쳤어요
          </Text>
          <Text size="xl" weight="bold">
            써 본 느낌을 몇 가지만 여쭤볼게요
          </Text>
        </VStack>
        <Button variant="primary" size="lg" width="100%" label="설문 이어 가기" onClick={onContinue} />
      </VStack>
    </BottomSheet>
  );
}

/** 렌더링 중에 상태를 바꾸지 않도록 다음 단계로 넘기는 일을 effect에서 합니다. */
function Advance({onAdvance}: {onAdvance: () => void}) {
  useEffect(() => onAdvance(), []); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

/* ---------- 마침 ---------- */

function EndScreen({progress, onComplete}: {progress: Progress; onComplete: (next: Progress) => void}) {
  const sent = useRef(false);
  useEffect(() => {
    if (sent.current) return;
    sent.current = true;
    if (progress.phase !== 'done') {
      logEvent('session_end');
      onComplete({...progress, phase: 'done'});
    } else {
      // 새로 고침했으면 한 번 더 보내 둡니다(서버는 처음 완료 시각을 지킵니다).
      onComplete(progress);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return <Closing title="참여해 주셔서 고마워요" description={itemOf('END1').ko.replace(/^참여해 주셔서 고마워요\.\s*/, '')} />;
}

function Closing({title, description}: {title: string; description: string}) {
  return (
    <VStack height="100%" hAlign="center" vAlign="center" gap={2} paddingInline={6}>
      <Text as="h1" size="2xl" weight="bold" justify="center">
        {title}
      </Text>
      <Text color="secondary" justify="center">
        {description}
      </Text>
    </VStack>
  );
}
