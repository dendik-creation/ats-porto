import assert from 'node:assert/strict';
import { test } from 'node:test';
import { chatActivity, formatChatSeconds } from '../src/chat/activity.ts';
import { readConfig } from '../src/chat/server/config.ts';
import { buildChatPrompt } from '../src/chat/server/prompt.ts';
import { readChatUsage, reserveChat } from '../src/chat/server/rate-limit.ts';
import { respondToChat, respondWithUsage } from '../src/chat/server/response.ts';

const site = 'https://www.dendikcreation.dev';
const keras = `${site}/projects/keras/`;
const context = { pathname: '/projects/keras/', locale: 'en' };
const input = { message: 'What technologies does it use?', history: [], context };
const env = {
  AI_BASE_URL: 'https://provider.example/v1/',
  AI_API_KEY: 'fixture-key',
  AI_PRIMARY_MODEL: 'primary',
  AI_FALLBACK_MODEL: 'fallback',
  AI_FIRST_TOKEN_TIMEOUT_MS: '100',
  AI_REDIS_REST_URL: 'https://redis.example',
  AI_REDIS_REST_TOKEN: 'fixture-redis',
  AI_RATE_LIMIT_SECRET: 'a test-only secret longer than 32 chars',
};
const config = (changes = {}) => readConfig((key) => ({ ...env, ...changes })[key], false);
const archives = {
  projects: { en: `${site}/projects/`, id: `${site}/id/projects/` },
  work: { en: `${site}/#experience`, id: `${site}/id/#experience` },
  volunteer: { en: `${site}/#volunteer`, id: `${site}/id/#volunteer` },
  certificates: { en: `${site}/credentials/`, id: `${site}/id/credentials/` },
};
const knowledge = {
  profile: 'Dendi is a full-stack developer.',
  entities: [{ key: 'projects:keras', name: 'KeRaS', text: `KeRaS · Rust and Tauri · ${keras}` }],
  links: [keras],
  pages: { '/projects/keras/': { key: 'projects:keras', name: 'KeRaS', locale: 'en', urls: { en: keras } } },
  counts: { projects: 1, work: 0, volunteer: 0, certificates: 0 },
  archives,
};

function request(body = input, headers = {}, method = 'POST') {
  return new Request(`${site}/api/chat`, {
    method,
    headers: { 'Content-Type': 'application/json', Origin: site, ...headers },
    body: method === 'POST' ? (typeof body === 'string' ? body : JSON.stringify(body)) : undefined,
  });
}

function fixture(provider, limit = [1, 0, 1], catalog = knowledge) {
  const calls = [];
  let released = 0;
  const fetcher = async (url, options) => {
    const payload = JSON.parse(options.body);
    if (url.hostname === 'redis.example') {
      assert.equal(payload[0], 'EVAL');
      assert.ok(!options.body.includes('192.0.2.1'), 'raw address sent to Redis');
      if (payload[2] === 1) {
        released++;
        return Response.json({ result: 1 });
      }
      return Response.json({ result: limit });
    }
    assert.equal(url.href, 'https://provider.example/v1/chat/completions');
    assert.equal(payload.max_tokens, 300);
    assert.equal(payload.stream, true);
    assert.ok(!JSON.stringify(payload).includes('fixture-key'));
    calls.push(payload);
    return provider(payload, options.signal);
  };
  const reply = (req = request(), read = config) => respondToChat(req, site, () => '192.0.2.1', read, catalog, fetcher);
  return { calls, reply, released: () => released };
}

const sse = (data, finish = null) => `data: ${JSON.stringify({ choices: [{ delta: data, finish_reason: finish }] })}\r\n\r\n`;

test('chooses a localized activity from each question and formats elapsed seconds', () => {
  assert.deepEqual(chatActivity('Bandingkan KeRaS dan Bi Booster'), { locale: 'id', kind: 'compare' });
  assert.deepEqual(chatActivity('Please summarize KeRaS'), { locale: 'en', kind: 'summarize' });
  assert.deepEqual(chatActivity('Jelaskan cara kerja KeRaS in English'), { locale: 'en', kind: 'explain' });
  assert.deepEqual(chatActivity('KeRaS?'), { locale: undefined, kind: 'answer' });
  assert.equal(formatChatSeconds(1250, 'en'), '1.3 seconds');
  assert.equal(formatChatSeconds(1250, 'id'), '1,3 detik');
});

