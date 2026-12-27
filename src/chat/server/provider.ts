import { EventSourceParserStream } from 'eventsource-parser/stream';
import { chatLimits, isRecord } from '../protocol.ts';
import type { ChatConfig } from './config.ts';
import type { buildChatPrompt } from './prompt.ts';
import { ChatFailure, readBody } from './request.ts';

type CompletionMessages = ReturnType<typeof buildChatPrompt>['messages'];
type Chunk = { content?: string; finish?: 'stop' | 'length' };

async function providerFailure(response: Response) {
  let code = '';
  let message = '';
  try {
    const { error } = JSON.parse(await readBody(response.body, 4096));
    code = `${error?.code ?? ''} ${error?.type ?? ''}`.toLowerCase();
    message = typeof error?.message === 'string' ? error.message.toLowerCase() : '';
  } catch {}
  const accountFailure = /insufficient.quota|billing|credit.balance|invalid.api.key|global.limit|account.limit|quota.exceeded/.test(`${code} ${message}`);
  const modelFailure = /model[_ -](not[_ -]found|not[_ -]available|access[_ -]denied|rate[_ -]limit|tier)/.test(`${code} ${message}`)
    || /this model.*(tier|not available)|tier.*(required|model)/.test(message);
  const fallback = !accountFailure && response.status !== 401 && (
    response.status >= 500 || ([403, 404, 429].includes(response.status) && modelFailure)
  );
  const header = response.headers.get('Retry-After');
  const delay = header && (/^\d+$/.test(header) ? Number(header) : Math.ceil((Date.parse(header) - Date.now()) / 1000));
  const retryAfter = response.status === 429 && delay && Number.isFinite(delay) ? Math.min(86400, Math.max(1, delay)) : undefined;
  return new ChatFailure(response.status === 429 ? 503 : 502,
    response.status === 429 ? 'UNAVAILABLE' : 'PROVIDER_ERROR', retryAfter, fallback);
}

// Some compatible providers wrap reasoning in content rather than reporting a separate field.
function visibleContent() {
  let hidden = false;
  let pending = '';
  return (text: string, end = false) => {
    let result = '';
    pending += text;
    while (pending) {
      const marker = hidden ? '</think>' : '<think>';
      const at = pending.toLowerCase().indexOf(marker);
      if (at !== -1) {
        if (!hidden) result += pending.slice(0, at);
        pending = pending.slice(at + marker.length);
        hidden = !hidden;
        continue;
      }
      let keep = 0;
      for (let i = 1; i < marker.length && i <= pending.length; i++) {
        if (marker.startsWith(pending.slice(-i).toLowerCase())) keep = i;
      }
      if (!hidden) result += pending.slice(0, pending.length - keep);
      pending = end || !keep ? '' : pending.slice(-keep);
      break;
    }
    return result;
  };
}

async function attempt(
  config: ChatConfig,
  model: string,
  messages: CompletionMessages,
  lifetime: AbortSignal,
  fetcher: typeof fetch,
) {
  const controller = new AbortController();
  const signal = AbortSignal.any([controller.signal, lifetime]);
  const timer = setTimeout(() => controller.abort(), config.firstTimeout);
  try {
    const response = await fetcher(config.endpoint, {
      method: 'POST',
      headers: { Authorization: `Bearer ${config.apiKey}`, 'Content-Type': 'application/json', Accept: 'text/event-stream' },
      body: JSON.stringify({ model, messages, temperature: config.temperature, max_tokens: config.tokens, stream: true }),
      redirect: 'error',
      signal,
    });
    if (!response.ok) throw await providerFailure(response);
    if (!response.body || !response.headers.get('content-type')?.toLowerCase().startsWith('text/event-stream')) {
      void response.body?.cancel();
      throw new ChatFailure(502, 'PROVIDER_ERROR', undefined, true);
    }
    const reader = response.body.pipeThrough(new TextDecoderStream())
      .pipeThrough(new EventSourceParserStream({ maxBufferSize: 16000 })).getReader();
    const publicText = visibleContent();
    const next = async (): Promise<Chunk> => {
      const { done, value } = await reader.read();
      if (done) throw new ChatFailure(502, 'STREAM_INTERRUPTED', undefined, true);
      if (value.data.trim() === '[DONE]') return { content: publicText('', true), finish: 'stop' };
      const payload = JSON.parse(value.data);
      if (value.event === 'error' || payload?.error) throw new ChatFailure(502, 'PROVIDER_ERROR');
      const choice: unknown = payload?.choices?.[0];
      if (!isRecord(choice)) return {};
      const reason = choice.finish_reason;
      const finish = reason === 'stop' || reason === 'length' ? reason : undefined;
      if (reason && !finish) throw new ChatFailure(502, 'PROVIDER_ERROR');
      const raw = isRecord(choice.delta) && typeof choice.delta.content === 'string' ? choice.delta.content : '';
      return { content: publicText(raw, Boolean(finish)), finish };
    };

    try {
      let content = '';
      for (;;) {
        const chunk = await next();
        content += chunk.content ?? '';
        if (content.trim()) {
          return {
            first: { content, finish: chunk.finish }, next,
            cancel: () => {
              controller.abort();
              void reader.cancel().catch(() => {});
            },
          };
        }
        if (chunk.finish || content.length > chatLimits.answer) throw new ChatFailure(502, 'EMPTY_RESPONSE', undefined, true);
      }
    } catch (error) {
      void reader.cancel().catch(() => {});
      throw error;
    }
  } catch (error) {
    const timedOut = controller.signal.aborted || (lifetime.aborted && lifetime.reason?.name === 'TimeoutError');
    controller.abort();
    if (timedOut) throw new ChatFailure(504, 'TIMEOUT', undefined, !lifetime.aborted);
    if (error instanceof ChatFailure) throw error;
    throw new ChatFailure(502, 'PROVIDER_ERROR', undefined, !lifetime.aborted);
  } finally {
    clearTimeout(timer);
  }
}

export async function startCompletion(config: ChatConfig, messages: CompletionMessages, signal: AbortSignal, fetcher = fetch) {
  try {
    return await attempt(config, config.primary, messages, signal, fetcher);
  } catch (error) {
    if (!signal.aborted && config.fallback && config.fallback !== config.primary && error instanceof ChatFailure && error.fallback) {
      return attempt(config, config.fallback, messages, signal, fetcher);
    }
    throw error;
  }
}
