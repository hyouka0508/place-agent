import type {IncomingMessage, ServerResponse} from 'node:http';
import react from '@vitejs/plugin-react';
import {defineConfig, loadEnv, type Plugin, type ViteDevServer} from 'vite';

/**
 * 개발 서버에서 /api/room, /api/chat, /api/host를 대신 처리합니다.
 * `npm run dev`는 api/ 서버 함수를 실행하지 않아서, 같은 규칙(server/room-service.ts, server/chat-service.ts, server/host-service.ts)을 메모리 저장소로 돌립니다.
 * 그래서 Upstash 없이도 브라우저 창 세 개로 흐름을 확인할 수 있습니다. 개발 서버를 다시 켜면 처음 상태로 돌아갑니다.
 * Upstash까지 확인하려면 `vercel dev`를 씁니다.
 *
 * OpenAI 키는 .env.local의 OPENAI_API_KEY에서 읽어 서버 쪽에서만 씁니다. VITE_가 붙지 않아서 브라우저 코드에는 들어가지 않습니다.
 */
function devApi(env: Record<string, string>): Plugin {
  type Service = typeof import('./server/room-service.ts');
  type Chat = typeof import('./server/chat-service.ts');
  type Host = typeof import('./server/host-service.ts');
  let store: ReturnType<Service['createMemoryStore']> | undefined;

  async function readBody(req: IncomingMessage): Promise<unknown> {
    const chunks: Buffer[] = [];
    for await (const chunk of req) chunks.push(chunk as Buffer);
    try {
      return JSON.parse(Buffer.concat(chunks).toString('utf8'));
    } catch {
      return undefined;
    }
  }

  async function handle(server: ViteDevServer, req: IncomingMessage, res: ServerResponse) {
    const service = (await server.ssrLoadModule('/server/room-service.ts')) as Service;
    store ??= service.createMemoryStore();
    const result =
      req.method === 'POST'
        ? await service.postAction(store, await readBody(req), {password: env.ADMIN_PASSWORD, isRequired: false})
        : await service.getRoom(store, new URL(req.url ?? '/', 'http://localhost').searchParams.get('viewer'));
    res.statusCode = result.status;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');
    res.end(JSON.stringify(result.body));
  }

  async function handleChat(server: ViteDevServer, req: IncomingMessage, res: ServerResponse) {
    const service = (await server.ssrLoadModule('/server/room-service.ts')) as Service;
    const chat = (await server.ssrLoadModule('/server/chat-service.ts')) as Chat;
    store ??= service.createMemoryStore();
    if (req.method !== 'POST') {
      res.statusCode = 405;
      res.end();
      return;
    }
    const response = await chat.streamReply(store, await readBody(req), {
      apiKey: env.OPENAI_API_KEY,
      model: env.OPENAI_MODEL,
    });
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

  async function handleHost(server: ViteDevServer, req: IncomingMessage, res: ServerResponse) {
    const service = (await server.ssrLoadModule('/server/room-service.ts')) as Service;
    const host = (await server.ssrLoadModule('/server/host-service.ts')) as Host;
    store ??= service.createMemoryStore();
    const result =
      req.method === 'POST'
        ? await host.pickHost(store, {apiKey: env.OPENAI_API_KEY, model: env.OPENAI_MODEL})
        : {status: 405, body: {error: 'POST로 불러 주세요.'}};
    res.statusCode = result.status;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');
    res.end(JSON.stringify(result.body));
  }

  return {
    name: 'place-agent-dev-api',
    configureServer(server) {
      server.middlewares.use('/api/chat', (req, res) => {
        handleChat(server, req, res).catch((error: unknown) => {
          res.statusCode = 500;
          res.end(String(error));
        });
      });
      server.middlewares.use('/api/host', (req, res) => {
        handleHost(server, req, res).catch((error: unknown) => {
          res.statusCode = 500;
          res.end(JSON.stringify({error: String(error)}));
        });
      });
      server.middlewares.use('/api/room', (req, res) => {
        handle(server, req, res).catch((error: unknown) => {
          res.statusCode = 500;
          res.end(JSON.stringify({error: String(error)}));
        });
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({mode}) => ({
  // 세 번째 값 ''은 VITE_가 붙지 않은 값까지 읽는다는 뜻입니다. 이 값은 개발 서버 안에서만 쓰고 브라우저로 보내지 않습니다.
  plugins: [react(), devApi(loadEnv(mode, process.cwd(), ''))],
}));
