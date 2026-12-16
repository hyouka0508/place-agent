/** 실제 화면을 유지한 채 다음 행동 직전에 짧은 설문을 연다. 진행 위치와 선택한 지역도 함께 복구한다. */
import {useEffect, useRef, useState, type ReactNode} from 'react';
import {Banner} from '@astryxdesign/core/Banner';
import {Button} from '@astryxdesign/core/Button';
import {Icon} from '@astryxdesign/core/Icon';
import {Spinner} from '@astryxdesign/core/Spinner';
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {CircleCheck} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {ScenarioStart} from '../pages/StartPage';
import {SCENARIO_PUSH, scenarioPush} from '../pages/scenarioMotion';
import {setChatCovered} from '../components/chatCover';
import type {Room} from '../shared/room';
import type {Action} from '../shared/actions';
import {currentSid, useRoomAction, useRoomQuery} from '../state/room';
import {flushLog, logEvent, logScreen, setLogAttempt} from './log';
import {START, fetchServerProgress, loadLocal, saveLocal, sendAnswers, type Progress} from './progress';
import {answered, questions, sequence, type Section} from './study';
import {lastRegionCard} from '../shared/v2/chatButtons';
import {StudyContext} from './studyContext';
import StudyPanel, {PostSurvey} from './StudyPanel';

const MotionStack = motion.create(VStack);

export default function SurveyGate({children}: {children: ReactNode}) {
  const {data: room} = useRoomQuery('me');
  const sid = currentSid();
  if (!room?.session || !sid) return children;
  const {attempt} = room.session;
  const enabled = new URLSearchParams(window.location.search).get('survey') !== 'off';
  return (
    <Gate key={sid + ':' + attempt} {...{sid, attempt, room, enabled}}>
      {children}
    </Gate>
  );
}

type Props = {sid: string; attempt: number; room: Room; enabled: boolean; children: ReactNode};

