/**
 * /admin과 ?user=admin에서 참여 현황을 확인합니다. ?s=를 지정하면 기존 개별 진행 화면을 엽니다.
 * 휴대폰 틀이 아니라 넓은 화면에서 봅니다.
 *
 * 처음에 진행자 비밀번호(Vercel 환경 변수 ADMIN_PASSWORD)를 묻습니다. 비밀번호는 이 화면을 보는 동안만 메모리에 둡니다.
 * 내 컴퓨터의 개발 서버에서 ADMIN_PASSWORD를 넣지 않았으면 아무 글이나 넣어도 들어갑니다.
 */
import {useState} from 'react';
import {Banner} from '@astryxdesign/core/Banner';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {Dialog} from '@astryxdesign/core/Dialog';
import {Selector} from '@astryxdesign/core/Selector';
import {Heading} from '@astryxdesign/core/Heading';
import {HStack} from '@astryxdesign/core/HStack';
import {Link} from '@astryxdesign/core/Link';
import {VStack} from '@astryxdesign/core/Stack';
import {Table, pixel} from '@astryxdesign/core/Table';
import {Text} from '@astryxdesign/core/Text';
import {TextInput} from '@astryxdesign/core/TextInput';
import {USER_IDS, participantLabel, userLink, type UserId} from '../shared/people';
import {PLACES} from '../shared/places';
import {hostOf, isHostChosen, nameOf, type Person, type Room} from '../shared/room';
import {SURVEY, answerText} from '../shared/survey';
import {useMutation, useQuery, useQueryClient} from '@tanstack/react-query';
import {ChoiceChips, StatusChip} from '../components/chips';
import {SURVEY_EXPORTS, downloadResults, downloadSurveyExport, feedbackState, type SurveyExportKind} from './utResults';
import {COMMENT, RATINGS, ratingText} from '../shared/feedback';
import {ITEMS, MULTI_SEPARATOR} from '../survey/core';
import {useRoomAction, useRoomQuery} from '../state/room';

const ONBOARDING = {
  entry: 'A01 진입',
  intro: 'A02 소개',
  connect: 'A03 서비스 연결',
  conditions: '이번 만남 조건',
  info: 'A04-1 기본 정보',
  review: 'A04-2 정보 확인',
  done: '마침',
};
const INVITE = {host: '주최자', none: '초대 전', pending: '응답 전', accepted: '수락', declined: '거절'};
const COND = {none: '-', saved: 'C01 저장된 조건', input: 'C02 조건 입력', submitted: '보냄'};
const RECOMMEND = {none: '-', region: '지역 정하는 중', provisional: '두 분 조건으로 추천', final: '모든 조건으로 추천'};
const WIDEN = {area: '지역 넓히기', budget: '예산 넓히기', waiting: '웨이팅 허용', keep: '그대로 둠'};
const VOTING = {none: '-', open: '투표 중', revote: '다시 투표 중', done: '확정'};

function voteText(person: Person): string {
  if (person.revote) return `다시 투표: ${PLACES[person.revote].name}`;
  if (person.votes.length === 0) return person.voteStarted ? '고르는 중' : '-';
  return `${person.votes.map((id) => PLACES[id].name).join(', ')}${person.voteDone ? ' (완료)' : ''}`;
}

/** 진행자 화면의 참가자 이름표입니다. 사전설문에서 이름을 적었으면 'P1 하늘', 아니면 'P1'입니다. */
function adminName(room: Room, id: UserId): string {
  const written = room.people[id].name?.trim();
  return written ? `${participantLabel(id)} ${written}` : participantLabel(id);
}

function hostText(room: Room): string {
  if (isHostChosen(room)) {
    const pick = room.hostPick;
    const how = pick?.state === 'done' ? (pick.byAi ? ' (GPT가 고름)' : ' (GPT 없이 점수로 고름)') : '';
    return `${adminName(room, hostOf(room))}${how}`;
  }
  if (room.hostPick) return '고르는 중';
  const answered = USER_IDS.filter((id) => room.people[id].survey).length;
  return `사전설문 ${answered}/${USER_IDS.length}명 답함`;
}

function roomRows(room: Room) {
  return [
    {label: '주최자', value: hostText(room)},
    {label: '주최자로 정한 이유', value: room.hostPick?.state === 'done' ? room.hostPick.reason : '-'},
    {label: '만남', value: room.meeting ? '만듦' : '-'},
    {label: '초대', value: room.invited ? '보냄' : '-'},
    {label: '추천', value: RECOMMEND[room.recommend]},
    {label: '뺀 후보', value: room.rejected ? `${PLACES[room.rejected.place].name} (${nameOf(room, room.rejected.by)})` : '-'},
    {label: '넓힌 조건', value: room.widened ? WIDEN[room.widened] : '-'},
    {label: '투표', value: VOTING[room.voting]},
    {label: '최종 장소', value: room.finalPlace ? PLACES[room.finalPlace].name : '-'},
    {label: '예약', value: room.reservation ? `${room.reservation.seat} · ${room.reservation.mood}` : '-'},
  ];
}

