/**
 * 2판 저장소: Upstash Redis. Vercel 서버 함수(api/*.ts)가 씁니다.
 * Vercel 마켓플레이스에서 Upstash를 연결하면 KV_REST_API_URL, KV_REST_API_TOKEN이 들어옵니다.
 *
 * 키는 모두 pa:v2: 로 시작합니다(room-service.ts의 KEYS). 1판 배포 사이트가 쓰는 공유 방 키는 읽지도 쓰지도 않습니다.
 */
import {Redis} from '@upstash/redis';
import {KEYS, SESSION_TTL_SECONDS, type SessionBackend, type SessionMeta} from './room-service.js';

// 저장된 글이 예상한 글과 같을 때만 새 글로 바꾸고 만료 시간을 다시 잡습니다. Redis 안에서 한 번에 실행됩니다.
const WRITE_IF_UNCHANGED = `
local current = redis.call('GET', KEYS[1])
if current == false then current = '' end
if current == ARGV[1] then
  redis.call('SET', KEYS[1], ARGV[2], 'EX', tonumber(ARGV[3]))
  return 1
end
return 0
`;

export function createRedisBackend(): SessionBackend {
  // JSON 글을 그대로 비교해야 하므로 자동으로 객체로 바꾸지 않게 합니다.
  const redis = Redis.fromEnv({automaticDeserialization: false});
  return {
    room(sid) {
      const key = KEYS.session(sid);
      return {
        async read() {
          return (await redis.get<string>(key)) ?? null;
        },
        async writeIfUnchanged(expected, next) {
          const result = await redis.eval(WRITE_IF_UNCHANGED, [key], [expected ?? '', next, String(SESSION_TTL_SECONDS)]);
          return Number(result) === 1;
        },
      };
    },
    async nextSeq() {
      return Number(await redis.incr(KEYS.seq));
    },
    async saveMeta(meta) {
      await redis.set(KEYS.meta(meta.sid), JSON.stringify(meta), {ex: SESSION_TTL_SECONDS});
      await redis.zadd(KEYS.index, {score: meta.startedAt, member: meta.sid});
    },
    async listMeta(limit) {
      const sids = ((await redis.zrange(KEYS.index, 0, limit === undefined ? -1 : limit - 1, {rev: true})) as string[]) ?? [];
      const metas: SessionMeta[] = [];
      for (let i = 0; i < sids.length; i += 200) {
        const raws = await redis.mget(...sids.slice(i, i + 200).map(KEYS.meta));
        for (const raw of raws) if (typeof raw === 'string') metas.push(JSON.parse(raw) as SessionMeta);
      }
      return metas;
    },
    async hit(bucket, limit) {
      const key = KEYS.rateLimit(bucket, Math.floor(Date.now() / 60_000));
      const count = Number(await redis.incr(key));
      if (count === 1) await redis.expire(key, 120);
      return count <= limit;
    },
    async remove(sid) {
      await redis.del(KEYS.session(sid), KEYS.meta(sid));
      await redis.zrem(KEYS.index, sid);
    },
  };
}
