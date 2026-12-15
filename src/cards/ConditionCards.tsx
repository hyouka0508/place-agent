/**
 * 조건 모으기 카드입니다(C01~C03). 참가자마다 따로 보고, 자세한 조건은 본인에게만 보입니다.
 *
 * - SavedConditionsCard (C01 저장된 조건 확인): 저장된 조건. '그대로 쓰기'로 다음 단계로 갑니다.
 *   '고치기'를 누른 뒤 입력창에 쓴 말로 조건을 고치면 GPT 답 아래에 이 카드가 다시 붙습니다(설명 글이 바뀝니다).
 * - ConditionInputCard (2판 조건 입력): 출발지, 이동 수단, 예산, 먹고 싶은 것, 빼고 싶은 것 순서. 보내면 setConditions
 * - MySubmittedCard (C03 조건 제출 완료): 내가 보낸 조건과 진행 상황 띠
 */
import {useState} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {ButtonRow, CardTitle, InfoRow, StatusBand} from '../components/cards';
import {ChoiceChips} from '../components/chips';
import {HStack} from '@astryxdesign/core/HStack';
import {AVOID_OPTIONS, BUDGET_OPTIONS, FOOD_OPTIONS, PEOPLE, TRANSPORT_LABEL, budgetText, type Conditions, type Profile, type Transport} from '../shared/people';
import {HOST_ORIGINS, ORIGINS, isOriginId, type OriginId} from '../shared/v2/travel';
import {invitedPeople, joinNames, loadedPrefs, nameOf, notSubmitted, submitted, wantedFoods} from '../shared/room';
import {useChat} from '../state/room';
import {useIsLatest} from './cardHelpers';

const ANY_FOOD = '상관없어요';

function withoutNone(items: string[]): string[] {
  return items.filter((item) => item !== '없음');
}

function ProfileRows({profile}: {profile: Profile}) {
  return (
    <VStack gap={3}>
      <InfoRow label="이동 수단" value={profile.transport} />
      <InfoRow label="못 먹는 음식" value={withoutNone(profile.cantEat).join(', ') || '없음'} />
      <InfoRow label="피하는 것" value={withoutNone(profile.avoid).join(', ') || '없음'} />
      <InfoRow label="예산" value={budgetText(profile.budget)} />
    </VStack>
  );
}

export function SavedConditionsCard({entryId}: {entryId: number}) {
  const {room, me, send, isSending} = useChat();
  const person = room.people[me];
  const isActive = useIsLatest(entryId, 'savedConditions') && person.cond === 'saved';
  // '고치기' 뒤에 입력창으로 고치면 GPT 답 아래에 이 카드가 다시 붙습니다(server/chat-service.ts). 그때는 설명을 바꿉니다.
  const isEdited = person.feed.some((entry) => entry.id === entryId && entry.from === 'agent' && entry.gpt !== undefined);

  // 출발 장소를 고르는 칩은 2026-12-05 팀 요청으로 뺐습니다. 처음에 정한 출발 장소를 그대로 씁니다.
  return (
    <Card width="100%">
      <VStack gap={5}>
        <CardTitle
          title="저장된 조건"
          description={isEdited ? '말씀하신 대로 고쳤어요. 이번 만남에 이대로 쓸까요?' : '처음에 정리한 정보예요. 이번 만남에도 그대로 쓸까요?'}
        />
        <ProfileRows profile={person.profile} />
        <ButtonRow>
          <Button
            variant="secondary"
            label="고치기"
            width="100%"
            isDisabled={!isActive || isSending}
            onClick={() => send({type: 'editSaved'})}
          />
          <Button
            variant="primary"
            label="그대로 쓰기"
            width="100%"
            isDisabled={!isActive || isSending}
            onClick={() => send({type: 'useSaved', start: person.start ?? PEOPLE[me].start})}
          />
        </ButtonRow>
      </VStack>
    </Card>
  );
}

/**
 * 2판 조건 카드입니다. 출발지 → 이동 수단 → 예산 → 먹고 싶은 것 → 빼고 싶은 것 순서로, 앞의 항목일수록 크게 보입니다(2026-12-15 사용자 결정).
 * 처음에는 내 조건(없으면 기본값)으로 채워 둡니다. 보내면 setConditions로 서버에 갑니다.
 */