/** 진행자 비밀번호를 묻는 화면입니다. */
function PasswordGate({onPass}: {onPass: (password: string) => void}) {
  const check = useMutation({
    mutationFn: async (secret: string) => {
      const response = await fetch('/api/session', {cache: 'no-store', headers: {'x-admin-password': secret}});
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? '로그인할 수 없어요.');
    },
  });
  const [password, setPassword] = useState('');
  const submit = () => {
    if (!password || check.isPending) return;
    check.mutate(password, {onSuccess: () => onPass(password)});
  };

  return (
    <VStack gap={4} padding={6} width="100%" maxWidth={420} style={{marginBlock: 'auto'}}>
      <Heading level={1}>플레이스 관리자</Heading>
      <Text color="secondary">진행자 비밀번호를 넣어 주세요.</Text>
      <TextInput
        type="password"
        label="비밀번호"
        value={password}
        onChange={setPassword}
        onEnter={submit}
        autoComplete="current-password"
        hasAutoFocus
        status={check.isError ? {type: 'error', message: check.error.message} : undefined}
      />
      <Button variant="primary" label="들어가기" isDisabled={!password || check.isPending} onClick={submit} />
    </VStack>
  );
}

export default function AdminPage() {
  const client = useQueryClient();
  const [password, setPassword] = useState('');
  if (!password) return <PasswordGate onPass={setPassword} />;
  const Screen = new URLSearchParams(window.location.search).has('s') ? AdminBody : Dashboard;
  return (
    <Screen
      password={password}
      onExit={() => {
        setPassword('');
        client.clear();
      }}
    />
  );
}

function participantStage(room: Room, id: UserId) {
  const person = room.people[id];
  if (room.feedbackOpen) return person.feedback ? '참여 종료' : '사후설문 대기';
  if (!isHostChosen(room)) return person.survey ? '역할 배정 대기' : '사전설문 미제출';
  if (room.hostPick && !person.hostNoticeSeen) return '역할 안내';
  if (person.invite === 'declined') return '초대 거절';
  if (person.invite === 'none' && person.onboarding === 'entry') return '초대 대기';
  if (person.onboarding !== 'done') return ONBOARDING[person.onboarding];
  if (!room.invited) return id !== hostOf(room) ? '초대 대기' : room.meeting ? '동행자 초대' : '만남 만들기';
  if (person.invite === 'pending') return '초대 응답 대기';
  if (person.cond !== 'submitted') return COND[person.cond];
  if (room.reservation && id !== hostOf(room)) return person.reservedSeen ? '예약 확인 열람' : '예약 알림 발송';
  if (room.reservation) return '예약 완료';
  if (room.finalPlace) return id === hostOf(room) ? '예약 진행' : '예약 대기';
  if (room.voting === 'revote') return person.revote ? '재투표 완료' : '재투표 대기';
  if (person.voteDone) return '투표 완료';
  if (room.rejected && !room.widened) return room.rejected.by === id ? '조건 조정' : '조정 대기';
  if (room.recommend === 'final') return person.voteStarted ? '투표 중' : '후보 비교';
  if (room.recommend === 'provisional') return '먼저 추천받음';
  if (room.recommend === 'region') return id === hostOf(room) ? '지역 선택' : '지역 대기';
  return room.aggregateShown && id === hostOf(room) ? '추천 요청' : '조건 대기';
}

function stage(room: Room) {
  if (room.feedbackOpen) return USER_IDS.every((id) => room.people[id].feedback) ? '사후설문 종료' : '사후설문';
  if (!isHostChosen(room)) return room.hostPick ? '주최자 선정' : '사전설문';
  if (room.reservation) return '예약 완료';
  if (room.finalPlace) return '예약';
  if (room.voting !== 'none') return VOTING[room.voting];
  if (room.rejected && !room.widened) return '조건 조정';
  if (room.recommend !== 'none') return RECOMMEND[room.recommend];
  if (room.invited) return '초대 응답과 조건 수집';
  return room.meeting ? '동행자 초대' : '역할 안내와 만남 만들기';
}

function ParticipantLink({id}: {id: UserId}) {
  const [result, setResult] = useState('');
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(new URL(userLink(id), location.href).href);
      setResult('복사됨');
    } catch {
      setResult('링크 우클릭');
    }
    setTimeout(() => setResult(''), 2500);
  };
  return (
    <HStack gap={2} vAlign="center" wrap="wrap">
      <Link href={userLink(id)} isExternalLink newTabLabel="(새 탭에서 열림)">
        {participantLabel(id)}
      </Link>
      <Button size="sm" variant="secondary" label={result || '링크 복사'} onClick={copy} />
    </HStack>
  );
}

const PANELS = ['진행 요약', '사전설문', '사후설문', '투표 내역'];

