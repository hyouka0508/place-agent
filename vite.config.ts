import fs from 'node:fs';
import type {IncomingMessage, ServerResponse} from 'node:http';
import path from 'node:path';
import react from '@vitejs/plugin-react';
import {defineConfig, loadEnv, type Plugin, type ViteDevServer} from 'vite';

/**
 * 개발 서버에서 /api/session, /api/room, /api/chat, /api/log를 대신 처리합니다(2판).
 * `npm run dev`는 api/ 서버 함수를 실행하지 않아서, 같은 규칙(server/room-service.ts, server/chat-service.ts)을 메모리 저장소로 돌립니다.
 * 그래서 Upstash 없이도 흐름을 확인할 수 있습니다. 응답자마다 방이 따로 있고, 개발 서버를 다시 켜면 모두 지워집니다.
 * Upstash까지 확인하려면 `vercel dev`를 씁니다.
 *
 * 모델 키(OpenAI·Vertex)는 .env.local에서 읽어 서버 쪽에서만 씁니다. VITE_가 붙지 않아서 브라우저 코드에는 들어가지 않습니다.
 */
function devApi(env: Record<string, string>): Plugin {
  type Service = typeof import('./server/room-service.ts');
  type Chat = typeof import('./server/chat-service.ts');
  type LogService = typeof import('./server/log-service.ts');
  let backend: ReturnType<Service['createMemoryBackend']> | undefined;
  let logStore: ReturnType<LogService['createMemoryLogStore']> | undefined;
  const auth = {password: env.ADMIN_PASSWORD, isRequired: false};

  async function readBody(req: IncomingMessage): Promise<unknown> {
    const chunks: Buffer[] = [];
    for await (const chunk of req) chunks.push(chunk as Buffer);
    const text = Buffer.concat(chunks).toString('utf8');
    if (!text) return {};
    try {
      return JSON.parse(text);
    } catch {
      return undefined;
    }
  }

  function sendJson(res: ServerResponse, result: {status: number; body: unknown}) {
    res.statusCode = result.status;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');
    res.end(JSON.stringify(result.body));
  }

  function header(req: IncomingMessage, name: string): string | null {
    const value = req.headers[name];
    return typeof value === 'string' ? value : null;
  }

  async function load(server: ViteDevServer) {
    const service = (await server.ssrLoadModule('/server/room-service.ts')) as Service;
    backend ??= service.createMemoryBackend();
    return {service, backend};
  }

  async function handleRoom(server: ViteDevServer, req: IncomingMessage, res: ServerResponse) {
    const {service, backend} = await load(server);
    const sid = new URL(req.url ?? '/', 'http://localhost').searchParams.get('sid');
    sendJson(
      res,
      req.method === 'POST'
        ? await service.postAction(backend, await readBody(req), auth)
        : await service.getRoom(backend, {
            sid, password: header(req, 'x-admin-password'),
            userAgent: header(req, 'user-agent') ?? undefined, touch: header(req, 'x-touch') === '1',
            hints: service.deviceHints(name => header(req, name)),
          }, auth),
    );
  }

  async function handleSession(server: ViteDevServer, req: IncomingMessage, res: ServerResponse) {
    const {service, backend} = await load(server);
    sendJson(
      res,
      req.method === 'POST'
        ? await service.createSession(backend, await readBody(req), auth, req.socket.remoteAddress)
        : await service.listSessions(backend, header(req, 'x-admin-password') ?? '', auth),
    );
  }

  async function handleChat(server: ViteDevServer, req: IncomingMessage, res: ServerResponse) {
    const {backend} = await load(server);
    const chat = (await server.ssrLoadModule('/server/chat-service.ts')) as Chat;
    if (req.method === 'GET') {
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify(await chat.warmUp({vars: env})));
      return;
    }
    if (req.method !== 'POST') {
      res.statusCode = 405;
      res.end();
      return;
    }
    const response = await chat.streamReply(backend, await readBody(req), {vars: env});
    res.statusCode = response.status;
    response.headers.forEach((value, key) => res.setHeader(key, value));
    if (!response.body) {
      res.end();
      return;
    }
    // 글자가 오는 대로 화면에 흘려 보냅니다.
    const reader = response.body.getReader();
    for (;;) {
      const {done, value} = await reader.read();
      if (done) break;
      res.write(value);
    }
    res.end();
  }

  // C6: 설문 답·내부 기록(/api/log). 메모리 저장소라 개발 서버를 다시 켜면 지워집니다.
  async function handleLog(server: ViteDevServer, req: IncomingMessage, res: ServerResponse) {
    const {backend} = await load(server);
    const log = (await server.ssrLoadModule('/server/log-service.ts')) as LogService;
    logStore ??= log.createMemoryLogStore();
    const url = new URL(req.url ?? '/', 'http://localhost');
    if (req.method === 'PATCH') return sendJson(res, await log.resetParticipants(backend, logStore, await readBody(req), header(req, 'x-admin-password'), auth));
    if (req.method === 'DELETE') return sendJson(res, await log.deleteParticipant(backend, logStore, await readBody(req), header(req, 'x-admin-password'), auth));
    if (req.method === 'POST') return sendJson(res, await log.postLog(backend, logStore, await readBody(req)));
    const kind = url.searchParams.get('export');
    if (kind === null) return sendJson(res, await log.getOwnProgress(backend, logStore, url.searchParams.get('sid')));
    const result = await log.exportLog(backend, logStore, {kind, sid: url.searchParams.get('sid'), password: header(req, 'x-admin-password')}, auth);
    res.statusCode = result.status;
    res.setHeader('Content-Type', result.contentType);
    if (result.filename) res.setHeader('Content-Disposition', `attachment; filename="${result.filename}"`);
    res.end(result.body);
  }

  const fail = (res: ServerResponse) => (error: unknown) => {
    res.statusCode = 500;
    res.end(JSON.stringify({error: String(error)}));
  };

  return {
    name: 'place-agent-dev-api',
    configureServer(server) {
      server.middlewares.use('/api/chat', (req, res) => void handleChat(server, req, res).catch(fail(res)));
      server.middlewares.use('/api/session', (req, res) => void handleSession(server, req, res).catch(fail(res)));
      server.middlewares.use('/api/log', (req, res) => void handleLog(server, req, res).catch(fail(res)));
      server.middlewares.use('/api/room', (req, res) => void handleRoom(server, req, res).catch(fail(res)));
    },
  };
}

