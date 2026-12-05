/**
 * Upstash Redis에 방을 저장하는 저장소입니다. Vercel 서버 함수(api/room.ts, api/chat.ts)가 함께 씁니다.
 * Vercel 마켓플레이스에서 Upstash를 연결하면 KV_REST_API_URL, KV_REST_API_TOKEN이 들어옵니다.
 */
import {Redis} from '@upstash/redis';
import type {RoomStore} from './room-service.js';

const KEY = 'place-agent:room';

// 저장된 글이 예상한 글과 같을 때만 새 글로 바꿉니다. Redis 안에서 한 번에 실행되므로 중간에 끼어들 수 없습니다.
const WRITE_IF_UNCHANGED = `
local current = redis.call('GET', KEYS[1])
if current == false then current = '' end
if current == ARGV[1] then
  redis.call('SET', KEYS[1], ARGV[2])
  return 1
end
return 0
`;

export function createRedisStore(): RoomStore {
  // JSON 글을 그대로 비교해야 하므로 자동으로 객체로 바꾸지 않게 합니다.
  const redis = Redis.fromEnv({automaticDeserialization: false});
  return {
    async read() {
      return (await redis.get<string>(KEY)) ?? null;
    },
    async writeIfUnchanged(expected, next) {
      const result = await redis.eval(WRITE_IF_UNCHANGED, [KEY], [expected ?? '', next]);
      return Number(result) === 1;
    },
  };
}