export function ConditionInputCard({entryId}: {entryId: number}) {
  const {room, me, send, isSending} = useChat();
  const person = room.people[me];
  const base: Conditions = person.conditions ?? {start: 'jamsil', transport: 'transit', budget: '2~3만원', foods: [], avoid: [], hidden: []};
  const [start, setStart] = useState<OriginId>(base.start);
  const [transport, setTransport] = useState<Transport>(base.transport);
  const [budget, setBudget] = useState(base.budget);
  const [foods, setFoods] = useState<string[]>(base.foods);
  const [avoid, setAvoid] = useState<string[]>(base.avoid);
  const isLatest = useIsLatest(entryId, 'conditionInput');
  const isActive = isLatest && room.voting === 'none';
  const isEdit = person.cond === 'submitted';
  const origins = HOST_ORIGINS.includes(base.start as (typeof HOST_ORIGINS)[number]) ? HOST_ORIGINS : [base.start, ...HOST_ORIGINS];

  return (
    <Card width="100%">
      <VStack gap={5}>
        <VStack gap={2}>
          <Text size="lg" weight="bold">
            어디서 출발하세요?
          </Text>
          <ChoiceChips
            label="출발지"
            type="single"
            value={start}
            onChange={(v) => isActive && v && isOriginId(v) && setStart(v)}
            options={origins.map((id) => ({value: id, label: ORIGINS[id].name}))}
          />
        </VStack>
        <VStack gap={2}>
          <Text weight="bold">이동 수단</Text>
          <ChoiceChips
            label="이동 수단"
            type="single"
            value={transport}
            onChange={(v) => isActive && (v === 'transit' || v === 'car') && setTransport(v)}
            options={(['transit', 'car'] as const).map((t) => ({value: t, label: TRANSPORT_LABEL[t]}))}
          />
        </VStack>
        <VStack gap={2}>
          <Text weight="bold">예산 (1인)</Text>
          <ChoiceChips
            label="예산"
            type="single"
            value={budget}
            onChange={(v) => isActive && v && setBudget(v)}
            options={BUDGET_OPTIONS.map((b) => ({value: b, label: b}))}
          />
        </VStack>
        <VStack gap={2}>
          <HStack gap={2} vAlign="center">
            <Text size="sm" weight="bold">
              먹고 싶은 것
            </Text>
            <Text size="xsm" color="secondary">
              여러 개 고를 수 있어요
            </Text>
          </HStack>
          <ChoiceChips
            label="먹고 싶은 것"
            type="multiple"
            value={foods}
            onChange={(v) => isActive && setFoods(v)}
            options={FOOD_OPTIONS.map((f) => ({value: f, label: f}))}
          />
        </VStack>
        <VStack gap={2}>
          <Text size="sm" weight="bold">
            빼고 싶은 것
          </Text>
          <ChoiceChips
            label="빼고 싶은 것"
            type="multiple"
            value={avoid}
            onChange={(v) => isActive && setAvoid(v)}
            options={AVOID_OPTIONS.map((f) => ({value: f, label: f}))}
          />
        </VStack>
        <Button
          variant="primary"
          label={isEdit ? '이 조건으로 바꾸기' : '조건 보내기'}
          width="100%"
          isDisabled={!isActive || isSending}
          onClick={() =>
            send({
              type: 'setConditions',
              conditions: {
                start,
                transport,
                budget: budget as (typeof BUDGET_OPTIONS)[number],
                foods: foods as (typeof FOOD_OPTIONS)[number][],
                avoid: avoid as (typeof AVOID_OPTIONS)[number][],
                hidden: base.hidden,
              },
            })
          }
        />
      </VStack>
    </Card>
  );
}

export function MySubmittedCard({entryId}: {entryId: number}) {
  const {room, me, send, isSending, host} = useChat();
  const person = room.people[me];
  const isActive = useIsLatest(entryId, 'mySubmitted') && person.cond === 'submitted' && room.recommend === 'none';
  const total = invitedPeople(room).length;
  const done = submitted(room).length;
  const missing = notSubmitted(room);
  // '불러온 내 취향'에서 뺀 것은 보여 주지 않습니다.
  const kept = loadedPrefs(person, me);
  const mood = PEOPLE[me].likes[0];
  const avoid = kept.filter((item) => item !== mood).map((item) => item.replace(/ (제외|피하기)$/, ''));

  return (
    <VStack gap={3}>
      <Card width="100%">
        <VStack gap={5}>
          <CardTitle title="내가 보낸 조건" description="자세한 내용은 나에게만 보여요. 다른 분에게는 공개한 조건만 전달돼요." />
          <VStack gap={3}>
            <InfoRow label="먹고 싶은 것" value={wantedFoods(person).join(', ') || ANY_FOOD} />
            <InfoRow label="분위기" value={kept.includes(mood) ? mood : '상관없어요'} />
            <InfoRow label="피하는 것" value={avoid.join(', ') || '없음'} />
            <InfoRow label="예산" value={budgetText(person.profile.budget)} />
          </VStack>
          <Button
            variant="outline"
            label="조건 고치기"
            width="100%"
            isDisabled={!isActive || isSending}
            onClick={() => send({type: 'editConditions'})}
          />
        </VStack>
      </Card>
      <StatusBand
        title={`${total}명 중 ${done}명이 조건을 보냈어요`}
        description={
          room.recommend === 'region'
            ? me === host ? '만날 지역을 골라 주세요.' : `${nameOf(room, host)} 님이 만날 지역을 고르고 있어요.`
            : missing.length > 0
              ? `${joinNames(room, missing)}의 응답을 기다리고 있어요.`
              : room.recommend === 'none' && me !== host
                ? `${nameOf(room, host)} 님이 만날 지역을 정하면 알려 드릴게요.`
                : '모두 조건을 보냈어요.'
        }
      />
    </VStack>
  );
}