function Gate({sid, attempt, room, enabled, children}: Props) {
  const [progress, setProgress] = useState<Progress | null>(() => (enabled ? loadLocal(sid, attempt) : START));
  const [showGuide, setShowGuide] = useState(false);
  const [folded, setFolded] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);
  const [retry, setRetry] = useState(0);
  const queue = useRef(Promise.resolve(true));
  const revision = useRef(0);
  const action = useRoomAction('me', room.createdAt);
  const step = room.people.me.onboarding;

  useEffect(() => {
    setLogAttempt(attempt);
    return () => setLogAttempt(null);
  }, [attempt]);
  useEffect(() => {
    if (progress) return;
    let live = true;
    void fetchServerProgress().then((server) => {
      if (!live) return;
      if (!server || server.attempt !== attempt) setLoadFailed(true);
      else setProgress(server.progress);
    });
    return () => {
      live = false;
    };
  }, [progress, attempt, retry]);

  // 채팅으로 버튼과 같은 일을 하면('사당으로 할게') 버튼 앞에서 열던 설문(intercept)을 거치지 않습니다.
  // 그 단계가 이미 지났는데 설문에 답하지 않았으면 바로 이어서 엽니다(2026-12-16).
  const late = enabled && progress && !progress.active && (progress.phase === 'pre' || progress.phase === 'demo') ? skippedSection(room, progress) : undefined;
  const loggedLate = useRef<Section | undefined>(undefined);
  useEffect(() => {
    if (!late || loggedLate.current === late) return;
    loggedLate.current = late;
    logEvent('survey_after_chat', {section: late});
  }, [late]);

  const connecting = enabled && step === 'conditions' && !answered('connect', progress?.answers ?? {}, progress?.version);
  const active = enabled ? (progress?.active ?? late ?? (connecting ? 'connect' : undefined)) : undefined;
  const scenario = !active && (showGuide || (step === 'done' && !room.meeting && !progress?.seen.scenario));
  const loaded = Boolean(progress);
  const reduced = useReducedMotion();
  const push = scenarioPush(reduced);
  const blocked = scenario || Boolean(active && (active === 'post' || !folded));
  useEffect(() => {
    setChatCovered('study', blocked);
    return () => setChatCovered('study', false);
  }, [blocked]);
  useEffect(() => {
    if (!blocked && loaded) logScreen(step === 'done' ? 'chat' : 'onboarding:' + step);
  }, [step, blocked, loaded]);

  if (!progress)
    return (
      <VStack height="100%" hAlign="center" vAlign="center" gap={4} paddingInline={4}>
        {loadFailed ? (
          <>
            <Text size="lg">설문을 불러오지 못했어요.</Text>
            <Button
              variant="primary"
              size="lg"
              width="100%"
              label="다시 불러오기"
              onClick={() => {
                setLoadFailed(false);
                setRetry(retry + 1);
              }}
            />
          </>
        ) : (
          <Spinner label="설문을 불러오는 중" />
        )}
      </VStack>
    );
  if (progress.phase === 'done' || progress.phase === 'ended')
    return (
      <VStack height="100%" hAlign="center" vAlign="center" gap={3} padding={6}>
        <Icon icon={CircleCheck} size="lg" color="success" />
        <Text as="h1" size="2xl" weight="bold" justify="center">
          참여해 주셔서 감사해요
        </Text>
        <Text size="lg" color="secondary" justify="center" style={{wordBreak: 'keep-all'}}>
          {progress.phase === 'done' ? '답변을 모두 제출했어요. 이제 창을 닫아도 돼요.' : '이번 조사는 여기서 마칠게요.'}
        </Text>
      </VStack>
    );

  // 답을 통째로 쓰므로 느린 요청이 다음 페이지를 덮지 않도록 순서대로 보낸다.
  const persist = (next: Progress, complete = false) => {
    if (!enabled) return Promise.resolve(true);
    // 연결이 느리면 대기 중인 중간 저장을 마지막 답 묶음으로 합칩니다.
    const version = ++revision.current;
    queue.current = queue.current.then(() => version === revision.current || complete ? sendAnswers(attempt, next.answers, next, complete) : true);
    return queue.current;
  };
  const update = (patch: Partial<Progress>) => {
    const next = {...progress, ...patch};
    setProgress(next);
    if (enabled) {
      saveLocal(sid, attempt, next);
      void persist(next);
    }
  };
  const intercept = (next: Action) => {
    if (!enabled) return false;
    if (active) {
      if (folded && (next.type === 'say' || next.type === 'toggleVote')) return false;
      setFolded(false);
      return true;
    }
    if (next.type === 'goOnboarding' && next.step === 'connect' && !progress.answers.S3) {
      logEvent('demo_start');
      update({phase: 'demo', page: 0, answers: {...progress.answers, S3: '동의해요'}});
    }
    let section: Section | undefined;
    if (next.type === 'chooseRegion' && next.region !== 'other') section = 'region';
    if (next.type === 'requestRecommend' && room.hub) section = 'merge';
    if (next.type === 'startVote') section = 'picks';
    if (!section || answered(section, progress.answers, progress.version)) return false;
    update({active: section, page: 0, region: next.type === 'chooseRegion' && next.region !== 'other' ? next.region : undefined});
    return true;
  };
  const finish = () => {
    setFolded(false);
    if (active) return;
    const first = sequence.find((section) => !answered(section, progress.answers, progress.version));
    update({active: first ?? 'post', page: 0, phase: 'post'});
  };

  const items = active ? questions(active, progress.version) : [];
  const page = Math.min(Math.max(0, progress.active ? progress.page : 0), Math.max(0, items.length - 1));
  const item = items[page];
  const submitPost = async () => {
    if (busy || active !== 'post') return;
    const answers = {...progress.answers};
    for (const question of items) {
      const value = answers[question.id]?.trim();
      if (!value) return;
      answers[question.id] = value;
      logEvent('seq_answered', {item: question.id, ...(question.type === 'open' || question.type === 'multi' ? {} : {value: Number(value)})});
    }
    setBusy(true);
    saveLocal(sid, attempt, {...progress, answers});
    setError(false);
    const done: Progress = {...progress, answers, phase: 'done', active: undefined, page: 0};
    if (await persist(done, true)) {
      saveLocal(sid, attempt, done);
      setProgress(done);
      logEvent('session_end');
      void flushLog();
    } else setError(true);
    setBusy(false);
  };
  const advance = (value: string) => {
    if (!item || busy) return;
    const answers = {...progress.answers, [item.id]: value};
    logEvent('seq_answered', {item: item.id, ...(item.type === 'open' || item.type === 'multi' ? {} : {value: Number(value)})});
    if (page + 1 < items.length) return update({answers, active, page: page + 1});
    if (progress.phase === 'post' || active === 'remind') {
      const next = sequence.find((section) => !answered(section, answers, progress.version)) ?? 'post';
      if (next === 'post') logEvent('demo_end');
      return update({answers, active: next, phase: 'post', page: 0});
    }
    update({answers, active: undefined, page: 0, region: undefined});
    // 설문을 접은 채 채팅으로 지역 카드를 바꿨으면, 예전에 누른 지역을 보내지 않고 지금 카드에서 다시 고르게 둡니다(2026-12-16 검수).
    const shownHub = lastRegionCard(room)?.hubs?.[0]?.hub;
    if (active === 'region' && progress.region && (!shownHub || shownHub === progress.region)) {
      action.mutate({type: 'chooseRegion', region: progress.region});
    }
    // 채팅으로 이미 그 단계를 지났으면(skippedSection) 다시 보내지 않습니다.
    if (active === 'merge' && room.recommend === 'none') action.mutate({type: 'requestRecommend'});
    if (active === 'picks' && room.voting === 'none') action.mutate({type: 'startVote'});
  };

  return (
    <StudyContext value={{enabled, waitingForConnection: active === 'connect', showScenario: () => setShowGuide(true), intercept, finish}}>
      <MotionStack
        height="100%"
        initial={false}
        animate={{x: scenario && !reduced ? SCENARIO_PUSH : 0}}
        transition={scenario ? push.enter : push.exit}
        style={{position: 'relative', overflow: 'hidden', minHeight: 0}}
        inert={blocked}>
        {action.isError && <Banner status="error" title="다시 시도해 주세요" description={action.error.message} isDismissable />}
        {children}
      </MotionStack>
      <AnimatePresence>
        {scenario && (
          <ScenarioStart
            key="scenario"
            survey={enabled}
            onConfirm={() => {
              setShowGuide(false);
              if (!progress.seen.scenario) update({seen: {...progress.seen, scenario: true}});
              logEvent('scenario_confirmed');
            }}
          />
        )}
        {active === 'post' ? (
          <PostSurvey key="post" version={progress.version} answers={progress.answers} busy={busy} error={error} page={progress.page}
            onChange={(id, value) => {
              // 고를 때마다 이 브라우저에 남깁니다. 서버에는 쪽을 넘길 때와 제출할 때 보냅니다.
              const next = {...progress, answers: {...progress.answers, [id]: value}};
              setProgress(next);
              saveLocal(sid, attempt, next);
            }}
            onPage={(next) => {
              if (busy) return;
              setError(false);
              update({active: 'post', page: next});
            }}
            onSubmit={submitPost} />
        ) : active && item && (
          <StudyPanel
            key={active}
            version={progress.version}
            open={!folded}
            setOpen={open => setFolded(!open)}
            {...{page, busy, error}}
            section={active}
            answers={progress.answers}
            onAdvance={advance}
            onBack={(value) => {
              setError(false);
              const answers = {...progress.answers};
              if (value.trim()) answers[item.id] = value.trim();
              update({active, page: page - 1, answers});
            }}
          />
        )}
      </AnimatePresence>
    </StudyContext>
  );
}

/** 채팅으로 지나간 단계 중 아직 답하지 않은 첫 설문입니다. 버튼으로 지나갈 때는 intercept가 먼저 열므로 여기 걸리지 않습니다. */
function skippedSection(room: Room, progress: Progress): Section | undefined {
  const passed: Partial<Record<Section, boolean>> = {
    region: room.hub !== undefined,
    merge: room.hub !== undefined && (room.recommend === 'provisional' || room.recommend === 'final' || room.voting !== 'none'),
    picks: room.voting !== 'none',
  };
  return sequence.find((section) => passed[section] && !answered(section, progress.answers, progress.version));
}
