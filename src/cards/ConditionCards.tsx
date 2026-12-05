/**
 * 조건 모으기 카드입니다(C01~C03). 참가자마다 따로 보고, 자세한 조건은 본인에게만 보입니다.
 *
 * - SavedConditionsCard (C01 저장된 조건 확인): 출발 장소 칩과 저장된 조건. '그대로 쓰기'로 다음 단계로 갑니다.
 * - ConditionInputCard (C02 이번 만남 조건 입력): 주최자가 정한 조건, 먹고 싶은 음식, 불러온 내 취향
 * - MySubmittedCard (C03 조건 제출 완료): 내가 보낸 조건과 진행 상황 띠
 */
import {useState} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Card} from '@astryxdesign/core/Card';
import {HStack} from '@astryxdesign/core/HStack';
import {VStack} from '@astryxdesign/core/Stack';
import {Text} from '@astryxdesign/core/Text';
import {ButtonRow, CardTitle, InfoRow, SectionLabel, StatusBand} from '../components/cards';
import {ChoiceChips, StatusChip} from '../components/chips';
import {HOST, MEETING, PEOPLE, budgetText, joinNames, type Profile} from '../shared/people';
import {invitedPeople, notSubmitted, submitted} from '../shared/room';
import {useChat} from '../state/room';
import {useIsLatest} from './common';

const FOODS = ['회', '따뜻한 국물', '고기', '상관없어요'];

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
  const info = PEOPLE[me];
  const [start, setStart] = useState<string>(person.start ?? info.start);
  const isActive = useIsLatest(entryId, 'savedConditions') && person.cond === 'saved';

  return (
    <VStack gap={3}>
      <ChoiceChips
        label="출발 장소"
        type="single"
        options={[info.start, info.otherStart, '현재 위치'].map((value) => ({value, label: value}))}
        value={start}
        onChange={(value) => isActive && value && setStart(value)}
      />
      <Card width="100%">
        <VStack gap={5}>
          <CardTitle title="저장된 조건" description="처음에 정리한 정보예요. 이번 만남에도 그대로 쓸까요?" />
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
              onClick={() => send({type: 'useSaved', start})}
            />
          </ButtonRow>
        </VStack>
      </Card>
    </VStack>
  );
}

export function ConditionInputCard({entryId}: {entryId: number}) {
  const {room, me, send, isSending} = useChat();
  const person = room.people[me];
  const info = PEOPLE[me];
  const [food, setFood] = useState<string>(person.food ?? info.defaultFood);
  const isActive = useIsLatest(entryId, 'conditionInput') && person.cond === 'input';
  const prefs = [
    info.likes[0],
    ...withoutNone(person.profile.cantEat).map((item) => `${item} 제외`),
    ...withoutNone(person.profile.avoid).map((item) => `${item} 피하기`),
  ];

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
      <ChoiceChips
        label="먹고 싶은 음식"
        type="single"
        options={FOODS.map((value) => ({value, label: value}))}
        value={food}
        onChange={(value) => isActive && value && setFood(value)}
      />
      <VStack gap={2}>
        <Text size="sm" weight="medium" color="secondary">
          불러온 내 취향
        </Text>
        <HStack gap={1.5} wrap="wrap">
          {prefs.map((label) => (
            <StatusChip key={label} label={label} kind="pref" />
          ))}
        </HStack>
      </VStack>
      <Button
        variant="primary"
        label="조건 보내기"
        width="100%"
        isDisabled={!isActive || isSending}
        onClick={() => send({type: 'submitConditions', food})}
      />
    </VStack>
  );
}

export function MySubmittedCard({entryId}: {entryId: number}) {
  const {room, me, send, isSending} = useChat();
  const person = room.people[me];
  const isActive = useIsLatest(entryId, 'mySubmitted') && person.cond === 'submitted' && room.recommend === 'none';
  const total = invitedPeople(room).length;
  const done = submitted(room).length;
  const missing = notSubmitted(room);
  const avoid = [...withoutNone(person.profile.avoid), ...withoutNone(person.profile.cantEat)];

  return (
    <VStack gap={3}>
      <Card width="100%">
        <VStack gap={5}>
          <CardTitle title="내가 보낸 조건" description="자세한 내용은 나에게만 보여요. 다른 분에게는 공개한 조건만 전달돼요." />
          <VStack gap={3}>
            <InfoRow label="먹고 싶은 것" value={person.food ?? '상관없어요'} />
            <InfoRow label="분위기" value={PEOPLE[me].likes[0]} />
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
          missing.length > 0
            ? `${joinNames(missing)}의 응답을 기다리고 있어요.`
            : room.recommend === 'none'
              ? `${PEOPLE[HOST].name} 님이 만날 지역을 정하면 알려 드릴게요.`
              : '모두 조건을 보냈어요.'
        }
      />
    </VStack>
  );
}
