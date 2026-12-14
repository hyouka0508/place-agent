/**
 * 실험 전에 앱 안에서 받는 사전설문 화면입니다(2026-12-07 팀 요청). 온보딩(A01)보다 먼저 나옵니다.
 *
 * 1. 이름을 적고 질문 5개(src/shared/survey.ts)에 답한 뒤 '보내기'를 누릅니다. 이름은 이후 화면과 에이전트의 말에 씁니다.
 * 2. 세 사람이 모두 답할 때까지 기다립니다. 모두 답하면 서버가 GPT에게 주최자를 고르게 합니다(useHostPick).
 * 3. 정한 주최자를 알려 줍니다. 주최자에게는 고른 이유를 보여 주고, 다른 두 사람에게는 누가 주최하는지만 알려 줍니다.
 *    '시작하기'를 누르면 온보딩 첫 화면(A01)으로 갑니다.
 */
import {useState} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {HStack} from '@astryxdesign/core/HStack';
import {SelectableCard} from '@astryxdesign/core/SelectableCard';
import {Spinner} from '@astryxdesign/core/Spinner';
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {TextArea} from '@astryxdesign/core/TextArea';
import {TextInput} from '@astryxdesign/core/TextInput';
import {CardTitle} from '../components/cards';
import {ChoiceChips} from '../components/chips';
import {OnboardingFrame, OnboardingTitle} from '../components/onboarding';
import SelectionMark from '../components/SelectionMark';
import {RATINGS, COMMENT, type Feedback} from '../shared/feedback';
import {USER_IDS, participantLabel} from '../shared/people';
import {isHostChosen, nameOf} from '../shared/room';
import {ETC, SURVEY, UNUSED, isCompleteSurvey, type SurveyAnswers, type SurveyKey, type SurveyQuestion} from '../shared/survey';
import {useChat, useHostPick} from '../state/room';

export default function SurveyScreen() {
  const {room, me} = useChat();
  useHostPick(room);
  if (!room.people[me].surveySubmitted) return <SurveyForm />;
  if (!isHostChosen(room)) return <SurveyWaiting />;
  return <HostNotice />;
}

/* ---------- 1. 질문 ---------- */

type Draft = Record<SurveyKey, string[]>;
const EMPTY: Draft = {visits: [], uses: [], role: [], gather: [], decide: []};
const LABEL_STYLE = {color: 'var(--pa-color-text-mid)'};

function toAnswers(draft: Draft, etc: Partial<Record<SurveyKey, string>>): SurveyAnswers {
  const one = (key: SurveyKey) => draft[key][0] ?? '';
  // '기타'를 고른 질문의 글만 보냅니다.
  const etcText = Object.fromEntries(
    SURVEY.filter((question) => question.hasEtc && draft[question.key].includes(ETC) && etc[question.key]?.trim()).map(
      (question) => [question.key, etc[question.key]?.trim() ?? ''],
    ),
  );
  return {
    visits: one('visits'),
    uses: draft.uses,
    role: one('role'),
    gather: draft.gather,
    decide: one('decide'),
    etc: Object.keys(etcText).length > 0 ? etcText : undefined,
  };
}

function SurveyForm() {
  const {me, send, isSending} = useChat();
  const [draft, setDraft] = useState<Draft>(EMPTY);
  const [etc, setEtc] = useState<Partial<Record<SurveyKey, string>>>({});
  const [name, setName] = useState('');
  const answers = toAnswers(draft, etc);
  const missing = SURVEY.filter((question) => draft[question.key].length === 0);
  const hasName = name.trim() !== '';

  return (
    <OnboardingFrame
      section={`${participantLabel(me)} · 사전설문`}
      footer={
        <Button
          variant="primary"
          size="lg"
          label={
            !hasName
              ? '별명을 적어 주세요'
              : missing.length
                ? `${missing[0].number}부터 답해 주세요 · ${missing.length}개 남음`
                : '보내기'
          }
          width="100%"
          isDisabled={isSending || !hasName || !isCompleteSurvey(answers)}
          onClick={() => send({type: 'submitSurvey', name: name.trim(), isNickname: true, answers})}
        />
      }
    >
      <OnboardingTitle
        title="평소 약속을 어떻게 잡나요?"
        description="세 분의 답을 바탕으로 주최자를 정해요. 답은 진행자가 확인하며 역할을 정할 때 AI가 읽을 수 있어요."
      />
      <VStack paddingInline={4} paddingBlockEnd={4}>
        {/* 이름 칸의 이름은 질문과 같은 모양(16/22 굵기 700)으로 위에 씁니다. */}
        <VStack gap={2} paddingBlock={4}>
          <VStack gap={1.5}>
            <Text weight="bold" color="inherit" style={LABEL_STYLE}>
              별명
            </Text>
            <Text size="sm" color="secondary">
              8자 이내로 적어 주세요. 다른 두 분도 볼 수 있어요. 실명과 연락처는 적지 마세요.
            </Text>
          </VStack>
          <TextInput
            label="별명"
            isLabelHidden
            value={name}
            onChange={(next) => setName(Array.from(next).slice(0, 8).join(''))}
            placeholder="예: 하늘"
            autoComplete="off"
            width="100%"
          />
        </VStack>
        {SURVEY.map((question) => (
          <QuestionBlock
            key={question.key}
            question={question}
            value={draft[question.key]}
            onChange={(value) => setDraft({...draft, [question.key]: value})}
            etc={etc[question.key] ?? ''}
            onEtcChange={(text) => setEtc({...etc, [question.key]: text})}
          />
        ))}
      </VStack>
    </OnboardingFrame>
  );
}

