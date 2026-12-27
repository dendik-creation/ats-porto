import { chatLimits } from '../protocol.ts';
import type { ChatConfig } from './config.ts';
import type { ChatKnowledge } from './knowledge.ts';
import { buildChatPrompt } from './prompt.ts';
import { startCompletion } from './provider.ts';
import { readChatUsage, reserveChat } from './rate-limit.ts';
import { ChatFailure, validateRequest, validateRequestOrigin } from './request.ts';

const safeHeaders = {
  'Cache-Control': 'no-store, no-transform',
  'X-Content-Type-Options': 'nosniff',
  'X-Robots-Tag': 'noindex',
};

export function chatError(error: unknown) {
  const failure = error instanceof ChatFailure ? error : new ChatFailure(503, 'UNAVAILABLE');
  const headers = new Headers(safeHeaders);
  if (failure.retryAfter) headers.set('Retry-After', String(failure.retryAfter));
  if (failure.status === 405) headers.set('Allow', 'POST');
  return Response.json({ code: failure.code }, { status: failure.status, headers });
}

export async function respondWithUsage(
  request: Request,
  origin: string,
  clientAddress: () => string,
  getConfig: () => ChatConfig,
  fetcher = fetch,
) {
  try {
    validateRequestOrigin(request, origin);
    const usage = await readChatUsage(getConfig(), clientAddress(), fetcher);
    return Response.json(usage, { headers: safeHeaders });
  } catch (error) {
    return chatError(error);
  }
}

export async function respondToChat(
  request: Request,
  origin: string,
  clientAddress: () => string,
  getConfig: () => ChatConfig,
  knowledge: ChatKnowledge,
  fetcher = fetch,
) {
  if (request.method !== 'POST') return chatError(new ChatFailure(405, 'METHOD_NOT_ALLOWED'));
  let release: (() => Promise<void>) | undefined;
  try {
    const input = await validateRequest(request, origin);
    const config = getConfig();
    if (input.message.length > config.input || input.history.some((turn) => turn.role === 'user' && turn.content.length > config.input)) {
      throw new ChatFailure(400, 'INVALID_REQUEST');
    }
    const historyLimit = config.history - config.history % 2;
    input.history = historyLimit ? input.history.slice(-historyLimit) : [];
    request.signal.throwIfAborted();
    const reservation = await reserveChat(config, clientAddress(), fetcher);
    release = reservation.release;
    const timeout = AbortSignal.timeout(config.requestTimeout);
    const controller = new AbortController();
    const signal = AbortSignal.any([request.signal, timeout, controller.signal]);
    signal.throwIfAborted();
    const { messages, closing } = buildChatPrompt(knowledge, input, config.knowledgeBytes);
    const upstream = await startCompletion(config, messages, signal, fetcher);
    if (signal.aborted) {
      upstream.cancel();
      throw timeout.aborted ? new ChatFailure(504, 'TIMEOUT') : new ChatFailure(502, 'STREAM_INTERRUPTED');
    }

    const encoder = new TextEncoder();
    const encode = (event: string, data: object) => encoder.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
    const answerLimit = chatLimits.answer - closing.length;
    let first: typeof upstream.first | undefined = upstream.first;
    let content = '';
    let closed = false;
    let cancelled = false;
    const cleanup = async () => {
      if (closed) return;
      closed = true;
      signal.removeEventListener('abort', onAborted);
      controller.abort();
      upstream.cancel();
      await release?.();
    };
    const onAborted = () => { void cleanup(); };
    signal.addEventListener('abort', onAborted, { once: true });
    const stream = new ReadableStream<Uint8Array>({
      async pull(output) {
        try {
          signal.throwIfAborted();
          const chunk = first ?? await upstream.next();
          first = undefined;
          signal.throwIfAborted();
          const delta = chunk.content?.slice(0, answerLimit - content.length);
          if (delta) {
            content += delta;
            output.enqueue(encode('delta', { content: delta }));
          }
          if (chunk.finish || content.length >= answerLimit) {
            const finishReason = content.length >= answerLimit ? 'length' : chunk.finish;
            if (closing) {
              content += closing;
              output.enqueue(encode('delta', { content: closing }));
            }
            output.enqueue(encode('done', {
              finishReason,
              links: knowledge.links.filter((link) => content.includes(link)),
              usage: reservation.usage,
            }));
            output.close();
            await cleanup();
          }
        } catch {
          if (!cancelled) {
            if (!request.signal.aborted) {
              output.enqueue(encode('error', { code: timeout.aborted ? 'TIMEOUT' : 'STREAM_INTERRUPTED' }));
            }
            output.close();
          }
          await cleanup();
        }
      },
      cancel() {
        cancelled = true;
        return cleanup();
      },
    });
    return new Response(stream, { headers: { ...safeHeaders, 'Content-Type': 'text/event-stream; charset=utf-8' } });
  } catch (error) {
    await release?.();
    return chatError(error);
  }
}
