/**
 * 방(공유 상태) 서버 함수입니다. Vercel에 올리면 /api/room 주소가 됩니다.
 * - GET: 참가자별 대화와 설문 제출 여부를 돌려줍니다. 화면은 1초마다 불러옵니다.
 * - POST {user, action}: 행동을 적용한 새 방을 돌려줍니다. 진행자(user 'admin')는 password에 ADMIN_PASSWORD 값을 함께 보냅니다.
 *
 * 저장소는 Vercel 마켓플레이스의 Upstash Redis입니다(server/redis-store.ts).
 */
import {createRedisStore} from '../server/redis-store.js';
import {getRoom, postAction, type ServiceResponse} from '../server/room-service.js';

function respond({status, body}: ServiceResponse): Response {
  return Response.json(body, {status, headers: {'Cache-Control': 'no-store'}});
}

export async function GET(request: Request): Promise<Response> {
  return respond(await getRoom(createRedisStore(), new URL(request.url).searchParams.get('viewer')));
}

export async function POST(request: Request): Promise<Response> {
  let input: unknown;
  try {
    input = await request.json();
  } catch {
    return respond({status: 400, body: {error: '요청 본문을 읽지 못했습니다.'}});
  }
  return respond(await postAction(createRedisStore(), input, {password: process.env.ADMIN_PASSWORD, isRequired: true}));
}