/**
 * R1 가게 사진(data/places/<지역>/<NN>/photos/*.webp)을 /places/<지역>/<NN>/photos/로 내보냅니다.
 * 개발 서버는 data/places에서 바로 주고, 빌드 때는 dist/places/로 복사합니다(public/에 복사하면 340MB가 겹칩니다).
 * photos 폴더의 webp만 내보냅니다. 입력표(xlsx)와 JSON은 내보내지 않습니다.
 */
const PLACE_PHOTO = /^\/places\/([a-z0-9-]+)\/(\d+)\/photos\/(\d+\.webp)$/;

function placePhotos(): Plugin {
  const root = path.resolve(process.cwd(), 'data/places');
  let outDir = 'dist';
  let isBuild = false;
  return {
    name: 'place-agent-place-photos',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
      isBuild = config.command === 'build';
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const match = PLACE_PHOTO.exec(decodeURIComponent((req.url ?? '').split('?')[0]));
        if (!match) return next();
        const file = path.join(root, match[1], match[2], 'photos', match[3]);
        if (!fs.existsSync(file)) return next();
        res.setHeader('Content-Type', 'image/webp');
        res.setHeader('Cache-Control', 'public, max-age=3600');
        fs.createReadStream(file).pipe(res);
      });
    },
    closeBundle() {
      // 개발 서버가 꺼질 때도 불리므로 빌드일 때만 복사합니다.
      if (!isBuild || !fs.existsSync(root)) return;
      let count = 0;
      for (const hub of fs.readdirSync(root)) {
        const hubDir = path.join(root, hub);
        if (!/^[a-z0-9-]+$/.test(hub) || !fs.statSync(hubDir).isDirectory()) continue;
        for (const slug of fs.readdirSync(hubDir)) {
          const photoDir = path.join(hubDir, slug, 'photos');
          if (!/^\d+$/.test(slug) || !fs.existsSync(photoDir)) continue;
          const target = path.join(outDir, 'places', hub, slug, 'photos');
          fs.mkdirSync(target, {recursive: true});
          for (const name of fs.readdirSync(photoDir)) {
            if (!/^\d+\.webp$/.test(name)) continue;
            fs.copyFileSync(path.join(photoDir, name), path.join(target, name));
            count += 1;
          }
        }
      }
      this.info(`가게 사진 ${count}장을 ${path.relative(process.cwd(), outDir)}/places/에 복사했습니다.`);
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({mode}) => ({
  // 세 번째 값 ''은 VITE_가 붙지 않은 값까지 읽는다는 뜻입니다. 이 값은 개발 서버 안에서만 쓰고 브라우저로 보내지 않습니다.
  plugins: [react(), devApi(loadEnv(mode, process.cwd(), '')), placePhotos()],
}));
