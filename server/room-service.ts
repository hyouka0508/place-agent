/**
 * 방(공유 상태)을 읽고 바꾸는 서버 쪽 코드입니다.
 * Vercel 서버 함수(api/room.ts)와 개발 서버(vite.config.ts)가 함께 씁니다.
 *
 * 세 사람이 거의 동시에 버튼을 누르면 한 사람의 변경이 다른 사람의 변경을 덮어쓸 수 있습니다.
 * 그래서 저장할 때 '내가 읽은 뒤 아무도 바꾸지 않았을 때만 저장'하고, 누가 먼저 바꿨으면 다시 읽어서 다시 적용합니다.
 */
import {createHash, timingSafeEqual} from 'node:crypto';
import {requestSchema} from '../src/shared/actions.js';
import {applyAction} from '../src/shared/reducer.js';
import {PEOPLE, USER_IDS, type UserId} from '../src/shared/people.js';
import {initialRoom, ownConditionCount, type Room} from '../src/shared/room.js';

export type RoomStore = {
  /** 저장된 JSON 글을 읽습니다. 아직 없으면 null입니다. */
  read(): Promise<string | null>;
  /** 저장된 글이 expected와 같을 때만 next로 바꾸고 true를 돌려줍니다. */
  writeIfUnchanged(expected: string | null, next: string): Promise<boolean>;
};

export type ServiceResponse = {status: number; body: unknown};

// 첫 조회도 같은 방을 공유해야 세 탭의 설문 초안이 첫 제출 때 사라지지 않습니다.
async function readRoom(store: RoomStore) {
  let raw = await store.read();
  if (!raw) {
    const fresh = JSON.stringify(initialRoom());
    raw = await store.writeIfUnchanged(null, fresh) ? fresh : await store.read();
    if (!raw) throw new Error('방을 준비하지 못했어요.');
  }
  return {raw, room: JSON.parse(raw) as Room};
}

// 저장한 원본은 바꾸지 않습니다. GET의 viewer는 화면 선택용이며 진행자 권한을 부여하지 않습니다.
function respond(room: Room, viewer?: UserId | 'admin'): ServiceResponse {
  if (viewer === 'admin') return {status: 200, body: room};
  const view = structuredClone(room);
  for (const id of USER_IDS) {
    const person = view.people[id];
    person.surveySubmitted = Boolean(person.survey);
    person.feedbackSubmitted = Boolean(person.feedback);
    delete person.survey;
    delete person.feedback;
    if (id !== viewer) {
      // 다른 화면에는 조건 개수와 공개한 취향만 필요합니다.
      person.sharedConditionCount = ownConditionCount(person, id);
      person.profile = {transport: '', budget: '', avoid: [], cantEat: [], areas: []};
      person.services = [];
      person.prefs = person.prefs?.filter(pref => pref === PEOPLE[id].likes[0]);
      if (room.voting !== 'done' && room.voting !== 'revote') person.votes = [];
      person.feed = [];
      delete person.pendingText;
    }
  }
  if (view.reservation) view.reservation.request = '';
  if (view.hostPick?.state === 'done' && viewer !== room.host) view.hostPick.reason = '';
  return {status: 200, body: view};
}

export async function getRoom(store: RoomStore, viewer?: string | null): Promise<ServiceResponse> {
  return respond((await readRoom(store)).room, USER_IDS.find((id) => id === viewer));
}

/**
 * 진행자 비밀번호 설정입니다.
 * - password: 환경 변수 ADMIN_PASSWORD의 값입니다.
 * - isRequired: 비밀번호를 꼭 넣어야 하는지 정합니다. Vercel에서는 true라서, ADMIN_PASSWORD가 없으면 진행자 요청을 모두 막습니다.
 *   내 컴퓨터의 개발 서버에서는 ADMIN_PASSWORD가 없으면 비밀번호 없이 쓸 수 있습니다.
 */
export type AdminAuth = {password?: string; isRequired: boolean};

function sameText(a: string, b: string): boolean {
  // 글자 수와 상관없이 같은 시간에 비교하려고 해시를 만들어 비교합니다.
  const hash = (text: string) => createHash('sha256').update(text).digest();
  return timingSafeEqual(hash(a), hash(b));
}

function checkAdmin(auth: AdminAuth, given: string | undefined): ServiceResponse | null {
  if (!auth.password) {
    return auth.isRequired ? {status: 503, body: {error: '진행자 비밀번호(ADMIN_PASSWORD)가 설정되지 않았어요.'}} : null;
  }
  if (!given || !sameText(given, auth.password)) return {status: 401, body: {error: '비밀번호가 맞지 않아요.'}};
  return null;
}

export async function postAction(store: RoomStore, input: unknown, auth: AdminAuth): Promise<ServiceResponse> {
  const request = requestSchema.safeParse(input);
  if (!request.success) return {status: 400, body: {error: '요청 형식이 맞지 않습니다.'}};
  if (request.data.user === 'admin') {
    const denied = checkAdmin(auth, request.data.password);
    if (denied) return denied;
  }

  for (let attempt = 0; attempt < 6; attempt += 1) {
    const {raw, room} = await readRoom(store);
    const {createdAt, user, action} = request.data;
    if (action.type !== 'checkAdmin' && createdAt !== undefined && createdAt !== room.createdAt) {
      return {status: 409, body: {error: '진행자가 방을 초기화했어요. 새 화면을 확인해 주세요.'}};
    }
    if (user === 'admin' && action.type === 'reset' && action.expectedVersion !== undefined && action.expectedVersion !== room.version) {
      return {status: 409, body: {error: '확인하는 동안 새 기록이 생겼어요. 결과를 다시 저장한 뒤 초기화해 주세요.'}};
    }
    const next = applyAction(room, request.data);
    if (next === room) return respond(room, user);
    if (await store.writeIfUnchanged(raw, JSON.stringify(next))) return respond(next, user);
  }
  return {status: 409, body: {error: '다른 사람이 동시에 바꾸고 있습니다. 다시 눌러 주세요.'}};
}

/** 개발 서버용 저장소입니다. 서버를 다시 켜면 처음 상태로 돌아갑니다. */
export function createMemoryStore(): RoomStore {
  let saved: string | null = null;
  return {
    async read() {
      return saved;
    },
    async writeIfUnchanged(expected, next) {
      if (saved !== expected) return false;
      saved = next;
      return true;
    },
  };
}
