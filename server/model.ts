/**
 * 에이전트 답에 쓰는 AI 모델을 고릅니다(2026-12-15 팀 요청: Vertex AI의 Gemini 4 Neon, 생각 단계 medium).
 *
 * - 고르는 규칙(chooseModel)은 네트워크를 쓰지 않는 순수 함수입니다. 시험(scripts/check-chat.mjs)이 환경 변수 조합별로 확인합니다.
 * - AI_PROVIDER가 vertex | openai면 그쪽을 먼저 씁니다. 비워 두면 Vertex 키가 있을 때 Vertex, 없으면 OpenAI입니다.
 *   고른 쪽의 키가 없으면 다른 쪽 키로 넘어갑니다(설문 당일에 키 하나가 빠져도 답이 끊기지 않게).
 * - Vertex 인증은 두 가지입니다.
 *   1) 익스프레스 모드: GOOGLE_VERTEX_API_KEY 하나.
 *   2) 서비스 계정: GOOGLE_VERTEX_PROJECT + GOOGLE_CLIENT_EMAIL + GOOGLE_PRIVATE_KEY(또는 키 파일 JSON 전체를 GOOGLE_SERVICE_ACCOUNT_JSON에).
 *      Vercel 서버 함수에는 키 파일을 둘 수 없어서 googleAuthOptions.credentials로 값을 직접 넘깁니다.
 * - 키 값은 어디에도 출력하지 않습니다. 기록에는 provider, 모델 이름, 인증 방식 이름만 남깁니다.
 */
import {createOpenAI} from '@ai-sdk/openai';
import {createVertex} from '@ai-sdk/google-vertex';
import type {LanguageModel, streamText} from 'ai';

/** streamText가 받는 providerOptions 모양입니다. */
export type ProviderOptions = NonNullable<Parameters<typeof streamText>[0]['providerOptions']>;

export type ModelEnv = Record<string, string | undefined>;

/** 2026-12-05에 팀이 정한 OpenAI 모델입니다. OPENAI_MODEL이 우선합니다. */
export const DEFAULT_OPENAI_MODEL = 'gpt-6.2-sol';
/** '네온 미디엄': Gemini 4 Neon + 생각 단계 medium(2026-12-15 팀 요청). VERTEX_MODEL, VERTEX_THINKING_LEVEL이 우선합니다. */
export const DEFAULT_VERTEX_MODEL = 'gemini-4-neon';
export const DEFAULT_VERTEX_THINKING = 'medium';
/** 서비스 계정 방식의 기본 위치입니다. 'global'은 aiplatform.googleapis.com으로 갑니다. */
export const DEFAULT_VERTEX_LOCATION = 'global';

/**
 * 생각하는 단계를 끌 수 있는(reasoningEffort 'none') OpenAI 모델입니다(node_modules/@ai-sdk/openai/docs/03-openai.mdx).
 * 나머지 모델(gpt-6.2-sol 등)은 가장 낮은 단계가 'low'라서 'low'로 부릅니다.
 */
export const NO_REASONING_MODELS = new Set(['gpt-6-luna', 'gpt-6-sol', 'gpt-6.1-terra', 'gpt-5.6']);

/** Gemini 생각 단계입니다. 모델마다 받는 단계가 다릅니다(gemini-4-neon은 low·medium·high·xhigh). */
export const THINKING_LEVELS = ['minimal', 'low', 'medium', 'high', 'xhigh'] as const;
export type ThinkingLevel = (typeof THINKING_LEVELS)[number];

export type VertexAuth = 'apiKey' | 'serviceAccount' | 'serviceAccountJson' | 'adc';

export type ModelChoice =
  | {provider: 'vertex'; modelId: string; auth: VertexAuth; location?: string; thinkingLevel: ThinkingLevel; fellBack: boolean}
  | {provider: 'openai'; modelId: string; reasoningEffort: 'none' | 'low'; fellBack: boolean}
  | {provider: 'none'};

/** 한 번 부를 때 쓰는 설정입니다. 시간 제한은 생각 단계가 있는 Vertex가 더 깁니다. */
export type ModelSetup = {
  choice: Exclude<ModelChoice, {provider: 'none'}>;
  model: LanguageModel;
  providerOptions: ProviderOptions;
  maxOutputTokens: number;
  /** 이 시간 안에 의도를 고르지 못하면 규칙으로 고릅니다. */
  intentTimeoutMs: number;
  /** 질문 답 전체를 기다리는 시간입니다. */
  answerTimeoutMs: number;
};

function value(env: ModelEnv, name: string): string | undefined {
  const raw = env[name]?.trim();
  return raw ? raw : undefined;
}

type ServiceAccount = {client_email: string; private_key: string; project_id?: string};

