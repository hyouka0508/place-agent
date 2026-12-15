/**
 * 2판 GPT 답 서버 함수입니다. Vercel에 올리면 /api/chat 주소가 됩니다.
 * - POST {sid, entryId, createdAt?}: 답을 기다리는 말의 의도를 고르고, 질문이면 답 글을 차례로 돌려줍니다. 끝나면 방에 저장합니다.
 *
 * OPENAI_API_KEY와 OPENAI_MODEL은 Vercel 환경 변수에서 읽습니다. 브라우저에는 보내지 않습니다.
 */
import {streamReply} from '../server/chat-service.js';
import {createRedisBackend} from '../server/redis-store.js';

export async function POST(request: Request): Promise<Response> {
  let input: unknown;
  try {
    input = await request.json();
  } catch {
    return new Response('요청 본문을 읽지 못했습니다.', {status: 400});
  }
  return streamReply(createRedisBackend(), input, {
    apiKey: process.env.OPENAI_API_KEY,
    model: process.env.OPENAI_MODEL,
  });
}