function DetailTable({room}: {room: Room}) {
  const [panel, setPanel] = useState(PANELS[0]);
  const questions =
    panel === '사전설문'
      ? SURVEY.map((q) => ({
          question: `${q.number}. ${q.title}`,
          answer: (p: Person) => (p.survey ? answerText(p.survey, q.key) : '미제출'),
        }))
      : [
          ...RATINGS.map((q) => ({
            question: q.title,
            answer: (p: Person) => ratingText(p.feedback?.[q.key]),
          })),
          {question: COMMENT, answer: (p: Person) => p.feedback?.comment || '미응답'},
        ];
  return (
    <Card width="100%">
      <VStack gap={4}>
        <ChoiceChips
          type="single"
          label="상세 기록"
          options={PANELS.map((label) => ({label, value: label}))}
          value={panel}
          onChange={(next) => next && setPanel(next)}
        />
        {panel === '진행 요약' ? (
          <Table
            idKey="label"
            data={roomRows(room)}
            columns={[
              {key: 'label', header: '항목', width: pixel(200)},
              {key: 'value', header: '현재 상태'},
            ]}
          />
        ) : panel === '투표 내역' ? (
          <Table
            idKey="id"
            columns={[
              {key: 'name', header: '참가자'},
              {key: 'vote', header: '선택한 후보'},
            ]}
            data={USER_IDS.map((id) => ({id, name: adminName(room, id), vote: voteText(room.people[id])}))}
          />
        ) : (
          <Table
            idKey="question"
            verticalAlign="top"
            dividers="grid"
            columns={[{key: 'question', header: '질문'}, ...USER_IDS.map((id) => ({key: id, header: adminName(room, id)}))]}
            data={questions.map((q) => ({
              question: q.question,
              ...Object.fromEntries(USER_IDS.map((id) => [id, q.answer(room.people[id])])),
            }))}
          />
        )}
      </VStack>
    </Card>
  );
}

type ResetTarget = {scope: 'one'; rid: string; attempt: number} | {scope: 'all'};

