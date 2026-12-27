import { chatLimits, isRecord, type ChatTurn } from '../protocol';

export type Message = ChatTurn & {
  status: 'complete' | 'streaming' | 'interrupted' | 'error' | 'length';
  links: string[];
  elapsedMs?: number;
};

const key = 'portfolio-ai-chat:v1';
export const savedMessageLimit = 24;
const storageLimit = 80_000;
const statuses = new Set(['complete', 'streaming', 'interrupted', 'error', 'length']);

export function restoreSession(): Message[] {
  try {
    const raw = sessionStorage.getItem(key);
    if (!raw || raw.length > storageLimit) return [];
    const value: unknown = JSON.parse(raw);
    if (!isRecord(value) || value.version !== 1 || !Array.isArray(value.messages)
      || value.messages.length > savedMessageLimit || value.messages.length % 2) return [];
    const messages: Message[] = [];
    for (const [index, item] of value.messages.entries()) {
      const role = index % 2 ? 'assistant' : 'user';
      if (!isRecord(item) || item.role !== role || typeof item.content !== 'string'
        || item.content.length > (role === 'user' ? chatLimits.input : chatLimits.answer)
        || (role === 'user' && !item.content.trim()) || typeof item.status !== 'string'
        || !statuses.has(item.status) || !Array.isArray(item.links) || item.links.length > 160) return [];
      const message: Message = {
        role,
        content: item.content,
        status: item.status === 'streaming' ? 'interrupted' : item.status as Message['status'],
        links: item.links.filter((url): url is string => typeof url === 'string' && url.length < 2048),
      };
      if (role === 'assistant' && (message.status === 'complete' || message.status === 'length')
        && typeof item.elapsedMs === 'number' && Number.isFinite(item.elapsedMs) && item.elapsedMs >= 0) {
        message.elapsedMs = item.elapsedMs;
      }
      messages.push(message);
    }
    return messages;
  } catch { return []; }
}

export function saveSession(messages: Message[]) {
  try {
    if (!messages.length) {
      sessionStorage.removeItem(key);
      return;
    }
    let tail = messages.slice(-savedMessageLimit);
    let json = JSON.stringify({ version: 1, messages: tail });
    while (json.length > storageLimit && tail.length > 2) {
      tail = tail.slice(2);
      json = JSON.stringify({ version: 1, messages: tail });
    }
    if (json.length <= storageLimit) sessionStorage.setItem(key, json);
  } catch { /* The live conversation remains in memory. */ }
}

export function chatHistory(messages: Message[]): ChatTurn[] {
  const history: ChatTurn[] = [];
  let size = 0;
  for (let i = messages.length - 2; i >= 0 && history.length < chatLimits.history; i -= 2) {
    const [user, assistant] = messages.slice(i, i + 2);
    if (!assistant.content.trim()) continue;
    const content = assistant.content.slice(0, chatLimits.historyEntry);
    size += user.content.length + content.length;
    if (size > chatLimits.historyTotal) break;
    history.unshift({ role: 'user', content: user.content }, { role: 'assistant', content });
  }
  return history;
}