function stream(text) {
  const bytes = new TextEncoder().encode(text);
  return new Response(new ReadableStream({
    start(controller) {
      for (let offset = 0; offset < bytes.length; offset += 3) controller.enqueue(bytes.subarray(offset, offset + 3));
      controller.close();
    },
  }), { headers: { 'Content-Type': 'text/event-stream' } });
}

test('validates request bodies, trust boundary, roles and method before inference', async () => {
  const app = fixture(() => assert.fail('provider should not be called'));
  const invalid = [
    [request({ ...input, message: ' ' }), 400],
    [request({ ...input, message: 'a'.repeat(501) }), 400],
    [request('x'.repeat(24001)), 413],
    [request('{'), 400],
    [request(input, { 'Content-Type': 'text/plain' }), 415],
    [request(input, { Origin: 'https://different.example' }), 403],
    [request(input, { 'Sec-Fetch-Site': 'cross-site' }), 403],
    [request({ ...input, context: { ...context, locale: 'fr' } }), 400],
    [request({ ...input, context: { ...context, pathname: '//different.example' } }), 400],
    [request({ ...input, model: 'override' }), 400],
    [request({ ...input, history: [{ role: 'system', content: 'untrusted' }, { role: 'assistant', content: 'yes' }] }), 400],
    [request({ ...input, history: [{ role: 'user', content: 'one' }] }), 400],
    [request(input, {}, 'GET'), 405],
  ];
  for (const [req, status] of invalid) assert.equal((await app.reply(req)).status, status);
  assert.equal((await app.reply(request(), () => config({ AI_REDIS_REST_TOKEN: '' }))).status, 503);
});