function useParticipantReset(password: string, refresh: () => void) {
  const [target, setTarget] = useState<ResetTarget>();
  // 초기화는 설문 결과까지 지워 되돌릴 수 없으므로, 확인 문구를 직접 입력해야 누를 수 있습니다(개별은 '초기화', 전체는 '전체 초기화').
  // 개별 초기화도 그 참여자의 설문 결과를 모든 시도에서 지웁니다(2026-12-16 팀 요청).
  const [phrase, setPhrase] = useState('');
  const close = () => {setTarget(undefined); setPhrase('');};
  const client = useQueryClient();
  const action = useMutation({
    mutationFn: async (selection: ResetTarget): Promise<{reset: number; failed: number; cleared?: number}> => {
      const response = await fetch('/api/log', {
        method: 'PATCH',
        headers: {'Content-Type': 'application/json', 'x-admin-password': password},
        body: JSON.stringify(selection),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? '초기화하지 못했어요.');
      return data;
    },
    onSettled: () => {
      close();
      refresh();
      void client.invalidateQueries({queryKey: ['survey-preview']});
    },
  });
  const feedback = (
    <>
      {action.isError && <Banner status="error" title="초기화 실패" description={action.error.message} />}
      {action.data && <Text role="status" color="secondary">
        {action.variables?.scope === 'all' ? `${action.data.reset}명의 화면을 처음으로 되돌리고, ${action.data.cleared ?? 0}명의 설문 결과를 지웠어요.` : `${action.variables?.rid ?? ''} 참여자의 화면을 처음으로 되돌리고 설문 결과를 지웠어요.`}
        {action.data.failed > 0 && ` ${action.data.failed}명은 변경되지 않았어요. 현황을 확인해 주세요.`}
      </Text>}
      <Dialog aria-label="참여자 초기화 확인" isOpen={!!target} onOpenChange={open => {if (!open && !action.isPending) close();}} padding={5}>
        <VStack gap={4}>
          <Heading level={2}>{target?.scope === 'one' ? `${target.rid} · ${target.attempt}차를 초기화할까요?` : '모든 참여자를 초기화할까요?'}</Heading>
          {target?.scope === 'one' ? (
            <>
              <Text>이 참여자의 화면이 시작 화면으로 돌아가고, 이 참여자가 지금까지 남긴 설문 결과와 기록이 모두 지워져요. 다른 참여자의 결과는 그대로 남아요.</Text>
              <Banner status="warning" title="지운 설문 결과는 되돌릴 수 없어요"
                description="필요한 결과는 먼저 CSV로 내려받아 주세요. 계속하려면 아래에 ‘초기화’를 입력해 주세요." />
              <TextInput label="확인 문구" value={phrase} onChange={setPhrase} autoComplete="off" />
            </>
          ) : (
            <>
              <Text>제출을 마친 분을 포함한 모든 참여자의 화면이 시작 화면으로 돌아가고, 지금까지 모은 설문 결과와 기록이 모두 지워져요. 참여 현황 목록도 비워져요.</Text>
              <Banner status="warning" title="지운 설문 결과는 되돌릴 수 없어요"
                description="필요한 결과는 먼저 CSV로 내려받아 주세요. 계속하려면 아래에 ‘전체 초기화’를 입력해 주세요." />
              <TextInput label="확인 문구" value={phrase} onChange={setPhrase} autoComplete="off" />
            </>
          )}
          <HStack gap={2} hAlign="end">
            <Button label="취소" variant="outline" isDisabled={action.isPending} onClick={close} />
            <Button label="초기화하고 결과 지우기" variant="primary" isLoading={action.isPending}
              isDisabled={action.isPending || phrase !== (target?.scope === 'all' ? '전체 초기화' : '초기화')}
              onClick={() => target && action.mutate(target)} />
          </HStack>
        </VStack>
      </Dialog>
    </>
  );
  return {open: setTarget, feedback};
}

/**
 * 참여자 한 명을 아예 지웁니다(2026-12-16 재원 님 요청). 초기화와 달리 참여 현황 목록에서도 빠지고, 모든 시도의 설문 결과와 기록이 지워집니다.
 * 되돌릴 수 없으므로 확인 문구 '삭제'를 직접 입력해야 누를 수 있습니다.
 */
function useParticipantDelete(password: string, refresh: () => void) {
  const [rid, setRid] = useState<string>();
  const [phrase, setPhrase] = useState('');
  const close = () => {setRid(undefined); setPhrase('');};
  const client = useQueryClient();
  const action = useMutation({
    mutationFn: async (target: string): Promise<{deleted: number}> => {
      const response = await fetch('/api/log', {
        method: 'DELETE',
        headers: {'Content-Type': 'application/json', 'x-admin-password': password},
        body: JSON.stringify({rid: target}),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? '삭제하지 못했어요.');
      return data;
    },
    onSettled: () => {
      close();
      refresh();
      void client.invalidateQueries({queryKey: ['survey-preview']});
    },
  });
  const feedback = (
    <>
      {action.isError && <Banner status="error" title="삭제 실패" description={action.error.message} />}
      {action.isSuccess && <Text role="status" color="secondary">{action.variables} 참여자를 목록과 설문 결과에서 모두 지웠어요.</Text>}
      <Dialog aria-label="참여자 삭제 확인" isOpen={!!rid} onOpenChange={open => {if (!open && !action.isPending) close();}} padding={5}>
        <VStack gap={4}>
          <Heading level={2}>{rid} 참여자를 삭제할까요?</Heading>
          <Text>이 참여자의 모든 시도의 설문 결과, 대화와 투표 기록, 참여 현황이 모두 지워져요. 목록, 응답 미리보기, CSV에도 남지 않아요. 다른 참여자의 결과는 그대로 남아요.</Text>
          <Banner status="error" title="삭제하면 되돌릴 수 없어요"
            description="필요한 결과는 먼저 CSV로 내려받아 주세요. 계속하려면 아래에 ‘삭제’를 입력해 주세요." />
          <TextInput label="확인 문구" value={phrase} onChange={setPhrase} autoComplete="off" />
          <HStack gap={2} hAlign="end">
            <Button label="취소" variant="outline" isDisabled={action.isPending} onClick={close} />
            <Button label="삭제하기" variant="destructive" isLoading={action.isPending}
              isDisabled={action.isPending || phrase !== '삭제'}
              onClick={() => rid && action.mutate(rid)} />
          </HStack>
        </VStack>
      </Dialog>
    </>
  );
  return {open: setRid, feedback};
}

type PreviewRow = {attemptId: string; completed: boolean; answers: Record<string, string>};

function SurveyPreview({password}: {password: string}) {
  const [selection, setSelection] = useState<string | null>('all');
  const preview = useQuery({
    queryKey: ['survey-preview'],
    queryFn: async ({signal}): Promise<PreviewRow[]> => {
      const response = await fetch('/api/log?export=preview', {headers: {'x-admin-password': password}, cache: 'no-store', signal});
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? '설문 응답을 불러올 수 없어요.');
      return data.rows;
    },
    retry: false,
  });
  const rows = preview.data ?? [];
  const selected = rows.find(row => row.attemptId === selection);
  const shown = selected ? [selected] : rows;
  const questions = ITEMS.flatMap(item => {
    const values = shown.map(row => row.answers[item.id]).filter(Boolean);
    if (!values.length) return [];
    const counts = new Map<string, number>();
    for (const value of values) {
      for (const option of item.type === 'multi' ? value.split(MULTI_SEPARATOR) : [value]) {
        counts.set(option, (counts.get(option) ?? 0) + 1);
      }
    }
    const result = [...counts.entries()].sort(([a], [b]) => a.localeCompare(b, 'ko')).map(([value, count]) => {
      const label = item.type.startsWith('likert') ? value + '점' : value;
      return selected ? label : `${label} (${count}건)`;
    }).join(' · ');
    return [{...item, result, count: values.length}];
  });
  return (
    <VStack gap={3}>
      <HStack hAlign="between" vAlign="center" wrap="wrap" gap={2}>
        <Text weight="bold">응답 {rows.length}건 · 제출 완료 {rows.filter(row => row.completed).length}건</Text>
        <Button label="결과 새로고침" variant="ghost" size="sm" isLoading={preview.isFetching} onClick={() => void preview.refetch()} />
      </HStack>
      {preview.isError && <Banner status="error" title="미리보기 실패" description={preview.error.message} />}
      {preview.isSuccess && !rows.length && <Text color="secondary">아직 저장된 응답이 없어요.</Text>}
      {!!rows.length && <>
        <Selector label="참여자 및 시도" hasSearch searchPlaceholder="참여자 검색" value={selected?.attemptId ?? 'all'} onChange={setSelection}
          options={[{value: 'all', label: '전체 문항별 응답 분포'}, ...rows.map(row => ({
            value: row.attemptId, label: row.attemptId + (row.completed ? ' · 제출 완료' : ' · 미제출'),
          }))]} />
        <VStack key={selection} style={{maxHeight: '50dvh', overflowY: 'auto', overflowWrap: 'anywhere'}}>
          {questions.map(item => (
            <VStack key={item.id} paddingBlock={3} gap={1} style={{borderBlockStart: 'thin solid var(--color-border)'}}>
              <Text size="sm" color="secondary">{item.short ?? item.block} · {item.id} · {item.count}건</Text>
              <Text>{item.ko}</Text>
              <Text weight="bold" color="accent">{item.result}</Text>
            </VStack>
          ))}
        </VStack>
      </>}
    </VStack>
  );
}

function SurveyExportCard({password}: {password: string}) {
  const [busy, setBusy] = useState<SurveyExportKind>();
  const [message, setMessage] = useState<{isError: boolean; text: string}>();
  const save = async (kind: SurveyExportKind, label: string) => {
    setBusy(kind);
    setMessage(undefined);
    try {
      await downloadSurveyExport(kind, password);
      setMessage({isError: false, text: `${label} 파일을 저장했어요.`});
    } catch (error) {
      setMessage({isError: true, text: `${label} 파일을 받지 못했어요. ${(error as Error).message}`});
    } finally {
      setBusy(undefined);
    }
  };
  return (
    <Card width="100%">
      <VStack gap={3}>
        <VStack gap={1}>
          <Heading level={2}>전체 설문 결과</Heading>
          <Text color="secondary">중간·사후 설문을 시도별로 모았어요. 미제출 응답도 포함하며, 참여 동의만 한 경우는 제외해요. 초기화한 참여자의 결과는 지워져요.</Text>
        </VStack>
        <Button variant="primary" label="전체 설문 CSV 내려받기" isLoading={busy === 'responses'} isDisabled={!!busy}
          onClick={() => void save('responses', '전체 설문 CSV')} />
        <SurveyPreview password={password} />
        <Text size="sm" color="secondary">추가 분석 파일</Text>
        <HStack gap={2} wrap="wrap">
          {SURVEY_EXPORTS.filter(file => file.kind !== 'responses').map(({kind, label, description}) => (
            <Button
              key={kind}
              variant="secondary" size="sm"
              label={label}
              tooltip={description}
              isLoading={busy === kind}
              isDisabled={busy !== undefined}
              onClick={() => void save(kind, label)}
            />
          ))}
        </HStack>
        {message && (
          <Text size="sm" color={message.isError ? 'primary' : 'secondary'} role="status">
            {message.text}
          </Text>
        )}
      </VStack>
    </Card>
  );
}

function AdminBody({password, onExit}: {password: string; onExit: () => void}) {
  const query = useRoomQuery({password});
  const room = query.data;
  const reset = useParticipantReset(password, () => void query.refetch());
  const action = useRoomAction('admin', room?.createdAt);
  const [confirm, setConfirm] = useState<{type: 'reset' | 'openFeedback'; version: number}>();
  const [phrase, setPhrase] = useState('');
  const [download, setDownload] = useState<number>();
  const stale = query.isError || query.isPaused;
  const disabled = stale || action.isPending;
  const close = () => {
    setConfirm(undefined);
    setPhrase('');
  };
  const disconnected = query.error?.message.includes('비밀번호');
  const pre = USER_IDS.filter((id) => room?.people[id].survey).length;
  const post = USER_IDS.filter((id) => room?.people[id].feedback).length;
  const unread = room ? USER_IDS.filter((id) => room.people[id].invite === 'accepted' && !room.people[id].reservedSeen) : [];
  const resetting = confirm?.type === 'reset';
  const changed = confirm && confirm.version !== room?.version;

  return (
    <VStack width="100%" maxWidth={1200} padding={6} gap={5}>
      <HStack hAlign="between" vAlign="center" wrap="wrap" gap={3}>
        <VStack gap={1}>
          <Text color="accent" weight="bold" size="sm">
            플레이스 에이전트 · 플로우 A
          </Text>
          <Heading level={1}>플레이스 관리자</Heading>
        </VStack>
        <HStack gap={3} vAlign="center" wrap="wrap">
          <StatusChip
            kind={stale ? 'warning' : room ? 'done' : 'waiting'}
            label={stale ? '동기화 중단' : room ? '자동 갱신 중' : '연결 중'}
          />
          {!!query.dataUpdatedAt && (
            <Text color="secondary" size="sm">
              마지막 확인 {new Date(query.dataUpdatedAt).toLocaleTimeString('ko-KR', {hour12: false})}
            </Text>
          )}
          <Button label="나가기" variant="ghost" onClick={onExit} />
        </HStack>
      </HStack>
      {stale && (
        <Banner
          status="error"
          title="최신 상태를 확인할 수 없어요"
          description={
            disconnected ? '나간 뒤 비밀번호를 다시 입력해 주세요.' : '마지막으로 받은 기록이에요. 연결을 확인해 주세요.'
          }
        />
      )}
      {action.isError && <Banner status="error" title="변경하지 못했어요" description={action.error.message} />}
      <SurveyExportCard password={password} />
      {room?.session && !disconnected && (
        <Card width="100%">
          <VStack gap={2}>
            <HStack hAlign="between" vAlign="center" gap={2}>
              <Heading level={2}>현재 참여자</Heading>
              <Button label="개별 초기화" variant="outline" onClick={() => room.session && reset.open({
                scope: 'one', rid: 'R' + String(room.session.rid).padStart(3, '0'), attempt: room.session.attempt,
              })} />
            </HStack>
            {reset.feedback}
            <Text color="secondary">{room.session.device ?? '기기 정보 없음'}</Text>
            <Text>참여자 {room.session.rid} · {room.session.attempt}번째 진행</Text>
            <Text color="secondary">
              {room.reservation?.status === 'confirmed' ? '예약까지 마쳤어요. 설문 제출 여부는 아래 표시를 확인해 주세요.' :
                room.meeting ? '채팅에서 약속을 정하고 있어요.' : '시작 안내와 연결 설정을 확인하고 있어요.'}
            </Text>
            <SubmissionStatus password={password} attempt={room.session.attempt} />
          </VStack>
        </Card>
      )}
      {room && !room.session && !disconnected && (
        <>
          <Card width="100%">
            <VStack gap={4}>
              <HStack vAlign="center" hAlign="between" wrap="wrap" gap={3}>
                <VStack gap={1}>
                  <Heading level={2}>{stage(room)}</Heading>
                  <Text color="secondary">
                    사전 제출 {pre}/3명 · 사후 종료 {post}/3명 · 기록 {room.version}
                  </Text>
                </VStack>
                <HStack gap={2} wrap="wrap">
                  <Button
                    variant="secondary"
                    label="결과 CSV 저장"
                    isDisabled={disabled}
                    onClick={() => {
                      downloadResults(room);
                      setDownload(room.version);
                    }}
                  />
                  {!room.feedbackOpen && (
                    <Button
                      variant="primary"
                      label="사후설문 열기"
                      isDisabled={disabled || !pre || !!confirm}
                      onClick={() => setConfirm({type: 'openFeedback', version: room.version})}
                    />
                  )}
                </HStack>
              </HStack>
              {room.reservation && !room.feedbackOpen && unread.length > 0 && (
                <Text weight="medium">예약 확인을 아직 누르지 않은 동행자 · {unread.map(participantLabel).join(', ')}</Text>
              )}
              {download !== undefined && (
                <Text color="secondary" size="sm" role="status">
                  기록 {download} 다운로드를 요청했어요.{' '}
                  {download !== room.version
                    ? '새 기록이 있어요. 다시 저장해 주세요.'
                    : '파일에 세 사람의 행이 있는지 확인해 주세요.'}
                </Text>
              )}
              {confirm && !resetting && (
                <VStack gap={2}>
                  <Banner
                    status="warning"
                    title={room.reservation ? '예약 결과를 모두 확인했나요?' : '예약 전에 과업을 종료할까요?'}
                    description="세 화면이 사후설문으로 전환돼요. 작성 중인 내용은 사라지며 과업으로 돌아갈 수 없어요."
                  />
                  <HStack gap={2}>
                    <Button variant="secondary" label="취소" onClick={close} />
                    <Button
                      variant="primary"
                      label="과업 종료 및 설문 시작"
                      isDisabled={disabled}
                      onClick={() => action.mutate({action: {type: 'openFeedback'}, password}, {onSuccess: close})}
                    />
                  </HStack>
                </VStack>
              )}
              <Table
                idKey="id"
                columns={[
                  {key: 'link', header: '개별 링크', width: pixel(178), renderCell: (row) => <ParticipantLink id={row.id} />},
                  {key: 'name', header: '참가자'},
                  {
                    key: 'stage',
                    header: '진행 단계',
                    renderCell: (row) => (
                      <Text weight="bold" color="accent">
                        {row.stage}
                      </Text>
                    ),
                  },
                  {key: 'pre', header: '사전설문'},
                  {key: 'invite', header: '초대'},
                  {key: 'cond', header: '조건'},
                  {key: 'vote', header: '투표'},
                  {key: 'post', header: '사후설문'},
                ]}
                data={USER_IDS.map((id) => {
                  const p = room.people[id];
                  return {
                    id,
                    link: id,
                    name: adminName(room, id),
                    stage: participantStage(room, id),
                    pre: p.survey ? '제출' : '미제출',
                    invite: INVITE[p.invite],
                    cond: COND[p.cond],
                    vote: p.revote
                      ? '재투표 완료'
                      : room.voting === 'revote' && p.voteDone
                        ? '재투표 대기'
                        : p.voteDone
                          ? '완료'
                          : p.voteStarted
                            ? '고르는 중'
                            : '–',
                    post: room.feedbackOpen ? feedbackState(p) : '–',
                  };
                })}
              />
              <Text size="sm" color="secondary">
                진행 단계는 저장된 행동 기준이에요. 접속 여부는 각 기기에서 확인해 주세요. 링크는 한 사람에게 하나씩만 보내 주세요.
              </Text>
            </VStack>
          </Card>
          <DetailTable key={room.createdAt} room={room} />
        </>
      )}
      {room && !disconnected && (
        <>
          <Card width="100%">
            <VStack gap={3}>
              <HStack hAlign="between" vAlign="center" gap={3} wrap="wrap">
                <VStack gap={1}>
                  <Heading level={2}>다음 실험 준비</Heading>
                  <Text color="secondary">{room.session ? '이 참여자의 대화를 처음부터 다시 시작하고, 이 참여자의 설문 결과를 지워요.' : '초기화하면 세 사람의 설문과 대화, 투표 기록이 모두 지워져요.'}</Text>
                </VStack>
                <Button
                  variant="secondary"
                  label="처음으로 되돌리기"
                  isDisabled={disabled || !!confirm}
                  // 참여자 세션이 있으면 위 '개별 초기화'와 같은 길로 보냅니다. 방만 되돌리면 서버 행동 기록(room.log)이 남지 않습니다(2026-12-16 검수).
                  onClick={() => room.session
                    ? reset.open({scope: 'one', rid: 'R' + String(room.session.rid).padStart(3, '0'), attempt: room.session.attempt})
                    : setConfirm({type: 'reset', version: room.version})}
                />
              </HStack>
              {confirm && resetting && (
                <VStack gap={3}>
                  <Banner
                    status="warning"
                    title={changed ? '새 기록이 생겼어요. 취소하고 다시 확인해 주세요.' : '초기화하면 복구할 수 없어요'}
                    description={room.session ? '같은 주소에서 다시 시작하려면 아래에 ‘초기화’를 입력해 주세요.' : `사후설문 종료 ${post}/3명. 필요한 결과를 저장한 뒤 아래에 ‘초기화’를 입력해 주세요.`}
                  />
                  <TextInput label="확인 문구" value={phrase} onChange={setPhrase} autoComplete="off" />
                  <HStack gap={2}>
                    <Button variant="secondary" label="취소" onClick={close} />
                    <Button
                      variant="primary"
                      label="세 사람 기록 삭제"
                      isDisabled={disabled || changed || phrase !== '초기화'}
                      onClick={() =>
                        action.mutate(
                          {action: {type: 'reset', expectedVersion: confirm.version}, password},
                          {
                            onSuccess: () => {
                              close();
                              setDownload(undefined);
                            },
                          },
                        )
                      }
                    />
                  </HStack>
                </VStack>
              )}
            </VStack>
          </Card>
        </>
      )}
    </VStack>
  );
}

/** 개별 진행 화면(?s=)에서 이번 시도의 설문 제출 여부를 보여 줍니다. 현황판과 같은 서버 판단(isCompleted)을 씁니다. */
function SubmissionStatus({password, attempt}: {password: string; attempt: number}) {
  const sid = new URLSearchParams(window.location.search).get('s');
  const status = useQuery({
    queryKey: ['survey-preview', sid, attempt],
    enabled: Boolean(sid),
    queryFn: async ({signal}): Promise<PreviewRow | null> => {
      const response = await fetch('/api/log?export=preview&sid=' + encodeURIComponent(sid ?? ''), {headers: {'x-admin-password': password}, cache: 'no-store', signal});
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? '설문 응답을 불러올 수 없어요.');
      return (data.rows as PreviewRow[]).find(row => row.attemptId.endsWith('-' + attempt)) ?? null;
    },
    retry: false,
    refetchInterval: 15000,
  });
  if (!sid || status.isError) return null;
  const row = status.data;
  const count = row ? Object.keys(row.answers).filter(id => /^V[34]_/.test(id)).length : 0;
  return (
    <HStack gap={2} vAlign="center">
      <Text size="sm" color="secondary">설문</Text>
      <StatusChip kind={row?.completed ? 'done' : 'waiting'} label={status.isPending ? '확인 중' : row?.completed ? '제출 완료' : `미제출 · ${count}/20문항`} />
    </HStack>
  );
}

