import { chatLimits } from '../protocol.ts';
import { ChatFailure } from './request.ts';

export type ChatConfig = ReturnType<typeof readConfig>;

export function readConfig(get: (key: string) => string | undefined, allowLocal: boolean) {
  const fail = () => new ChatFailure(503, 'UNAVAILABLE');
  const required = (key: string) => {
    const value = get(key)?.trim();
    if (!value) throw fail();
    return value;
  };
  const number = (key: string, fallback: number, min: number, max: number, integer = true) => {
    const raw = get(key)?.trim();
    const value = raw ? Number(raw) : fallback;
    if (!Number.isFinite(value) || value < min || value > max || (integer && !Number.isInteger(value))) throw fail();
    return value;
  };
  const trustedUrl = (key: string) => {
    const url = URL.parse(required(key));
    const local = allowLocal && url?.protocol === 'http:' && ['127.0.0.1', 'localhost', '[::1]'].includes(url.hostname);
    if (!url || (url.protocol !== 'https:' && !local) || url.username || url.password || url.search || url.hash) throw fail();
    return url;
  };
  const endpoint = trustedUrl('AI_BASE_URL');
  endpoint.pathname = `${endpoint.pathname.replace(/\/+$/, '').replace(/\/chat\/completions$/, '')}/chat/completions`;
  const rateSecret = required('AI_RATE_LIMIT_SECRET');
  if (rateSecret.length < 32) throw fail();
  const requestTimeout = number('AI_REQUEST_TIMEOUT_MS', 45000, 1000, 50000);
  return {
    endpoint,
    apiKey: required('AI_API_KEY'),
    primary: required('AI_PRIMARY_MODEL'),
    fallback: get('AI_FALLBACK_MODEL')?.trim(),
    temperature: get('AI_TEMPERATURE')?.trim() === 'omit' ? undefined : number('AI_TEMPERATURE', 0.3, 0, 1, false),
    tokens: number('AI_MAX_OUTPUT_TOKENS', 300, 16, 600),
    history: number('AI_MAX_HISTORY_MESSAGES', chatLimits.history, 0, chatLimits.history),
    input: number('AI_MAX_INPUT_CHARS', chatLimits.input, 1, chatLimits.input),
    knowledgeBytes: number('AI_KNOWLEDGE_MAX_BYTES', 48000, 4000, 64000),
    firstTimeout: number('AI_FIRST_TOKEN_TIMEOUT_MS', Math.min(15000, requestTimeout), 100, requestTimeout),
    requestTimeout,
    redis: trustedUrl('AI_REDIS_REST_URL'),
    redisToken: required('AI_REDIS_REST_TOKEN'),
    rateSecret,
    minute: number('AI_RATE_LIMIT_PER_MINUTE', 5, 1, 60),
    day: number('AI_RATE_LIMIT_PER_DAY', 30, 1, 1000),
    global: number('AI_GLOBAL_RATE_LIMIT_PER_DAY', 200, 1, 100000),
  };
}
