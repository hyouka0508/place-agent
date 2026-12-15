/**
 * 2판 응답자 세션 서버 함수입니다. Vercel에 올리면 /api/session 주소가 됩니다.
 * - POST {}: 새 응답자를 만들고 {sid, room}을 돌려줍니다. 응답자 번호와 설문 칸은 서버가 정합니다.
 *   진행자 시험용으로 {cb, vote, password}를 보내면 칸을 직접 고릅니다.
 * - GET (x-admin-password 머리글): 최근 응답자 목록입니다.
 */
import {createRedisBackend} from '../server/redis-store.js';
import {createSession, listSessions, type ServiceResponse} from '../server/room-service.js';

const AUTH = {password: process.env.ADMIN_PASSWORD, isRequired: true};

function respond({status, body}: ServiceResponse): Response {
  return Response.json(body, {status, headers: {'Cache-Control': 'no-store'}});
}

export async function GET(request: Request): Promise<Response> {
  return respond(await listSessions(createRedisBackend(), request.headers.get('x-admin-password'), AUTH));
}

export async function POST(request: Request): Promise<Response> {
  let input: unknown = {};
  try {
    const text = await request.text();
    if (text) input = JSON.parse(text);
  } catch {
    return respond({status: 400, body: {error: '요청 본문을 읽지 못했습니다.'}});
  }
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? request.headers.get('x-real-ip');
  return respond(await createSession(createRedisBackend(), input, AUTH, ip));
}
