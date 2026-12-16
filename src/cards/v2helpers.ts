/**
 * 2판 카드들이 함께 쓰는 계산입니다(C2).
 *
 * - conditionParts: 한 사람의 조건을 위계 순서(출발지 → 이동 수단 → 예산 → 먹고 싶은 것 → 빼고 싶은 것)로 짧게 씁니다.
 *   친구가 숨긴 항목은 값이 오지 않으므로 '비공개 N개'로만 셉니다.
 * - legsFor: 지금 조건을 낸 사람 모두의 이동을 다시 셉니다(서연 조건이 늦게 와도 세 사람 기준). 근거 시트와 확정 카드가 씁니다.
 * - useReasonsPlace: 근거 시트가 어느 후보를 보여 줄지 정합니다. 시트를 여는 함수(openReasons)는 어떤 후보인지 받지 않아서
 *   카드에서 고른 후보를 여기에 적어 둔 뒤 시트를 엽니다.
 */
import {useSyncExternalStore} from 'react';
import {CONDITION_KEYS, PEOPLE, TRANSPORT_LABEL, budgetText, type ConditionKey, type Conditions, type UserId} from '../shared/people';
import {PLACES, budgetLabel, type PlaceId, type Ranked} from '../shared/places';
import {currentPlaces, fillNames, nameOf, type HubView, type Person, type Room} from '../shared/room';
import {leg, ORIGINS, isOriginId, type HubId} from '../shared/v2/travel';
import {hubViews} from '../shared/reducer';

export function reminderRoute(place: PlaceId, conditions: Conditions) {
  const {record, hub} = PLACES[place];
  const route = leg(conditions.start, hub, conditions.transport);
  const transit = route.mode === 'transit';
  const walk = transit ? record.station.walkMinutes : undefined;
  return {route, transit, walk, time: route.minutes + (walk ?? 0)};
}

/** 출발지 이름입니다. 끝의 '역'은 그대로 둡니다. 예: 잠실역 */
export function originName(id: UserId, conditions?: Partial<Conditions>): string {
  const start = conditions?.start;
  return start && isOriginId(start) ? ORIGINS[start].name : PEOPLE[id].start;
}

/** 위계 순서로 쓴 조건 조각과 숨긴 항목 수입니다. */
export function conditionParts(person: Person, id: UserId, viewer: UserId): {parts: string[]; hidden: number} {
  const c = person.conditions as Partial<Conditions> | undefined;
  if (!c) return {parts: [], hidden: 0};
  const hiddenKeys = id === viewer ? [] : (c.hidden ?? []);
  const parts: string[] = [];
  const isHidden = (key: ConditionKey) => hiddenKeys.includes(key);
  for (const key of CONDITION_KEYS) {
    if (isHidden(key)) continue;
    if (key === 'start' && c.start) parts.push(originName(id, c));
    if (key === 'transport' && c.transport) parts.push(TRANSPORT_LABEL[c.transport]);
    if (key === 'budget' && c.budget && c.budget !== '상관없어요') parts.push(budgetText(c.budget));
    if (key === 'foods' && c.foods?.length) parts.push(c.foods.join('·'));
    if (key === 'avoid' && c.avoid?.length) parts.push(`${c.avoid.join('·')} 빼고`);
  }
  return {parts, hidden: hiddenKeys.length};
}

/** 조건을 한 줄로 씁니다. 예: 안양역 · 자동차 · 국물 · 날것 빼고 · 비공개 1개 */
export function conditionLine(person: Person, id: UserId, viewer: UserId): string {
  const {parts, hidden} = conditionParts(person, id, viewer);
  return [...parts, ...(hidden > 0 ? [`비공개 ${hidden}개`] : [])].join(' · ');
}

/** 대화에 남은 지역 카드에서 그 지역의 이동 줄을 찾습니다. 가장 최근 카드부터 봅니다. */
export function legsFor(room: Room, viewer: UserId, hub: HubId | undefined): HubView | undefined {
  if (!hub) return undefined;
  // 지역 카드는 그때 조건을 낸 사람만 담고 있어서, 늦게 온 사람까지 넣어 지금 값으로 다시 셉니다.
  const live = hubViews(room).find((item) => item.hub === hub);
  if (live) return live;
  const feed = room.people[viewer].feed;
  for (let i = feed.length - 1; i >= 0; i -= 1) {
    const entry = feed[i];
    if (entry.from !== 'agent' || entry.card?.kind !== 'region') continue;
    const found = entry.card.hubs?.find((item) => item.hub === hub);
    if (found) return found;
  }
  return undefined;
}

/** 이동 한 줄입니다. 예: 대중교통 32분 · 환승 1번 / 자동차 약 40분 */
export function legText(leg: HubView['legs'][number]): string {
  const minutes = `${leg.estimated ? '약 ' : ''}${leg.minutes}분`;
  const mode = TRANSPORT_LABEL[leg.mode];
  if (leg.mode === 'car') return `${mode} ${minutes}`;
  return `${mode} ${minutes} · ${leg.transfers > 0 ? `환승 ${leg.transfers}번` : '환승 없음'}`;
}

