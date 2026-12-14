/**
 * 조건 모으기 카드입니다(C01~C03). 참가자마다 따로 보고, 자세한 조건은 본인에게만 보입니다.
 *
 * - SavedConditionsCard (C01 저장된 조건 확인): 저장된 조건. '그대로 쓰기'로 다음 단계로 갑니다.
 *   '고치기'를 누른 뒤 입력창에 쓴 말로 조건을 고치면 GPT 답 아래에 이 카드가 다시 붙습니다(설명 글이 바뀝니다).
 * - ConditionInputCard (C02 이번 만남 조건 입력): 주최자가 정한 조건, 먹고 싶은 음식, 불러온 내 취향(눌러서 빼거나 다시 넣기)
 * - MySubmittedCard (C03 조건 제출 완료): 내가 보낸 조건과 진행 상황 띠
 */
import {useState} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {ButtonRow, CardTitle, InfoRow, SectionLabel, StatusBand} from '../components/cards';
import {ChoiceChips} from '../components/chips';
import {MEETING, PEOPLE, budgetText, type Profile} from '../shared/people';
import {invitedPeople, joinNames, loadedPrefs, nameOf, notSubmitted, submitted, wantedFoods} from '../shared/room';
import {useChat} from '../state/room';
import {useIsLatest} from './cardHelpers';

const ANY_FOOD = '상관없어요';
const FOODS = ['회', '따뜻한 국물', '고기', ANY_FOOD];

/** 먹고 싶은 음식은 여러 개 고를 수 있습니다. '상관없어요'를 고르면 다른 음식을 빼고, 다른 음식을 고르면 '상관없어요'를 뺍니다. */
function nextFoods(before: string[], after: string[]): string[] {
  const added = after.find((item) => !before.includes(item));
  if (added === ANY_FOOD) return [ANY_FOOD];
  const foods = after.filter((item) => item !== ANY_FOOD);
  return foods.length > 0 ? foods : [ANY_FOOD];
}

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

export function ConditionInputCard({entryId}: {entryId: number}) {
  const {room, me, send, isSending} = useChat();
  const person = room.people[me];
  const info = PEOPLE[me];
  const saved = wantedFoods(person);
  const [foods, setFoods] = useState<string[]>(person.foods ?? (saved.length > 0 ? saved : [info.defaultFood]));
  const isActive = useIsLatest(entryId, 'conditionInput') && person.cond === 'input';
  const allPrefs = loadedPrefs({...person, prefs: undefined}, me);
  // 처음에는 모두 고른 상태입니다. 조건을 고치러 다시 오면 지난번에 고른 것을 보여 줍니다.
  const [prefs, setPrefs] = useState<string[]>(person.prefs ?? allPrefs);

  return (
    <VStack gap={3}>
      <Card variant="muted" width="100%">
        <VStack gap={3}>
          <SectionLabel>주최자가 정한 조건</SectionLabel>
          <InfoRow label="날짜" value={MEETING.dateTime} />
          <InfoRow label="지역" value="조건을 모은 뒤 제안" />
          <InfoRow label="목적" value={`${MEETING.purpose} · ${invitedPeople(room).length}명`} />
        </VStack>
      </Card>
      <Text>이번 만남에서 빠진 정보가 1개 있어요. 먹고 싶은 음식이 있나요?</Text>
      <VStack gap={2}>
        <ChoiceChips
          label="먹고 싶은 음식"
          type="multiple"
          options={FOODS.map((value) => ({value, label: value}))}
          value={foods}
          onChange={(value) => isActive && setFoods(nextFoods(foods, value))}
        />
        <Text color="secondary">
          여러 개를 고를 수 있어요
        </Text>
      </VStack>
      <VStack gap={2}>
        <Text size="lg" weight="bold">
          불러온 내 취향
        </Text>
        <ChoiceChips
          label="불러온 내 취향"
          type="multiple"
          options={allPrefs.map((value) => ({value, label: value}))}
          value={prefs}
          onChange={(value) => isActive && setPrefs(value)}
        />
        <Text color="secondary">
          이번 만남에 쓰지 않을 취향은 눌러서 뺄 수 있어요
        </Text>
      </VStack>
      <Button
        variant="primary"
        label="조건 보내기"
        width="100%"
        isDisabled={!isActive || isSending}
        onClick={() => send({type: 'submitConditions', foods, prefs})}
      />
    </VStack>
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