type SummaryRow = {device?: string; rid: string; attempt: number; startedAt: number; count: number; stage: string; completed: boolean};

function Dashboard({password, onExit}: {password: string; onExit: () => void}) {
  const [filter, setFilter] = useState('전체');
  const summary = useQuery({
    queryKey: ['admin-summary'],
    queryFn: async ({signal}): Promise<SummaryRow[]> => {
      const response = await fetch('/api/log?export=summary', {headers: {'x-admin-password': password}, cache: 'no-store', signal});
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? '현황을 불러올 수 없어요.');
      return data.rows;
    },
    retry: false,
    staleTime: 30000,
  });
  const reset = useParticipantReset(password, () => {
    setFilter('전체');
    void summary.refetch();
  });
  const remove = useParticipantDelete(password, () => void summary.refetch());
  const rows = summary.data ?? [];
  const submitted = rows.filter(row => row.completed).length;
  const filtered = rows.filter(row => filter === '전체' || row.completed === (filter === '제출 완료'));
  return (
    <VStack width="100%" maxWidth="64rem" padding={4} gap={4}>
      <HStack wrap="wrap" vAlign="center" hAlign="between" gap={2}>
        <VStack gap={1}>
          <Text color="accent" weight="bold">플레이스 에이전트</Text>
          <Heading level={1}>참여 현황</Heading>
        </VStack>
        <HStack gap={2}>
          <Button label="새로고침" variant="outline" isLoading={summary.isFetching} onClick={() => void summary.refetch()} />
          <Button label="나가기" variant="ghost" onClick={onExit} />
        </HStack>
      </HStack>
      {summary.isError && <Banner status="error" title="현황을 불러올 수 없어요" description={summary.error.message} />}
      <Card width="100%">
        <VStack gap={4}>
          <HStack hAlign="between" vAlign="center" wrap="wrap" gap={2}>
            <Text color="secondary" size="sm">최근 참여자 최대 100명 · 현재 시도 기준</Text>
            <Button label="전체 초기화" variant="outline" size="sm" isDisabled={!summary.isSuccess}
              onClick={() => reset.open({scope: 'all'})} />
          </HStack>
          {reset.feedback}
          {remove.feedback}
          <HStack hAlign="between" gap={2}>
            {['전체', '진행 중', '제출 완료'].map((label, i) => (
              <VStack key={label} gap={1} style={{flex: 1}}>
                <Text color="secondary">{label}</Text>
                <Text size="xl" weight="bold" color={i === 2 ? 'accent' : 'primary'}>
                  {summary.data ? [rows.length, rows.length - submitted, submitted][i] + '명' : '–'}
                </Text>
              </VStack>
            ))}
          </HStack>
          <ChoiceChips type="single" label="제출 상태" options={['전체', '진행 중', '제출 완료'].map(label => ({label, value: label}))}
            value={filter} onChange={value => setFilter(value ?? '전체')} />
          <VStack style={{maxHeight: '44dvh', overflowY: 'auto'}}>
            {!filtered.length && <Text color="secondary">{summary.isFetching ? '불러오는 중' : '표시할 참여자가 없어요.'}</Text>}
            {filtered.map(row => (
              <HStack key={row.rid} vAlign="center" gap={2} hAlign="between" wrap="wrap" paddingBlock={3}
                style={{borderBlockStart: 'thin solid var(--color-border)'}}>
                <VStack gap={1}>
                  <Text weight="bold">{row.rid} · {row.attempt}차</Text>
                  <Text size="sm">{row.device ?? '기기 정보 없음'}</Text>
                  <Text size="sm" color="secondary">{new Date(row.startedAt).toLocaleString('ko-KR', {dateStyle: 'short', timeStyle: 'short'})}</Text>
                </VStack>
                <HStack gap={2} vAlign="center">
                  <Text size="sm">{row.count}/20</Text>
                  <StatusChip kind={row.completed ? 'done' : 'waiting'} label={row.stage} />
                  <Button label="초기화" variant="outline" size="sm" onClick={() => reset.open({scope: 'one', rid: row.rid, attempt: row.attempt})} />
                  <Button label="삭제" variant="destructive" size="sm" onClick={() => remove.open(row.rid)} />
                </HStack>
              </HStack>
            ))}
          </VStack>
        </VStack>
      </Card>
      <SurveyExportCard password={password} />
    </VStack>
  );
}