type QuestionBlockProps = {
  question: SurveyQuestion;
  value: string[];
  onChange: (value: string[]) => void;
  etc: string;
  onEtcChange: (text: string) => void;
};

function QuestionBlock({question, value, onChange, etc, onEtcChange}: QuestionBlockProps) {
  const isSingle = question.type === 'single';
  const label = `${question.number}. ${question.title}`;
  return (
    <VStack gap={2} paddingBlock={4}>
      {/* 질문은 칩 묶음 이름(Field Label 16/22 굵기 700), 고르는 방법은 그 아래 설명 글(14/19)입니다. */}
      <VStack gap={1.5}>
        <Text weight="bold" color="inherit" style={LABEL_STYLE}>
          {label}
        </Text>
        <Text size="sm" color="secondary">
          {isSingle ? '하나만 골라 주세요' : '해당하는 항목을 모두 골라 주세요'}
        </Text>
      </VStack>
      {question.isLong ? (
        <VStack gap={2}>
          {question.options.map((option) => {
            const isSelected = value.includes(option);
            const toggle = () =>
              onChange(isSingle ? [option] : isSelected ? value.filter((item) => item !== option) : [...value, option]);
            return (
              <SelectableCard key={option} label={option} isSelected={isSelected} onChange={toggle} padding={4} width="100%">
                <HStack gap={2} vAlign="center">
                  <Text weight="medium" color={isSelected ? 'accent' : 'primary'} style={{flex: '1 1 0'}}>
                    {option}
                  </Text>
                  <SelectionMark isSelected={isSelected} shape={isSingle ? 'circle' : 'check'} />
                </HStack>
              </SelectableCard>
            );
          })}
        </VStack>
      ) : isSingle ? (
        <ChoiceChips
          label={label}
          type="single"
          options={question.options.map((option) => ({value: option, label: option}))}
          value={value[0] ?? ''}
          onChange={(next) => next && onChange([next])}
        />
      ) : (
        <ChoiceChips
          label={label}
          type="multiple"
          options={question.options.map((option) => ({value: option, label: option}))}
          value={value}
          onChange={(next) => {
            if (next.includes(UNUSED) && !value.includes(UNUSED)) onChange([UNUSED]);
            else onChange(next.filter((item) => item !== UNUSED));
          }}
        />
      )}
      {question.hasEtc && value.includes(ETC) && (
        <TextInput
          label={`${question.number} 기타`}
          isLabelHidden
          value={etc}
          onChange={(text) => onEtcChange(text.slice(0, 100))}
          placeholder="기타 내용 (선택, 100자 이내)"
          width="100%"
        />
      )}
    </VStack>
  );
}

/* ---------- 2. 기다리기 ---------- */

function SurveyWaiting() {
  const {room, me} = useChat();
  const answered = USER_IDS.filter((id) => room.people[id].surveySubmitted).length;
  const isPicking = room.hostPick !== undefined;
  return (
    <VStack height="100%" hAlign="center" vAlign="center" gap={4} paddingInline={4}>
      <Text color="accent" weight="bold">
        {participantLabel(me)} · 사전설문
      </Text>
      <Spinner aria-label={isPicking ? '주최자를 고르는 중' : '답을 기다리는 중'} />
      <VStack gap={1.5} hAlign="center">
        <Text as="h1" size="xl" weight="bold" justify="center">
          {isPicking ? '답에 맞춰 역할을 정하고 있어요' : '답을 보냈어요'}
        </Text>
        <Text color="secondary" justify="center">
          {isPicking ? '잠시만 기다려 주세요.' : `${USER_IDS.length}명 중 ${answered}명이 답했어요. 모두 답하면 역할을 정해요.`}
        </Text>
      </VStack>
    </VStack>
  );
}