/**
 * Vercel 화면에 붙여 넣은 비밀 키를 원래 모양으로 되돌립니다.
 * 줄바꿈이 '\n' 글자로 들어오거나, 앞뒤에 따옴표가 붙어 들어오는 경우가 많습니다.
 */
export function normalizePrivateKey(raw: string): string {
  let key = raw.trim();
  if ((key.startsWith('"') && key.endsWith('"')) || (key.startsWith("'") && key.endsWith("'"))) key = key.slice(1, -1);
  return key.replace(/\\r\\n|\\n/g, '\n').replace(/\r\n/g, '\n');
}

function serviceAccountJson(env: ModelEnv): ServiceAccount | undefined {
  const raw = value(env, 'GOOGLE_SERVICE_ACCOUNT_JSON');
  if (!raw) return undefined;
  try {
    const parsed = JSON.parse(raw) as Partial<ServiceAccount>;
    if (typeof parsed.client_email !== 'string' || typeof parsed.private_key !== 'string') return undefined;
    return {client_email: parsed.client_email, private_key: normalizePrivateKey(parsed.private_key), project_id: parsed.project_id};
  } catch {
    // 값은 출력하지 않습니다.
    console.warn('[model] GOOGLE_SERVICE_ACCOUNT_JSON을 JSON으로 읽지 못했습니다.');
    return undefined;
  }
}

/** Vertex를 쓸 수 있는 인증 방식입니다. 없으면 undefined입니다. 익스프레스 모드(키 하나)가 가장 앞입니다. */
function vertexAuth(env: ModelEnv): {auth: VertexAuth; project?: string} | undefined {
  if (value(env, 'GOOGLE_VERTEX_API_KEY')) return {auth: 'apiKey'};
  const json = serviceAccountJson(env);
  const project = value(env, 'GOOGLE_VERTEX_PROJECT') ?? json?.project_id;
  if (json && project) return {auth: 'serviceAccountJson', project};
  if (project && value(env, 'GOOGLE_CLIENT_EMAIL') && value(env, 'GOOGLE_PRIVATE_KEY')) return {auth: 'serviceAccount', project};
  // 내 컴퓨터에서 gcloud 로그인이나 키 파일 경로로 시험할 때입니다. Vercel에서는 쓰지 않습니다.
  if (project && value(env, 'GOOGLE_APPLICATION_CREDENTIALS')) return {auth: 'adc', project};
  return undefined;
}

function thinkingLevel(env: ModelEnv): ThinkingLevel {
  const raw = value(env, 'VERTEX_THINKING_LEVEL')?.toLowerCase();
  if (!raw) return DEFAULT_VERTEX_THINKING;
  if ((THINKING_LEVELS as readonly string[]).includes(raw)) return raw as ThinkingLevel;
  console.warn(`[model] VERTEX_THINKING_LEVEL 값을 알 수 없어 ${DEFAULT_VERTEX_THINKING}을 씁니다.`);
  return DEFAULT_VERTEX_THINKING;
}

/** 환경 변수로 어떤 모델을 쓸지 고릅니다. 네트워크를 쓰지 않습니다. */
export function chooseModel(env: ModelEnv): ModelChoice {
  const requested = value(env, 'AI_PROVIDER')?.toLowerCase();
  if (requested && requested !== 'vertex' && requested !== 'openai') {
    console.warn('[model] AI_PROVIDER는 vertex 또는 openai만 받습니다. 있는 키로 고릅니다.');
  }
  const vertex = vertexAuth(env);
  const openaiKey = value(env, 'OPENAI_API_KEY');

  const asVertex = (fellBack: boolean): ModelChoice => ({
    provider: 'vertex',
    modelId: value(env, 'VERTEX_MODEL') ?? DEFAULT_VERTEX_MODEL,
    auth: vertex!.auth,
    ...(vertex!.auth === 'apiKey' ? {} : {location: value(env, 'GOOGLE_VERTEX_LOCATION') ?? DEFAULT_VERTEX_LOCATION}),
    thinkingLevel: thinkingLevel(env),
    fellBack,
  });
  const asOpenAI = (fellBack: boolean): ModelChoice => {
    const modelId = value(env, 'OPENAI_MODEL') ?? DEFAULT_OPENAI_MODEL;
    return {provider: 'openai', modelId, reasoningEffort: NO_REASONING_MODELS.has(modelId) ? 'none' : 'low', fellBack};
  };

  if (requested === 'openai') {
    if (openaiKey) return asOpenAI(false);
    return vertex ? asVertex(true) : {provider: 'none'};
  }
  if (requested === 'vertex') {
    if (vertex) return asVertex(false);
    return openaiKey ? asOpenAI(true) : {provider: 'none'};
  }
  // 정하지 않았으면 Vertex 키가 있을 때 Vertex입니다. 키를 넣기 전에는 지금처럼 OpenAI로 돌아갑니다.
  if (vertex) return asVertex(false);
  if (openaiKey) return asOpenAI(false);
  return {provider: 'none'};
}