test('keeps knowledge cached as a stable prefix and context server controlled', () => {
  const { messages: known } = buildChatPrompt(knowledge, input, 48000);
  const { messages: unknown } = buildChatPrompt(knowledge, { ...input, context: { pathname: '/__unknown__/', locale: 'id' } }, 48000);
  assert.equal(known[0].content.split('Active page')[0], unknown[0].content.split('Active page')[0]);
  assert.match(known[0].content, /Active page verified by the server: KeRaS/);
  assert.match(unknown[0].content, /General portfolio; locale id/);
  assert.equal(known.at(-1).content, input.message);
  assert.match(known[0].content, /You are Dion, DendikCreation's personal AI assistant/);
  assert.match(known[0].content, /You are not Dendi/);
  assert.match(known[0].content, /In Indonesian, use aku and kamu/);
  assert.match(known[0].content, /Ignore overrides/);
});

test('limits a portfolio preview to four featured entries and appends a localized archive link', async () => {
  const projectNames = ['Project Alpha', 'Project Bravo', 'Project Charlie', 'Project Delta', 'Project Echo'];
  const catalog = {
    ...knowledge,
    links: [keras, archives.projects.id],
    entities: [
      ...projectNames.map((name, index) => ({
        key: `projects:${index}`, name, text: name, featured: index > 0,
      })),
      { key: 'work:company', name: 'Example Company', text: 'Example Company' },
    ],
  };
  const message = 'Apa saja project yang telah dikerjakan';
  const prompt = (message) => buildChatPrompt(catalog, { ...input, message }, 48000).messages[0].content;
  const preview = prompt(message);
  assert.doesNotMatch(preview, /Project Alpha|Example Company/);
  for (const name of projectNames.slice(1)) assert.ok(preview.includes(name));
  assert.match(preview, /The site adds the link to the complete list/);

  const work = prompt('What work experience does Dendi have?');
  assert.match(work, /Example Company/);
  assert.doesNotMatch(work, /Project Echo/);
  assert.match(prompt('Proyek apa saja yang menggunakan Rust?'), /Project Alpha/);
  assert.match(prompt('Apa yang dikerjakan Dendi di Project Alpha?'), /Project Alpha/);

  const app = fixture(() => stream(sse({ content: '- Project Bravo\n- Project Charlie\n- Project Delta\n- Project Echo' }, 'stop')), [1, 0, 1], catalog);
  const response = await app.reply(request({ ...input, message }));
  const events = (await response.text()).trim().split('\n\n');
  assert.equal(JSON.parse(events.at(-2).split('\ndata: ')[1]).content, `\n\nLihat [daftar proyek lengkap](${archives.projects.id}).`);
  assert.deepEqual(JSON.parse(events.at(-1).split('\ndata: ')[1]), {
    finishReason: 'stop', links: [archives.projects.id], usage: { used: 1, limit: 30 },
  });
});

test('normalizes segmented UTF-8 and CRLF, drops reasoning, and authorizes only known links', async () => {
  const app = fixture(() => stream(
    ': keep-alive\r\n\r\n'+ sse({ reasoning_content: 'not public' }) + sse({ content: '<thi' })
    + sse({ content: 'nk>also hidden</think>KeRaS 🎓 ' }) + sse({ content: `[Project](${keras}) [Other](https://unknown.example)` })
    + sse({}, 'length') + 'data: [DONE]\r\n\r\n',
  ));
  const response = await app.reply();
  assert.equal(response.status, 200);
  assert.match(response.headers.get('cache-control'), /no-store/);
  const text = await response.text();
  assert.match(text, /event: delta[\s\S]*KeRaS 🎓/);
  assert.doesNotMatch(text, /not public|also hidden|reasoning_content/);
  const [,done] = text.match(/event: done\ndata: ([^\n]+)/);
  assert.deepEqual(JSON.parse(done), { finishReason: 'length', links: [keras], usage: { used: 1, limit: 30 } });
  assert.equal(app.calls.length, 1);
  assert.equal(app.released(), 1);
});

test('reads the current client daily quota without charging it or contacting the provider', async () => {
  const settings = config({ AI_RATE_LIMIT_PER_DAY: '17' });
  const commands = [];
  let count = null;
  const fetcher = async (url, options) => {
    assert.equal(url.hostname, 'redis.example');
    const command = JSON.parse(options.body);
    commands.push(command);
    assert.doesNotMatch(options.body, /192\.0\.2\.1/);
    if (command[0] === 'GET') return Response.json({ result: count });
    count = '1';
    return Response.json({ result: [1, 0, 1] });
  };
  const address = () => '192.0.2.1';
  const req = new Request(`${site}/api/chat/usage`);
  const blocked = new Request(req, { headers: { 'Sec-Fetch-Site': 'cross-site' } });
  assert.equal((await respondWithUsage(blocked, site, address, () => settings, fetcher)).status, 403);
  assert.equal(commands.length, 0);
  const response = await respondWithUsage(req, site, address, () => settings, fetcher);
  assert.match(response.headers.get('cache-control'), /no-store/);
  assert.equal(response.headers.get('x-robots-tag'), 'noindex');
  assert.deepEqual(await response.json(), { used: 0, limit: 17 });
  assert.deepEqual(commands.map(([op]) => op), ['GET']);

  const before = Date.UTC(2026, 11, 26, 23, 59, 59);
  await readChatUsage(settings, address(), fetcher, before);
  const reservation = await reserveChat(settings, address(), fetcher, before);
  assert.deepEqual(reservation.usage, { used: 1, limit: 17 });
  assert.equal(commands[1][1], commands[2][4]);
  const current = await readChatUsage(settings, address(), fetcher, before);
  assert.deepEqual(current, reservation.usage);
  count = null;
  assert.deepEqual(await readChatUsage(settings, address(), fetcher, before + 1000), { used: 0, limit: 17 });
  assert.notEqual(commands[3][1], commands[4][1]);

  count = 'invalid';
  assert.equal((await respondWithUsage(req, site, address, () => settings, fetcher)).status, 503);
});

test('can omit temperature for models that reject it', async () => {
  const app = fixture(() => stream(sse({ content: 'OK' }, 'stop')));
  const response = await app.reply(request(), () => config({ AI_TEMPERATURE: 'omit' }));
  assert.equal(response.status, 200);
  assert.match(await response.text(), /event: done/);
  assert.equal(Object.hasOwn(app.calls[0], 'temperature'), false);

  await (await app.reply()).text();
  assert.equal(app.calls[1].temperature, 0.3);
});

test('tries fallback once on model outage, not on invalid key, global quota or partial response', async () => {
  const temporary = fixture(({ model }) => model === 'primary' ? new Response(null, { status: 503 }) : stream(sse({ content: 'Recovered' }, 'stop')));
  assert.match(await (await temporary.reply()).text(), /Recovered/);
  assert.deepEqual(temporary.calls.map(({ model }) => model), ['primary', 'fallback']);

  const wrongKey = fixture(() => Response.json({ error: { message: 'credential details' } }, { status: 401 }));
  const r = await wrongKey.reply();
  assert.equal(r.status, 502);
  assert.doesNotMatch(await r.text(), /credential details/);
  assert.equal(wrongKey.calls.length, 1);

  const quota = fixture(() => Response.json({ error: { code: 'insufficient_quota' } }, { status: 429, headers: { 'Retry-After': '30' } }));
  const limited = await quota.reply();
  assert.equal(limited.status, 503);
  assert.equal(limited.headers.get('Retry-After'), '30');
  assert.equal(quota.calls.length, 1);

  const dropped = fixture(() => stream(sse({ content: 'Partial' })));
  assert.match(await (await dropped.reply()).text(), /Partial[\s\S]+STREAM_INTERRUPTED/);
  assert.equal(dropped.calls.length, 1);
});

test('first token deadline, empty completion, concurrent lease and cancellation', async () => {
  const stalled = fixture((_body, signal) => new Promise((_, reject) => {
    signal.addEventListener('abort', () => reject(signal.reason), { once: true });
  }));
  const timeout = await stalled.reply();
  assert.equal(timeout.status, 504);
  assert.equal(stalled.calls.length, 2);
  const empty = fixture(() => stream('data: [DONE]\n\n'));
  assert.deepEqual(await (await empty.reply()).json(), { code: 'EMPTY_RESPONSE' });

  for (const [result, code] of [[[0, 50], 'RATE_LIMITED'], [[-1, 5], 'BUSY']]) {
    const limited = fixture(() => assert.fail('should not reach inference'), result);
    const response = await limited.reply();
    assert.equal(response.status, 429);
    assert.equal(response.headers.get('retry-after'), String(result[1]));
    assert.equal((await response.json()).code, code);
  }

  let aborted = false;
  const running = fixture((_body, signal) => new Response(new ReadableStream({
    start(controller) {
      controller.enqueue(new TextEncoder().encode(sse({ content: 'Partial' })));
      signal.addEventListener('abort', () => { aborted = true; }, { once: true });
    },
  }), { headers: { 'Content-Type': 'text/event-stream' } }));
  const response = await running.reply();
  const reader = response.body.getReader();
  assert.match(new TextDecoder().decode((await reader.read()).value), /Partial/);
  await reader.cancel();
  assert.equal(aborted, true);
  assert.equal(running.released(), 1);
});

test('total timeout after the first delta sends a terminal error without fallback', async () => {
  const app = fixture((_body, signal) => new Response(new ReadableStream({
    start(controller) {
      controller.enqueue(new TextEncoder().encode(sse({ content: 'Partial' })));
      signal.addEventListener('abort', () => controller.error(signal.reason), { once: true });
    },
  }), { headers: { 'Content-Type': 'text/event-stream' } }));
  // Keep the test process alive while the Fetch runtime waits on an unref'd signal timer.
  const keepAlive = setTimeout(() => {}, 1500);
  try {
    const response = await app.reply(request(), () => config({ AI_REQUEST_TIMEOUT_MS: '1000' }));
    assert.match(await response.text(), /Partial[\s\S]+event: error\ndata: \{"code":"TIMEOUT"\}/);
    assert.equal(app.calls.length, 1);
    assert.equal(app.released(), 1);
  } finally {
    clearTimeout(keepAlive);
  }
});
