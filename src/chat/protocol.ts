import type { Locale } from '../i18n/locales.ts';

export const chatLimits = {
  input: 500,
  history: 6,
  historyEntry: 2400,
  historyTotal: 9000,
  bodyBytes: 24_000,
  answer: 12_000,
} as const;

export type ChatTurn = { role: 'user' | 'assistant'; content: string };
export type ChatContext = { pathname: string; locale: Locale };
export type ChatInput = { message: string; history: ChatTurn[]; context: ChatContext };
export type ChatUsage = { used: number; limit: number };
export type ChatError = 'INVALID_REQUEST' | 'TOO_LARGE' | 'UNSUPPORTED_TYPE' | 'FORBIDDEN'
  | 'METHOD_NOT_ALLOWED' | 'RATE_LIMITED' | 'BUSY' | 'UNAVAILABLE' | 'PROVIDER_ERROR'
  | 'TIMEOUT' | 'STREAM_INTERRUPTED' | 'EMPTY_RESPONSE';

export function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

export function isChatUsage(value: unknown): value is ChatUsage {
  return isRecord(value) && typeof value.used === 'number' && Number.isSafeInteger(value.used) && value.used >= 0
    && typeof value.limit === 'number' && Number.isSafeInteger(value.limit) && value.limit > 0;
}
