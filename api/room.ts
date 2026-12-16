/**
 * 2판 방 서버 함수입니다. Vercel에 올리면 /api/room 주소가 됩니다.
 * - GET ?sid=…: 응답자 방을 돌려줍니다. 진행자는 x-admin-password 머리글을 함께 보내면 내부 기록까지 봅니다.
 * - POST {sid, user, action, createdAt?, password?}: 행동을 적용한 방을 돌려줍니다. user는 응답자 'me' 또는 진행자 'admin'입니다.
 *
 * 저장소는 Vercel 마켓플레이스의 Upstash Redis입니다(server/redis-store.ts). 키는 pa:v2:sess:{sid}입니다.
 */
import {createRedisBackend} from '../server/redis-store.js';
import {deviceHints, getRoom, postAction, type ServiceResponse} from '../server/room-service.js';

const AUTH = {password: process.env.ADMIN_PASSWORD, isRequired: true};

function respond({status, body}: ServiceResponse): Response {
  return Response.json(body, {status, headers: {'Cache-Control': 'no-store'}});
}

export async function GET(request: Request): Promise<Response> {
  const sid = new URL(request.url).searchParams.get('sid');
  return respond(await getRoom(createRedisBackend(), {
    sid, password: request.headers.get('x-admin-password'),
    userAgent: request.headers.get('user-agent') ?? undefined, touch: request.headers.get('x-touch') === '1',
    hints: deviceHints(name => request.headers.get(name)),
  }, AUTH));
}

export async function POST(request: Request): Promise<Response> {
  let input: unknown;
  try {
    input = await request.json();
  } catch {
    return respond({status: 400, body: {error: '요청 본문을 읽지 못했습니다.'}});
  }
  return respond(await postAction(createRedisBackend(), input, AUTH));
}
