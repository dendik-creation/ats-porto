import { isRecord, chatLimits, type ChatError, type ChatInput, type ChatTurn } from '../protocol.ts';

export class ChatFailure extends Error {
  readonly status: number;
  readonly code: ChatError;
  readonly retryAfter?: number;
  readonly fallback: boolean;

  constructor(status: number, code: ChatError, retryAfter?: number, fallback = false) {
    super(code);
    this.status = status;
    this.code = code;
    this.retryAfter = retryAfter;
    this.fallback = fallback;
  }
}

// Limit bytes even when the sender omits Content-Length or streams the request.
export async function readBody(body: ReadableStream<Uint8Array> | null, limit: number) {
  if (!body) throw new ChatFailure(400, 'INVALID_REQUEST');
  const reader = body.getReader();
  const decoder = new TextDecoder('utf-8', { fatal: true });
  let size = 0;
  let text = '';
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) return text + decoder.decode();
      size += value.byteLength;
      if (size > limit) throw new ChatFailure(413, 'TOO_LARGE');
      text += decoder.decode(value, { stream: true });
    }
  } finally {
    void reader.cancel().catch(() => {});
    reader.releaseLock();
  }
}

export function validateRequestOrigin(request: Request, origin: string) {
  const requestOrigin = request.headers.get('origin');
  const fetchSite = request.headers.get('sec-fetch-site');
  if ((requestOrigin && requestOrigin !== origin) || fetchSite === 'cross-site' || fetchSite === 'same-site') {
    throw new ChatFailure(403, 'FORBIDDEN');
  }
}

export async function validateRequest(request: Request, origin: string, maxInput: number = chatLimits.input, maxHistory: number = chatLimits.history): Promise<ChatInput> {
  validateRequestOrigin(request, origin);
  if (request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') {
    throw new ChatFailure(415, 'UNSUPPORTED_TYPE');
  }
  if (Number(request.headers.get('content-length')) > chatLimits.bodyBytes) {
    throw new ChatFailure(413, 'TOO_LARGE');
  }

  let input: unknown;
  try {
    input = JSON.parse(await readBody(request.body, chatLimits.bodyBytes));
  } catch (error) {
    if (error instanceof ChatFailure) throw error;
    throw new ChatFailure(400, 'INVALID_REQUEST');
  }

  const invalid = () => new ChatFailure(400, 'INVALID_REQUEST');
  const shape = (value: Record<string, unknown>, keys: string[]) =>
    Object.keys(value).length === keys.length && keys.every((key) => Object.hasOwn(value, key));
  if (!isRecord(input) || !shape(input, ['message', 'history', 'context'])) throw invalid();
  const { message, history, context } = input;
  if (typeof message !== 'string' || !message.trim() || message.length > maxInput) throw invalid();
  if (!isRecord(context) || !shape(context, ['pathname', 'locale'])) throw invalid();
  const { pathname, locale } = context;
  if (typeof pathname !== 'string' || pathname.length > 240 || !/^\/(?!\/)[^?#\\\s\u0000-\u001f]*$/.test(pathname)) throw invalid();
  if (locale !== 'en' && locale !== 'id') throw invalid();
  if (!Array.isArray(history) || history.length > maxHistory || history.length % 2) throw invalid();

  let total = 0;
  const turns: ChatTurn[] = history.map((entry: unknown, index) => {
    const role = index % 2 ? 'assistant' : 'user';
    const limit = role === 'user' ? maxInput : chatLimits.historyEntry;
    if (!isRecord(entry) || !shape(entry, ['role', 'content']) || entry.role !== role
      || typeof entry.content !== 'string' || !entry.content.trim() || entry.content.length > limit) throw invalid();
    total += entry.content.length;
    return { role, content: entry.content.trim() };
  });
  if (total > chatLimits.historyTotal) throw invalid();
  return { message: message.trim(), history: turns, context: { pathname, locale } };
}
