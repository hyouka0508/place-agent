/**
 * 2판 에이전트 답 서버 함수입니다. Vercel에 올리면 /api/chat 주소가 됩니다.
 * - GET ?warm=1: 앱을 열 때 서버 함수와 모델 연결을 미리 데웁니다. 저장소는 건드리지 않습니다.
 * - POST {sid, entryId, createdAt?}: 답을 기다리는 말의 의도를 고르고, 질문이면 답 글을 차례로 돌려줍니다. 끝나면 방에 저장합니다.
 *
 * 모델과 키는 Vercel 환경 변수에서 읽습니다(server/model.ts, README의 '환경 변수'). 브라우저에는 보내지 않습니다.
 * Vertex AI 라이브러리(google-auth-library)가 Node API를 쓰므로 이 함수는 Node 런타임(기본값)으로 둡니다. Edge로 바꾸지 않습니다.
 */
import {streamReply, warmUp} from '../server/chat-service.js';
import {createRedisBackend} from '../server/redis-store.js';

export async function POST(request: Request): Promise<Response> {
  let input: unknown;
  try {
    input = await request.json();
  } catch {
    return new Response('요청 본문을 읽지 못했습니다.', {status: 400});
  }
  return streamReply(createRedisBackend(), input, {vars: process.env});
}

export async function GET(): Promise<Response> {
  const result = await warmUp({vars: process.env});
  return new Response(JSON.stringify(result), {status: 200, headers: {'Content-Type': 'application/json', 'Cache-Control': 'no-store'}});
}
