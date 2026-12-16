/**
 * 2판 설문 답과 내부 기록 서버 함수입니다. Vercel에 올리면 /api/log 주소가 됩니다.
 * - POST {sid, attempt, sentAt?, events?, answers?, progress?, complete?}: 응답자가 보냅니다(server/log-service.ts).
 * - GET ?sid=: 응답자 자신의 진행 위치와 답(다른 브라우저에서 이어 가기).
 * - DELETE {rid} (x-admin-password 머리글): 진행자가 참여자 한 명을 아예 지웁니다.
 * - GET ?export=responses|events|stages|codebook|key (x-admin-password 머리글): 진행자 CSV 내려받기. &sid= 로 한 명만.
 */
import {createRedisBackend} from '../server/redis-store.js';
import {createRedisLogStore, deleteParticipant, exportLog, getOwnProgress, postLog, resetParticipants} from '../server/log-service.js';
import type {ServiceResponse} from '../server/room-service.js';

const AUTH = {password: process.env.ADMIN_PASSWORD, isRequired: true};

function respond({status, body}: ServiceResponse): Response {
  return Response.json(body, {status, headers: {'Cache-Control': 'no-store'}});
}

export async function GET(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const kind = url.searchParams.get('export');
  if (kind === null) return respond(await getOwnProgress(createRedisBackend(), createRedisLogStore(), url.searchParams.get('sid')));
  const result = await exportLog(createRedisBackend(), createRedisLogStore(), {kind, sid: url.searchParams.get('sid'), password: request.headers.get('x-admin-password')}, AUTH);
  const headers: Record<string, string> = {'Content-Type': result.contentType, 'Cache-Control': 'no-store'};
  if (result.filename) headers['Content-Disposition'] = `attachment; filename="${result.filename}"`;
  return new Response(result.body, {status: result.status, headers});
}

export async function PATCH(request: Request): Promise<Response> {
  const input = await request.json().catch(() => null);
  return respond(await resetParticipants(createRedisBackend(), createRedisLogStore(), input, request.headers.get('x-admin-password'), AUTH));
}

export async function DELETE(request: Request): Promise<Response> {
  const input = await request.json().catch(() => null);
  return respond(await deleteParticipant(createRedisBackend(), createRedisLogStore(), input, request.headers.get('x-admin-password'), AUTH));
}

export async function POST(request: Request): Promise<Response> {
  let input: unknown;
  try {
    // sendBeacon은 글(Blob)로 보내므로 머리글과 상관없이 JSON으로 읽습니다.
    input = JSON.parse(await request.text());
  } catch {
    return respond({status: 400, body: {error: '요청 본문을 읽지 못했습니다.'}});
  }
  return respond(await postLog(createRedisBackend(), createRedisLogStore(), input));
}