/* ---------- 3. 주최자 안내 ---------- */

function HostNotice() {
  const {room, me, host, send, isSending} = useChat();
  const isHost = me === host;
  const reason = room.hostPick?.state === 'done' ? room.hostPick.reason : '';
  const hostName = nameOf(room, host);

  return (
    <OnboardingFrame
      footer={
        <Button
          variant="primary"
          size="lg"
          label="시작하기"
          width="100%"
          isDisabled={isSending}
          onClick={() => send({type: 'closeHostNotice'})}
        />
      }
    >
      <OnboardingTitle
        title={isHost ? '이번 만남은 내가 주최해요' : `이번 만남은 ${hostName} 님이 주최해요`}
        description={
          isHost
            ? '만남을 만들고 친구를 초대한 뒤, 함께 장소를 정하고 예약해 주세요'
            : `${hostName} 님이 초대하면 함께 장소를 정해 주세요`
        }
      />
      {isHost && reason && (
        <VStack paddingInline={4}>
          <Card width="100%">
            <CardTitle title="주최자로 정한 이유" description={reason} />
          </Card>
        </VStack>
      )}
    </OnboardingFrame>
  );
}

/** 진행자가 과업을 마친 뒤에만 엽니다. 미응답, 미경험, 전체 건너뛰기를 구분합니다. */
export function FeedbackScreen() {
  const {room, me, send, isSending} = useChat();
  const [answers, setAnswers] = useState<Feedback>({});
  const [comment, setComment] = useState('');
  const [confirmSkip, setConfirmSkip] = useState(false);
  const empty = !comment.trim() && RATINGS.every(({key}) => answers[key] === undefined);
  if (room.people[me].feedbackSubmitted) {
    return (
      <VStack height="100%" hAlign="center" vAlign="center" gap={3} paddingInline={5}>
        <Text weight="bold" color="accent">
          {participantLabel(me)} · 사후설문 완료
        </Text>
        <Text as="h1" size="xl" weight="bold">
          참여해 주셔서 고맙습니다
        </Text>
        <Text color="secondary">진행자의 안내를 기다려 주세요.</Text>
      </VStack>
    );
  }
  return (
    <OnboardingFrame
      section={`${participantLabel(me)} · 사후설문`}
      footer={
        <Button
          variant="primary"
          size="lg"
          label={empty ? (confirmSkip ? '응답 없이 마치기' : '건너뛰기') : '답변 제출하기'}
          isDisabled={isSending}
          onClick={() => {
            if (empty && !confirmSkip) return setConfirmSkip(true);
            send({type: 'submitFeedback', answers: comment.trim() ? {...answers, comment: comment.trim()} : answers});
          }}
        />
      }
    >
      <OnboardingTitle
        title="이번 경험은 어땠나요?"
        description="서로 이야기하기 전에 각자 답해 주세요. 모든 질문은 선택 사항이에요. 진행자가 답을 확인하며 제출한 뒤에는 수정할 수 없어요."
      />
      <VStack gap={6} paddingInline={4} paddingBlockEnd={4}>
        {RATINGS.map(({key, title, low, high}, index) => (
          <VStack key={key} gap={2}>
            <Text weight="bold">
              {index + 1}. {title}
            </Text>
            <HStack hAlign="between" wrap="wrap" gap={1}>
              <Text color="secondary" size="sm">
                1 · {low}
              </Text>
              <Text color="secondary" size="sm">
                5 · {high}
              </Text>
            </HStack>
            <ChoiceChips
              label={title}
              type="single"
              options={[1, 2, 3, 4, 5, 0].map((v) => ({value: String(v), label: v ? String(v) : '경험하지 않음'}))}
              value={String(answers[key] ?? '')}
              onChange={(v) => {
                setConfirmSkip(false);
                setAnswers({...answers, [key]: v ? Number(v) : undefined});
              }}
            />
          </VStack>
        ))}
        <TextArea
          label={COMMENT}
          description="개인정보는 적지 마세요. 300자 이내로 적어 주세요."
          htmlMaxLength={300}
          rows={4}
          value={comment}
          onChange={(next) => {
            setConfirmSkip(false);
            setComment(next);
          }}
        />
      </VStack>
    </OnboardingFrame>
  );
}
