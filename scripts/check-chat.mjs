/**
 * 에이전트 답(대화) 검사입니다. 키와 네트워크 없이 돕니다.
 *
 * 확인하는 것
 * - 모델 고르기(server/model.ts chooseModel): 환경 변수 조합마다 Vertex / OpenAI / 없음, 기본 모델 gemini-4-neon, 생각 단계 medium
 * - 비밀 키 줄바꿈 되돌리기(normalizePrivateKey)
 * - Vertex 익스프레스 모드로 실제 라이브러리 경로를 끝까지: 가짜 fetch가 Gemini 흘려 받기(SSE) 답을 돌려주고,
 *   요청에 모델 이름·생각 단계·답 형식(JSON 스키마)이 들어가는지, 답이 화면에 흘러가고 방에 저장되는지
 * - Vertex가 404를 돌려주면 규칙 답으로 넘어가고 llm_error를 남기는지
 * - 키가 없으면 '지금은 질문에 답할 수 없어요'로 답하는지
 * - 시험용 모델(MockLanguageModelV4)로 질문 답 저장
 * - 흐름 중간 방(후보를 보여 준 뒤)의 지시문에 상황 칸(조건, 지역과 이동 시간, 후보, 다음 버튼)이 있고, 친구가 숨긴 값이 없는지
 * - 후보를 보여 주기 전에는 지시문에 후보 이름이 없는지
 *
 * 실행: npm run check:chat
 */
import {createServer} from 'vite';
import {simulateReadableStream} from 'ai';
import {MockLanguageModelV4} from 'ai/test';

const vite = await createServer({configFile: false, server: {middlewareMode: true}, appType: 'custom', logLevel: 'error'});
let failed = 0;
let passed = 0;

function check(name, ok, detail) {
  if (ok) {
    passed += 1;
    return;
  }
  failed += 1;
  console.error(`✗ ${name}${detail !== undefined ? `\n  ${typeof detail === 'string' ? detail : JSON.stringify(detail).slice(0, 800)}` : ''}`);
}

const EMPTY_REPLY = {
  button: null, ranks: null, hub: null, rank: null, placeName: null, budget: null, foods: null, avoid: null, transport: null,
  to: null, message: null, date: null, time: null, people: null, text: '', mascot: 'Default',
};

function mockModel(json) {
  return new MockLanguageModelV4({
    doStream: async () => ({
      stream: simulateReadableStream({
        chunks: [
          {type: 'text-start', id: 't'},
          {type: 'text-delta', id: 't', delta: JSON.stringify(json)},
          {type: 'text-end', id: 't'},
          {
            type: 'finish',
            finishReason: {unified: 'stop', raw: undefined},
            usage: {
              inputTokens: {total: 1, noCache: 1, cacheRead: undefined, cacheWrite: undefined},
              outputTokens: {total: 1, text: 1, reasoning: undefined},
            },
          },
        ],
      }),
    }),
  });
}

/** OpenAI Responses API(흘려 받기) 모양의 가짜 응답입니다. */
function openaiSse(json) {
  const text = JSON.stringify(json);
  const events = [
    {type: 'response.created', response: {id: 'resp_1', created_at: 1, model: 'gpt-6.2-sol'}},
    {type: 'response.output_item.added', output_index: 0, item: {type: 'message', id: 'msg_1', status: 'in_progress', role: 'assistant', content: []}},
    {type: 'response.output_text.delta', item_id: 'msg_1', output_index: 0, content_index: 0, delta: text},
    {type: 'response.output_item.done', output_index: 0, item: {type: 'message', id: 'msg_1', status: 'completed', role: 'assistant', content: [{type: 'output_text', text, annotations: []}]}},
    {type: 'response.completed', response: {usage: {input_tokens: 10, output_tokens: 20}}},
  ];
  const body = events.map((event) => `data: ${JSON.stringify(event)}\n\n`).join('') + 'data: [DONE]\n\n';
  return new Response(body, {status: 200, headers: {'Content-Type': 'text/event-stream'}});
}

/** Gemini streamGenerateContent(alt=sse) 모양의 가짜 응답입니다. JSON 글을 몇 조각으로 나눠 보냅니다. */
function geminiSse(json) {
  const text = JSON.stringify(json);
  const size = Math.ceil(text.length / 4);
  const pieces = [];
  for (let i = 0; i < text.length; i += size) pieces.push(text.slice(i, i + size));
  const events = pieces.map((piece, i) => ({
    candidates: [{content: {role: 'model', parts: [{text: piece}]}, ...(i === pieces.length - 1 ? {finishReason: 'STOP'} : {})}],
    ...(i === pieces.length - 1 ? {usageMetadata: {promptTokenCount: 10, candidatesTokenCount: 20, totalTokenCount: 30}} : {}),
  }));
  const body = events.map((event) => `data: ${JSON.stringify(event)}\r\n\r\n`).join('');
  return new Response(body, {status: 200, headers: {'Content-Type': 'text/event-stream'}});
}

