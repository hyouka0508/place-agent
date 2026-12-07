/**
 * 진행자 화면입니다(?user=admin). 세 참가자가 어디까지 왔는지 보고, UT 사이에 방을 처음 상태로 되돌립니다.
 * 휴대폰 틀이 아니라 넓은 화면에서 봅니다.
 *
 * 처음에 진행자 비밀번호(Vercel 환경 변수 ADMIN_PASSWORD)를 묻습니다. 맞으면 이 탭을 닫을 때까지 다시 묻지 않습니다.
 * 내 컴퓨터의 개발 서버에서 ADMIN_PASSWORD를 넣지 않았으면 아무 글이나 넣어도 들어갑니다.
 */
import {useState} from 'react';
import {Banner} from '@astryxdesign/core/Banner';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {Heading} from '@astryxdesign/core/Heading';
import {HStack} from '@astryxdesign/core/HStack';
import {Link} from '@astryxdesign/core/Link';
import {VStack} from '@astryxdesign/core/Stack';
import {Table} from '@astryxdesign/core/Table';
import {Text} from '@astryxdesign/core/Text';
import {TextInput} from '@astryxdesign/core/TextInput';
import {USER_IDS, participantLabel, userLink, type UserId} from '../shared/people';
import {PLACES} from '../shared/places';
import {hostOf, isHostChosen, nameOf, type Person, type Room} from '../shared/room';
import {SURVEY, answerText} from '../shared/survey';
import {readAdminPassword, saveAdminPassword, useRoomAction, useRoomQuery} from '../state/room';

const ONBOARDING = {entry: 'A01 진입', intro: 'A02 소개', connect: 'A03 서비스 연결', info: 'A04-1 기본 정보', review: 'A04-2 정보 확인', done: '마침'};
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

/** 진행자 화면의 참가자 이름표입니다. 사전설문에서 이름을 적었으면 'P1 김하늘', 아니면 'P1'입니다. */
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
  const check = useRoomAction('admin');
  const [password, setPassword] = useState('');
  const submit = () => {
    if (!password) return;
    check.mutate({action: {type: 'checkAdmin'}, password}, {onSuccess: () => onPass(password)});
  };

  return (
    <VStack gap={4} padding={6} width="100%" maxWidth={420}>
      <Heading level={1}>진행자 화면</Heading>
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
  const [password, setPassword] = useState(readAdminPassword);
  if (!password) {
    return (
      <PasswordGate
        onPass={(value) => {
          saveAdminPassword(value);
          setPassword(value);
        }}
      />
    );
  }
  return (
    <AdminBody
      password={password}
      onDenied={() => {
        saveAdminPassword('');
        setPassword('');
      }}
    />
  );
}

function AdminBody({password, onDenied}: {password: string; onDenied: () => void}) {
  const query = useRoomQuery();
  const action = useRoomAction('admin');
  const [isConfirming, setIsConfirming] = useState(false);
  const room = query.data;

  return (
    <VStack gap={6} padding={6} width="100%" maxWidth={960}>
      <HStack hAlign="between" vAlign="center" gap={4}>
        <Heading level={1}>진행자 화면</Heading>
        {isConfirming ? (
          <HStack gap={2} vAlign="center">
            <Text>세 참가자의 진행을 모두 지웁니다.</Text>
            <Button variant="secondary" label="취소" onClick={() => setIsConfirming(false)} />
            <Button
              variant="primary"
              label="되돌리기"
              isDisabled={action.isPending}
              onClick={() => {
                // 비밀번호가 바뀌었으면 다시 묻습니다.
                action.mutate(
                  {action: {type: 'reset'}, password},
                  {onError: (error) => error.message.includes('비밀번호') && onDenied()},
                );
                setIsConfirming(false);
              }}
            />
          </HStack>
        ) : (
          <Button variant="primary" label="처음으로 되돌리기" onClick={() => setIsConfirming(true)} />
        )}
      </HStack>

      {query.isError && <Banner status="error" title="방을 불러오지 못했어요" description={query.error.message} />}
      {action.isError && <Banner status="error" title="되돌리지 못했어요" description={action.error.message} />}

      <HStack gap={4} wrap="wrap">
        {USER_IDS.map((id) => (
          <Link key={id} href={userLink(id)} isExternalLink newTabLabel="(새 탭에서 열림)">
            {`${room ? adminName(room, id) : participantLabel(id)} 화면 열기`}
          </Link>
        ))}
      </HStack>

      {room && (
        <>
          <Card width="100%">
            <VStack gap={3}>
              <Heading level={2}>참가자</Heading>
              <Table
                columns={[
                  {key: 'name', header: '참가자'},
                  {key: 'onboarding', header: '온보딩'},
                  {key: 'invite', header: '초대'},
                  {key: 'cond', header: '조건'},
                  {key: 'vote', header: '투표'},
                ]}
                idKey="id"
                data={USER_IDS.map((id) => {
                  const person = room.people[id];
                  return {
                    id,
                    name: adminName(room, id),
                    onboarding: ONBOARDING[person.onboarding],
                    invite: INVITE[person.invite],
                    cond: COND[person.cond],
                    vote: voteText(person),
                  };
                })}
              />
            </VStack>
          </Card>
          <Card width="100%">
            <VStack gap={3}>
              <Heading level={2}>사전설문</Heading>
              <Table
                columns={[
                  {key: 'question', header: '질문'},
                  ...USER_IDS.map((id) => ({key: id, header: adminName(room, id)})),
                ]}
                idKey="key"
                data={SURVEY.map((question) => ({
                  key: question.key,
                  question: `${question.number}. ${question.title}`,
                  ...Object.fromEntries(
                    USER_IDS.map((id) => {
                      const survey = room.people[id].survey;
                      return [id, survey ? answerText(survey, question.key) : '-'];
                    }),
                  ),
                }))}
              />
            </VStack>
          </Card>
          <Card width="100%">
            <VStack gap={3}>
              <Heading level={2}>공유 상태 (번호 {room.version})</Heading>
              <Table
                columns={[
                  {key: 'label', header: '항목'},
                  {key: 'value', header: '값'},
                ]}
                idKey="label"
                data={roomRows(room)}
              />
            </VStack>
          </Card>
        </>
      )}
    </VStack>
  );
}