type VertexProvider = ReturnType<typeof createVertex>;
const providerCache = new Map<string, VertexProvider>();

type ExtraSettings = {
  /** 시험용: 네트워크 대신 쓰는 fetch입니다. */
  fetch?: typeof fetch;
};

/** 고른 모델을 실제로 만듭니다. 인증 토큰은 처음 부를 때 받습니다(여기서는 네트워크를 쓰지 않습니다). */
export function createModel(env: ModelEnv, extra: ExtraSettings = {}): ModelSetup | undefined {
  const choice = chooseModel(env);
  if (choice.provider === 'none') return undefined;

  if (choice.provider === 'openai') {
    const openai = createOpenAI({apiKey: value(env, 'OPENAI_API_KEY'), ...(extra.fetch ? {fetch: extra.fetch} : {})});
    return {
      choice,
      model: openai(choice.modelId),
      providerOptions: {openai: {reasoningEffort: choice.reasoningEffort, store: false}},
      // 생각하는 토큰도 이 한도에 들어갑니다. 답은 짧지만 생각할 몫을 남깁니다.
      maxOutputTokens: choice.reasoningEffort === 'none' ? 600 : 2000,
      intentTimeoutMs: 10_000,
      answerTimeoutMs: 15_000,
    };
  }

  const fetchOption = extra.fetch ? {fetch: extra.fetch} : {};
  let vertex: VertexProvider;
  if (choice.auth === 'apiKey') {
    vertex = createVertex({apiKey: value(env, 'GOOGLE_VERTEX_API_KEY'), ...fetchOption});
  } else {
    const json = serviceAccountJson(env);
    const project = value(env, 'GOOGLE_VERTEX_PROJECT') ?? json?.project_id;
    const credentials =
      choice.auth === 'serviceAccountJson' && json
        ? {client_email: json.client_email, private_key: json.private_key}
        : choice.auth === 'serviceAccount'
          ? {client_email: value(env, 'GOOGLE_CLIENT_EMAIL'), private_key: normalizePrivateKey(value(env, 'GOOGLE_PRIVATE_KEY') ?? '')}
          : undefined;
    // 서비스 계정은 접근 토큰을 받아 둡니다. 요청마다 새로 만들면 매번 토큰을 다시 받아 답이 늦어지므로,
    // 같은 설정이면 서버 함수가 살아 있는 동안 같은 provider를 다시 씁니다(값은 메모리에만 있고 출력하지 않습니다).
    const key = [choice.auth, project, choice.location, credentials?.client_email, credentials?.private_key].join('|');
    const cached = extra.fetch ? undefined : providerCache.get(key);
    vertex =
      cached ??
      createVertex({
        project,
        location: choice.location,
        // google-auth-library 11은 credentials가 '오래된 방법'이라는 경고를 한 번 남기지만 그대로 동작합니다(AI SDK 문서의 방법).
        ...(credentials ? {googleAuthOptions: {credentials}} : {}),
        ...fetchOption,
      });
    if (!cached && !extra.fetch) providerCache.set(key, vertex);
  }
  return {
    choice,
    model: vertex(choice.modelId),
    // 'vertex'와 'googleVertex' 둘 다 읽힙니다(@ai-sdk/google google-language-model.ts). 생각 글은 받지 않습니다.
    providerOptions: {vertex: {thinkingConfig: {thinkingLevel: choice.thinkingLevel, includeThoughts: false}}},
    // Gemini는 생각하는 토큰도 출력 한도에 셉니다. medium에서 답이 잘리지 않도록 넉넉히 둡니다.
    maxOutputTokens: 6000,
    // medium 생각 단계는 첫 글자가 늦게 옵니다. 너무 빨리 끊으면 규칙 답(답을 만들지 못했어요)으로 떨어집니다.
    // 2026-12-16: 실제 서비스는 flash-lite(minimal)로 대개 1~2초지만 가끔 20초가 걸립니다. 오래 기다리기보다 OpenAI로 넘기도록 12초에 끊습니다.
    intentTimeoutMs: 12_000,
    answerTimeoutMs: 25_000,
  };
}

/** 기록에 남길 모델 설명입니다. 키 값은 넣지 않습니다. */
export function describeChoice(choice: ModelChoice): Record<string, unknown> {
  if (choice.provider === 'none') return {provider: 'none'};
  if (choice.provider === 'openai') return {provider: 'openai', model: choice.modelId, effort: choice.reasoningEffort, fellBack: choice.fellBack};
  return {provider: 'vertex', model: choice.modelId, auth: choice.auth, location: choice.location ?? 'express', thinking: choice.thinkingLevel, fellBack: choice.fellBack};
}