try {
  const model = await vite.ssrLoadModule('/server/model.ts');
  const service = await vite.ssrLoadModule('/server/room-service.ts');
  const chat = await vite.ssrLoadModule('/server/chat-service.ts');
  const prompt = await vite.ssrLoadModule('/server/agent-prompt.ts');
  const roomLib = await vite.ssrLoadModule('/src/shared/room.ts');
  const placesLib = await vite.ssrLoadModule('/src/shared/places.ts');

  /* ---------- 모델 고르기(네트워크 없음) ---------- */
  const SA = {GOOGLE_VERTEX_PROJECT: 'demo-project', GOOGLE_CLIENT_EMAIL: 'bot@demo-project.iam.gserviceaccount.com', GOOGLE_PRIVATE_KEY: 'x'};
  const cases = [
    ['키 없음', {}, {provider: 'none'}],
    ['OpenAI 키만', {OPENAI_API_KEY: 'k'}, {provider: 'openai', modelId: 'gpt-6.2-sol', reasoningEffort: 'low'}],
    ['OpenAI 모델 바꿈', {OPENAI_API_KEY: 'k', OPENAI_MODEL: 'gpt-6-luna'}, {provider: 'openai', modelId: 'gpt-6-luna', reasoningEffort: 'none'}],
    ['Vertex API 키만', {GOOGLE_VERTEX_API_KEY: 'k'}, {provider: 'vertex', auth: 'apiKey', modelId: 'gemini-4-neon', thinkingLevel: 'medium'}],
    ['둘 다 있으면 Vertex', {GOOGLE_VERTEX_API_KEY: 'k', OPENAI_API_KEY: 'k'}, {provider: 'vertex', auth: 'apiKey'}],
    ['AI_PROVIDER=openai면 OpenAI', {AI_PROVIDER: 'openai', GOOGLE_VERTEX_API_KEY: 'k', OPENAI_API_KEY: 'k'}, {provider: 'openai', fellBack: false}],
    ['AI_PROVIDER=vertex인데 Vertex 키 없음 → OpenAI', {AI_PROVIDER: 'vertex', OPENAI_API_KEY: 'k'}, {provider: 'openai', fellBack: true}],
    ['AI_PROVIDER=openai인데 OpenAI 키 없음 → Vertex', {AI_PROVIDER: 'OpenAI', GOOGLE_VERTEX_API_KEY: 'k'}, {provider: 'vertex', fellBack: true}],
    ['서비스 계정', SA, {provider: 'vertex', auth: 'serviceAccount', location: 'global'}],
    ['서비스 계정 + 위치', {...SA, GOOGLE_VERTEX_LOCATION: 'us-central1'}, {provider: 'vertex', location: 'us-central1'}],
    ['서비스 계정 값 하나 빠짐 → OpenAI', {GOOGLE_VERTEX_PROJECT: 'p', GOOGLE_CLIENT_EMAIL: 'e', OPENAI_API_KEY: 'k'}, {provider: 'openai'}],
    ['키 파일 JSON', {GOOGLE_SERVICE_ACCOUNT_JSON: JSON.stringify({project_id: 'p', client_email: 'e', private_key: 'k'})}, {provider: 'vertex', auth: 'serviceAccountJson'}],
    ['깨진 JSON은 무시', {GOOGLE_SERVICE_ACCOUNT_JSON: '{', OPENAI_API_KEY: 'k'}, {provider: 'openai'}],
    ['모델·생각 단계 바꿈', {GOOGLE_VERTEX_API_KEY: 'k', VERTEX_MODEL: 'gemini-4-hydrogen', VERTEX_THINKING_LEVEL: 'LOW'}, {modelId: 'gemini-4-hydrogen', thinkingLevel: 'low'}],
    ['모르는 생각 단계 → medium', {GOOGLE_VERTEX_API_KEY: 'k', VERTEX_THINKING_LEVEL: 'max'}, {thinkingLevel: 'medium'}],
    ['빈 값은 없는 것', {GOOGLE_VERTEX_API_KEY: '  ', OPENAI_API_KEY: ''}, {provider: 'none'}],
  ];
  const warn = console.warn;
  console.warn = () => {};
  for (const [name, env, expected] of cases) {
    const got = model.chooseModel(env);
    const ok = Object.entries(expected).every(([key, value]) => got[key] === value);
    check(`모델 고르기: ${name}`, ok, {got, expected});
  }
  console.warn = warn;
  check('기본 모델은 gemini-4-neon', model.DEFAULT_VERTEX_MODEL === 'gemini-4-neon' && model.DEFAULT_VERTEX_THINKING === 'medium');
  check('비밀 키 \\n 되돌리기', model.normalizePrivateKey('"-----BEGIN-----\\nabc\\n-----END-----\\n"') === '-----BEGIN-----\nabc\n-----END-----\n');
  check('비밀 키 줄바꿈은 그대로', model.normalizePrivateKey('a\nb') === 'a\nb');
  // google-auth-library가 credentials 경고를 한 번 남깁니다(동작에는 문제 없음). 검사 출력에서는 숨깁니다.
  // 경고 수로 provider를 다시 쓰는지 봅니다(새로 만들 때마다 인증 객체를 만들며 경고가 하나씩 남습니다).
  let authWarnings = 0;
  console.warn = (...args) => {
    if (String(args[0]).includes('credentials')) authWarnings += 1;
  };
  const saSetup = model.createModel(SA);
  model.createModel(SA);
  console.warn = warn;
  check('같은 서비스 계정이면 provider를 다시 씀(토큰 다시 받지 않음)', authWarnings === 1, authWarnings);
  check('서비스 계정 모델은 네트워크 없이 만들어짐', saSetup?.choice.provider === 'vertex' && saSetup.maxOutputTokens >= 4000 && saSetup.providerOptions.vertex.thinkingConfig.thinkingLevel === 'medium');
  const openaiSetup = model.createModel({OPENAI_API_KEY: 'k'});
  check('OpenAI 설정 생각 단계 low', openaiSetup?.providerOptions.openai.reasoningEffort === 'low' && openaiSetup.intentTimeoutMs === 10_000);

  /* ---------- 흐름 중간 방 만들기(2판 regionFirst 흐름) ---------- */
  const backend = service.createMemoryBackend();
  const auth = {password: 'test-password', isRequired: true};
  let t = 1_800_000_000_000;
  const now = () => t;
  const get = async (sid) => (await service.getRoom(backend, {sid}, auth, now)).body;
  const post = async (sid, action) => {
    const res = await service.postAction(backend, {sid, user: 'me', action}, auth, now);
    if (res.status !== 200) throw new Error(`POST ${action.type} ${res.status} ${JSON.stringify(res.body)}`);
    return res.body;
  };
  const raw = async (sid) => JSON.parse(await backend.room(sid).read());
  const lastCard = (room, kind) => [...room.people.me.feed].reverse().find((e) => e.from === 'agent' && e.card?.kind === kind)?.card;

  async function newRoom() {
    const res = await service.createSession(backend, {}, auth, '10.9.0.1', now, () => 0.3);
    const sid = res.body.sid;
    await post(sid, {type: 'goOnboarding', step: 'intro'});
    await post(sid, {type: 'goOnboarding', step: 'connect'});
    await post(sid, {type: 'saveServices', services: ['calendar', 'contacts']});
    await post(sid, {type: 'finishOnboarding'});
    await post(sid, {type: 'say', text: '토요일 저녁 모임 장소 정해 줘'});
    return sid;
  }

  const sid = await newRoom();
  let room = await get(sid);
  check('조건 카드 단계', room.meeting && room.regionFirst && Boolean(lastCard(room, 'conditionInput')));
  {
    const r = await raw(sid);
    const {system} = prompt.buildPrompt(r, r.people.me.feed.at(-1).id);
    check('조건 단계 지시문: 다음 버튼 안내', system.includes("'공개 조건 보내기'"), system.split('## 지금 단계와 다음 할 일')[1]?.slice(0, 300));
  }

  room = await post(sid, {type: 'setConditions', conditions: {start: 'jamsil', transport: 'transit', budget: '2~3만원', foods: ['국물'], avoid: ['날것'], hidden: []}});
  const region = lastCard(room, 'region');
  check('지역 카드', room.recommend === 'region' && region?.hubs?.length > 0);
  {
    const r = await raw(sid);
    const {system} = prompt.buildPrompt(r, r.people.me.feed.at(-1).id);
    check('지역 단계 지시문: 추천 지역과 이동 시간', system.includes('## 만날 지역과 이동 시간') && system.includes(`지역 카드에서 추천한 곳: ${region.hubs[0].area}`) && /나\(주최자\) 대중교통 (약 )?\d+분/.test(system), system.split('## 만날 지역과 이동 시간')[1]?.slice(0, 400));
    check('지역 단계 지시문: 정하기 버튼', system.includes(`${region.hubs[0].area}`) && system.includes('정하기'));
  }
  const hub = region.hubs.find((h) => placesLib.HUBS_WITH_PLACES.includes(h.hub))?.hub;
  room = await post(sid, {type: 'chooseRegion', region: hub});
  {
    const r = await raw(sid);
    const {system} = prompt.buildPrompt(r, r.people.me.feed.at(-1).id);
    const names = roomLib.rankedAll(r).slice(0, 3).map((item) => placesLib.PLACES[item.place].name);
    check('후보를 보여 주기 전에는 후보 이름 없음', names.every((name) => !system.includes(name)) && system.includes('아직 식당 후보를 보여 주지 않았다'), names);
    check('조건 모음 단계: 식당 추천받기 안내', system.includes("'식당 추천받기'"));
  }
  room = await post(sid, {type: 'requestRecommend'});
  check('후보 카드', room.recommend === 'final' && Boolean(lastCard(room, 'recommend')), room.recommend);

  /* ---------- 지시문 상황 칸 ---------- */
  room = await post(sid, {type: 'say', text: '2번이랑 3번 차이가 뭐야?'});
  {
    const r = await raw(sid);
    const pending = roomLib.pendingReply(r.people.me);
    const {system, prompt: userPrompt, userText} = prompt.buildPrompt(r, pending.id);
    const shown = roomLib.currentPlaces(r).map((item) => placesLib.PLACES[item.place].name);
    for (const section of ['# 역할', '# 의도 고르기', '# 답 쓰는 법', '# 사실만 말하기', '## 모임', '## 지금 단계와 다음 할 일', '## 조건', '## 만날 지역과 이동 시간', '## 보여 준 후보(순위대로)']) {
      check(`지시문 칸 ${section}`, system.includes(section));
    }
    check('지시문에 보여 준 후보 모두', shown.length >= 3 && shown.every((name) => system.includes(name)), shown);
    check('지시문에 1~3순위', /1순위 .+\n[\s\S]*2순위 [\s\S]*3순위 /.test(system));
    check('지시문에 미리 알아둘 점', system.includes('미리 알아둘 점:'));
    check('지시문에 영업시간·주차·예약', /토요일 (\d{2}:\d{2}~|영업시간 정보 없음|휴무)/.test(system) && /(주차 불가|주차 가능|주차 정보 없음)/.test(system) && /네이버 예약/.test(system));
    check('지시문에 다음 버튼(투표 시작)', system.includes('비교하고 투표하기') && system.includes("'추가 후보 받기'"));
    const friends = system.split('\n').find((line) => line.startsWith('함께하는 사람'));
    check('친구 줄에 공개 조건과 비공개 개수', friends?.includes('민지 님') && friends.includes('공개하지 않은 조건 1개') && friends.includes('국물'), friends);
    check('친구가 숨긴 예산 값 없음', !/2~3만원|1~2만원/.test(friends ?? '') && !/민지 (님 )?2~3만원|서연 (님 )?1~2만원/.test(system));
    check('사용자 말', userText === '2번이랑 3번 차이가 뭐야?' && userPrompt.endsWith('주최자: 2번이랑 3번 차이가 뭐야?'), userPrompt.slice(-80));
    check('지시문 길이(토큰 아끼기)', system.length < 12000, system.length);
  }

  /* ---------- Vertex 익스프레스 모드: 실제 라이브러리 경로(가짜 fetch) ---------- */
  const answer = '2순위는 역에서 더 가깝고, 3순위는 가격대가 조금 낮아요. 자세한 차이는 \'추천 근거\'에서 볼 수 있어요.';
  const requests = [];
  const fakeFetch = async (url, init) => {
    requests.push({url: String(url), headers: new Headers(init?.headers), body: JSON.parse(String(init?.body ?? '{}'))});
    return geminiSse({intent: 'ask', ...EMPTY_REPLY, text: answer, mascot: 'Thinking'});
  };
  {
    const pending = roomLib.pendingReply((await get(sid)).people.me);
    const response = await chat.streamReply(backend, {sid, entryId: pending.id, createdAt: room.createdAt}, {now, vars: {GOOGLE_VERTEX_API_KEY: 'test-key'}, fetch: fakeFetch});
    const text = await response.text();
    const req = requests[0];
    check('Vertex 요청 1번', requests.length === 1, requests.length);
    check('Vertex 주소: 익스프레스 + gemini-4-neon + 흘려 받기', req?.url.startsWith('https://aiplatform.googleapis.com/v1/publishers/google/models/gemini-4-neon:streamGenerateContent'), req?.url);
    check('Vertex 키는 머리글로', req?.headers.get('x-goog-api-key') === 'test-key' && !req.url.includes('test-key'));
    check('생각 단계 medium, 생각 글 받지 않음', req?.body.generationConfig?.thinkingConfig?.thinkingLevel === 'medium' && req.body.generationConfig.thinkingConfig.includeThoughts === false, req?.body.generationConfig);
    check('답 형식 JSON 스키마', req?.body.generationConfig?.responseMimeType === 'application/json' && Boolean(req.body.generationConfig.responseJsonSchema?.properties?.intent), Object.keys(req?.body.generationConfig ?? {}));
    check('출력 한도', req?.body.generationConfig?.maxOutputTokens === 6000);
    check('temperature 넣지 않음', req?.body.generationConfig?.temperature === undefined);
    check('지시문은 systemInstruction', JSON.stringify(req?.body.systemInstruction ?? '').includes('그린이'));
    check('Vertex 답 흘려 보냄', response.status === 200 && text === answer, text);
    const saved = await raw(sid);
    const entry = saved.people.me.feed.find((e) => e.id === pending.id);
    check('Vertex 답 저장', entry?.text === answer && entry.gpt?.state === 'done' && entry.mascot === 'Thinking', entry);
    const ok = (saved.log ?? []).filter((e) => e.type === 'llm_ok').at(-1);
    check('llm_ok에 provider·모델', ok?.payload.provider === 'vertex' && ok.payload.model === 'gemini-4-neon' && ok.payload.thinking === 'medium', ok);
    check('기록에 키 값 없음', !JSON.stringify(saved.log).includes('test-key'));
  }

  /* ---------- Vertex 의도(빼기)도 정해진 흐름으로 ---------- */
  {
    const before = roomLib.currentPlaces(await raw(sid));
    await post(sid, {type: 'say', text: '3번째 빼 줘'});
    const pending = roomLib.pendingReply((await get(sid)).people.me);
    const exFetch = async () => geminiSse({intent: 'exclude', ...EMPTY_REPLY, rank: 3});
    const response = await chat.streamReply(backend, {sid, entryId: pending.id}, {now, vars: {GOOGLE_VERTEX_API_KEY: 'test-key'}, fetch: exFetch});
    await response.text();
    const after = await raw(sid);
    check('Vertex 의도로 빼기', after.excluded.includes(before[2].place), after.excluded);
  }

  /* ---------- Vertex 오류 → 규칙 답 ---------- */
  {
    await post(sid, {type: 'say', text: '여기 주차 돼?'});
    const pending = roomLib.pendingReply((await get(sid)).people.me);
    const errorFetch = async () =>
      new Response(JSON.stringify({error: {code: 404, message: 'Publisher Model was not found', status: 'NOT_FOUND'}}), {status: 404, headers: {'Content-Type': 'application/json'}});
    const errorLog = console.error;
    const logged = [];
    console.error = (...args) => logged.push(args.join(' '));
    const response = await chat.streamReply(backend, {sid, entryId: pending.id}, {now, vars: {GOOGLE_VERTEX_API_KEY: 'test-key'}, fetch: errorFetch});
    const text = await response.text();
    console.error = errorLog;
    const saved = await raw(sid);
    const failure = (saved.log ?? []).filter((e) => e.type === 'llm_error').at(-1);
    check('404면 규칙 답(질문)', text === '답을 만들지 못했어요. 잠시 뒤에 다시 써 주세요.', text);
    check('404면 llm_error + fallback_used', failure?.payload.provider === 'vertex' && failure.payload.status === 404 && (saved.log ?? []).some((e) => e.type === 'fallback_used' && e.payload.reason === 'llm_error'), failure);
    check('서버 로그에 상태 코드, 키 없음', logged.some((line) => line.includes('404')) && !logged.join('\n').includes('test-key'), logged);
  }

  /* ---------- Vertex 오류 → OpenAI로 한 번 더 ---------- */
  {
    await post(sid, {type: 'say', text: '여기 몇 시까지 해?'});
    const pending = roomLib.pendingReply((await get(sid)).people.me);
    const reply = '토요일은 밤 10시까지 열어요.';
    const urls = [];
    const mixedFetch = async (url) => {
      urls.push(String(url));
      if (String(url).includes('aiplatform.googleapis.com')) {
        return new Response(JSON.stringify({error: {code: 404, message: 'Publisher Model was not found', status: 'NOT_FOUND'}}), {status: 404, headers: {'Content-Type': 'application/json'}});
      }
      return openaiSse({intent: 'ask', ...EMPTY_REPLY, text: reply, mascot: 'Talking'});
    };
    const errorLog = console.error;
    console.error = () => {};
    const response = await chat.streamReply(backend, {sid, entryId: pending.id}, {now, vars: {GOOGLE_VERTEX_API_KEY: 'test-key', OPENAI_API_KEY: 'openai-key'}, fetch: mixedFetch});
    const text = await response.text();
    console.error = errorLog;
    const saved = await raw(sid);
    const log = saved.log ?? [];
    check('Vertex가 실패하면 OpenAI 답', text === reply, {text, urls});
    check('Vertex 다음 OpenAI 순서로 부름', urls.length === 2 && urls[0].includes('aiplatform') && urls[1].includes('openai'), urls);
    check('기록: vertex llm_error 뒤 openai llm_ok', log.some((e) => e.type === 'llm_error' && e.payload.provider === 'vertex') && log.filter((e) => e.type === 'llm_ok').at(-1)?.payload.provider === 'openai', log.slice(-3));
    check('OpenAI로 답하면 규칙 답 아님', !log.slice(-2).some((e) => e.type === 'fallback_used'), log.slice(-2));
  }

  /* ---------- 키 없음 ---------- */
  {
    await post(sid, {type: 'say', text: '1번은 몇 시까지 해?'});
    const pending = roomLib.pendingReply((await get(sid)).people.me);
    const response = await chat.streamReply(backend, {sid, entryId: pending.id}, {now, vars: {}});
    const text = await response.text();
    check('키 없으면 안내', text === '지금은 질문에 답할 수 없어요. 카드의 버튼으로 계속 진행해 주세요.', text);
  }

  /* ---------- 시험용 모델(testModel) ---------- */
  {
    await post(sid, {type: 'say', text: '민지는 뭐 못 먹어?'});
    const pending = roomLib.pendingReply((await get(sid)).people.me);
    const reply = '민지 님은 날것을 빼 달라고 했어요. 예산은 비공개로 정한 조건이라 내용은 알 수 없어요.';
    const response = await chat.streamReply(backend, {sid, entryId: pending.id}, {now, testModel: mockModel({intent: 'ask', ...EMPTY_REPLY, text: reply, mascot: 'Talking'})});
    const text = await response.text();
    const saved = await raw(sid);
    check('시험용 모델 답 저장', text === reply && saved.people.me.feed.find((e) => e.id === pending.id)?.text === reply, text);
  }

  /* ---------- 투표 뒤·예약 단계 지시문 ---------- */
  {
    room = await post(sid, {type: 'startVote'});
    const ballot = room.ballot;
    room = await post(sid, {type: 'toggleVote', place: ballot[0]});
    room = await post(sid, {type: 'finishVote'});
    room = await get(sid);
    const result = lastCard(room, 'voteResult');
    let r = await raw(sid);
    let {system} = prompt.buildPrompt(r, r.people.me.feed.at(-1).id);
    check('투표 결과 지시문', system.includes('## 투표') && system.includes('투표 결과:') && system.includes("'정하기'"), system.split('## 투표')[1]?.slice(0, 300));
    room = await post(sid, {type: 'chooseFinal', place: result.top[0]});
    room = await post(sid, {type: 'startReservation', where: 'final_card'});
    r = await raw(sid);
    ({system} = prompt.buildPrompt(r, r.people.me.feed.at(-1).id));
    check('예약 확인 단계 지시문', system.includes('## 최종 장소와 예약') && system.includes("'네, 동의합니다'") && system.includes('예약 내용 확인 중'), system.split('## 최종 장소와 예약')[1]?.slice(0, 300));
  }
} catch (error) {
  failed += 1;
  console.error(error);
} finally {
  await vite.close();
}

if (failed > 0) {
  console.error(`\ncheck:chat 실패 (${passed}개 통과, ${failed}개 실패)`);
  process.exit(1);
}
console.log(`check:chat 통과 (${passed}개 통과, 0개 실패)`);
