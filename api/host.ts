/**
 * 주최자 고르기 서버 함수입니다. Vercel에 올리면 /api/host 주소가 됩니다.
 * - POST: 세 사람이 사전설문에 모두 답했으면 GPT가 주최자를 고르고 방에 저장합니다(server/host-service.ts).
 *
 * OPENAI_API_KEY와 OPENAI_MODEL은 Vercel 환경 변수에서 읽습니다. 브라우저에는 보내지 않습니다.
 */
import {pickHost} from '../server/host-service.js';
import {createRedisStore} from '../server/redis-store.js';

export async function POST(): Promise<Response> {
  const {status, body} = await pickHost(createRedisStore(), {
    apiKey: process.env.OPENAI_API_KEY,
    model: process.env.OPENAI_MODEL,
  });
  return Response.json(body, {status, headers: {'Cache-Control': 'no-store'}});
}
