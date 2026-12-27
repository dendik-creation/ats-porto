import { createHmac, randomUUID } from 'node:crypto';
import { isIP } from 'node:net';
import { isChatUsage } from '../protocol.ts';
import type { ChatConfig } from './config.ts';
import { ChatFailure } from './request.ts';

const scope = 'portfolio-chat:{quota}';
const dayMs = 86_400_000;
const dailyKey = (day: number, key: string) => `${scope}:day:${day}:${key}`;

// Atomic fixed windows and an expiring per-client generation lease.
const acquire = `
if redis.call('EXISTS', KEYS[4]) == 1 then return {-1, redis.call('TTL', KEYS[4])} end
local wait = 0
for i = 1, 3 do
  if tonumber(redis.call('GET', KEYS[i]) or '0') >= tonumber(ARGV[i]) then
    wait = math.max(wait, redis.call('TTL', KEYS[i]), 1)
  end
end
if wait > 0 then return {0, wait} end
local used
for i = 1, 3 do
  local count = redis.call('INCR', KEYS[i])
  if count == 1 then redis.call('EXPIRE', KEYS[i], tonumber(ARGV[i + 3])) end
  if i == 2 then used = count end
end
redis.call('SET', KEYS[4], ARGV[7], 'EX', ARGV[8])
return {1, 0, used}`;

const release = `
if redis.call('GET', KEYS[1]) == ARGV[1] then return redis.call('DEL', KEYS[1]) end
return 0`;

function clientKey(config: ChatConfig, ip: string) {
  if (!isIP(ip)) throw new ChatFailure(503, 'UNAVAILABLE');
  return createHmac('sha256', config.rateSecret).update(ip).digest('hex');
}

async function redisCommand(config: ChatConfig, fetcher: typeof fetch, args: (string | number)[]) {
  try {
    const response = await fetcher(config.redis, {
      method: 'POST',
      headers: { Authorization: `Bearer ${config.redisToken}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(args),
      redirect: 'error',
      signal: AbortSignal.timeout(2500),
    });
    if (!response.ok) throw Error();
    const payload = await response.json();
    if (!Object.hasOwn(payload, 'result')) throw Error();
    return payload.result as unknown;
  } catch {
    throw new ChatFailure(503, 'UNAVAILABLE');
  }
}

export async function readChatUsage(config: ChatConfig, ip: string, fetcher = fetch, now = Date.now()) {
  const result = await redisCommand(config, fetcher, ['GET', dailyKey(Math.floor(now / dayMs), clientKey(config, ip))]);
  const used = result === null ? 0 : typeof result === 'string' && /^\d+$/.test(result) ? Number(result) : result;
  const usage = { used, limit: config.day };
  if (!isChatUsage(usage)) throw new ChatFailure(503, 'UNAVAILABLE');
  return usage;
}

export async function reserveChat(config: ChatConfig, ip: string, fetcher = fetch, now = Date.now()) {
  const key = clientKey(config, ip);
  const minute = Math.floor(now / 60000);
  const day = Math.floor(now / dayMs);
  const lock = `${scope}:active:${key}`;
  const lease = randomUUID();
  const result = await redisCommand(config, fetcher, [
    'EVAL', acquire, 4, `${scope}:minute:${minute}:${key}`, dailyKey(day, key), `${scope}:global:${day}`, lock,
    config.minute, config.day, config.global, Math.ceil(((minute + 1) * 60000 - now) / 1000),
    Math.ceil(((day + 1) * dayMs - now) / 1000), Math.ceil(((day + 1) * dayMs - now) / 1000),
    lease, Math.ceil(config.requestTimeout / 1000) + 10,
  ]);
  if (!Array.isArray(result) || ![1, 0, -1].includes(result[0]) || !Number.isFinite(result[1])) throw new ChatFailure(503, 'UNAVAILABLE');
  if (result[0] !== 1) throw new ChatFailure(429, result[0] === -1 ? 'BUSY' : 'RATE_LIMITED', Math.max(1, result[1]));
  const unlock = async () => {
    // A failed release still expires; never free a lease owned by a newer request.
    await redisCommand(config, fetcher, ['EVAL', release, 1, lock, lease]).catch(() => {});
  };
  const usage = { used: result[2], limit: config.day };
  if (!isChatUsage(usage)) {
    await unlock();
    throw new ChatFailure(503, 'UNAVAILABLE');
  }
  return { release: unlock, usage };
}