/** 대화에 남은 후보 카드에서 그 후보를 찾습니다. 지금 후보가 아니어도(빠졌거나 옛 카드) 근거를 볼 수 있습니다. */
export function findRanked(room: Room, viewer: UserId, place: PlaceId): {item: Ranked; rank: number} | undefined {
  const current = currentPlaces(room);
  const index = current.findIndex((item) => item.place === place);
  if (index >= 0) return {item: current[index], rank: index + 1};
  const feed = room.people[viewer].feed;
  for (let i = feed.length - 1; i >= 0; i -= 1) {
    const entry = feed[i];
    if (entry.from !== 'agent' || !entry.card) continue;
    const card = entry.card;
    const list = card.kind === 'recommend' || card.kind === 'research' || card.kind === 'vote' || card.kind === 'voteWait' ? card.places : [];
    const at = list.findIndex((item) => item.place === place);
    if (at >= 0) return {item: list[at], rank: at + 1};
    if ((card.kind === 'place' || card.kind === 'peek') && card.item.place === place) return {item: card.item, rank: card.rank};
  }
  return undefined;
}

/* ---------- 근거 시트가 보여 줄 후보 ---------- */

let reasonsPlace: PlaceId | null = null;
const listeners = new Set<() => void>();

export function setReasonsPlace(place: PlaceId | null) {
  reasonsPlace = place;
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useReasonsPlace(): PlaceId | null {
  return useSyncExternalStore(
    subscribe,
    () => reasonsPlace,
    () => null,
  );
}

/* ---------- 후보 카드 추천 이유(2026-12-15 V1 검토) ---------- */

/** 일치한 조건을 묶되, 여러 사람이 함께 고른 것과 선호 메뉴를 먼저 보여 줍니다. */
export function candidateReason(room: Room, item: Ranked): string {
  const groups = new Map<string, {label: string; owners: UserId[]; priority: number}>();
  for (const e of item.evidence ?? []) {
    if (e.hidden || e.fit !== 'ok') continue;
    const label = e.key === 'parking' ? '주차 가능' : e.label.replace(/ 빼기$/, ' 제외');
    const priority = e.key === 'foods' ? 2 : e.key === 'avoid' ? 0 : 1;
    const group = groups.get(label) ?? {label, owners: [], priority};
    if (!group.owners.includes(e.owner)) group.owners.push(e.owner);
    groups.set(label, group);
  }
  const best = [...groups.values()].sort((a, b) => b.owners.length - a.owners.length || b.priority - a.priority).slice(0, 2);
  if (best.length === 0) return fillNames(room, item.reason);
  return best.map(({owners, label}) => {
    const who = owners.length === 3 ? '세 분 모두' : owners.map(id => id === 'me' ? '나' : nameOf(room, id)).join('·');
    return `${who}  ·  ${label}`;
  }).join('\n');
}

/** 정한 것 14 기준 조건 충족 요약입니다: 분수("조건 7/9"), 모두 충족 여부, 미리 알아둘 점 개수, 한 줄 요약. */
export function conditionSummary(room: Room, item: Ranked): {
  met: number;
  total: number;
  warnings: number;
  allMet: boolean;
  fraction: string;
  highlight: string;
  isCaution: boolean;
} {
  const evidence = item.evidence ?? [];
  const total = evidence.length;
  const met = evidence.filter((e) => e.fit === 'ok').length;
  const warns = evidence.filter((e) => e.fit !== 'ok');
  const allMet = total > 0 && met === total;
  const fraction = total > 0 ? `조건 ${met}/${total}` : item.condition;
  const firstPublicWarn = warns.find((e) => !e.hidden);
  if (firstPublicWarn) {
    const who = firstPublicWarn.owner === 'me' ? '내' : `${nameOf(room, firstPublicWarn.owner)} 님`;
    const what = firstPublicWarn.key === 'parking' ? '주차 조건' : firstPublicWarn.label.replace(/ 빼기$/, ' 제외');
    return {
      met,
      total,
      warnings: warns.length,
      allMet,
      fraction,
      highlight: `${who} ${what} 확인이 필요해요`,
      isCaution: true,
    };
  }
  if (warns.length > 0) {
    return {
      met,
      total,
      warnings: warns.length,
      allMet,
      fraction,
      highlight: `미리 알아둘 점 ${warns.length}개가 있어요`,
      isCaution: true,
    };
  }
  const firstOk = candidateReason(room, item).split('\n')[0];
  return {
    met,
    total,
    warnings: 0,
    allMet,
    fraction,
    highlight: allMet ? '세 분 조건에 모두 맞아요' : firstOk,
    isCaution: false,
  };
}

/** 가게의 한 줄 메타 정보입니다(분류 · 역 도보 · 1인 예산). */
export function placeMetaLine(placeId: PlaceId): string {
  const place = PLACES[placeId];
  const rec = place.record;
  const parts: string[] = [place.category];
  if (rec.station.name && rec.station.walkMinutes) {
    parts.push(`${rec.station.name} 도보 ${rec.station.walkMinutes}분`);
  } else if (place.final.area) {
    parts.push(place.final.area);
  }
  if (rec.budget) parts.push(budgetLabel(rec.budget));
  return parts.join(' · ');
}
