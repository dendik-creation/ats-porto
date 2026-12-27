# Portfolio assistant

The portfolio is prerendered. The Vercel adapter packages only the chat endpoint and framework endpoints as functions. The panel uses the existing layout and Inter tokens, pushes the 644 px reading column at 1280 px and above, uses a modal sidebar from 640 px, and opens fullscreen below 640 px. The frontend controller and Markdown parser load only when the visitor opens the panel.

## Content, privacy, and limits

- A build-time Vite module derives the knowledge and route index from the EN and ID CVs. There is one entry per collection and slug, with both canonical URLs and both sets of factual descriptions where they differ. HTML, asset paths, credential IDs, non-displayed contact profiles, and the downloadable CV URL are excluded. The server-only module rejects browser imports.
- Model requests use a stable prefix of instructions and public facts, followed by the server-verified page and recent turns. Page paths that are not in the index use the general portfolio context. If the knowledge budget is exceeded, the server keeps the profile and chooses complete records, prioritizing the active page and records mentioned in the question.
- The API sends the current message and at most six earlier messages to the configured provider. No files or private portfolio data are sent. Chat history stays in the current browser tab's `sessionStorage`, with a memory fallback. Clearing the chat does not affect any other site data.
- Redis stores only counters and expiring locks, using keyed hashes of Vercel's client IP. Minute/day limits and the global daily cap are atomic. A generation uses one slot; its single fallback can use a second provider call, so leave headroom in the provider's own spending or request limit. Use distinct Redis credentials or databases for Preview and Production if testing must not consume production quota.
- The API fails closed with a friendly `503` until the provider **and** Redis are configured. No provider requests are made on page load. The assistant does not browse or run tools.

## Settings

Copy [`.env.example`](../.env.example) to `.env` for local use. Never commit real credentials. A blank optional value uses its default.

| Variable | Required | Default | Purpose |
|---|---|---|---|
| `AI_BASE_URL` | Yes | None | HTTPS OpenAI-compatible base URL including the provider's API prefix, usually `/v1` |
| `AI_API_KEY` | Yes | None | Server-only provider secret |
| `AI_PRIMARY_MODEL` | Yes | None | Exact Chat Completions model ID; sample: `mistral-5-0-nano` |
| `AI_FALLBACK_MODEL` | No | Disabled | One alternate model from the same endpoint; sample: `glm-5.3-flash-free` |
| `AI_TEMPERATURE` | No | `0.3` | Sampling temperature, or `omit` to leave it to the provider |
| `AI_MAX_OUTPUT_TOKENS` | No | `300` | Provider `max_tokens` |
| `AI_MAX_HISTORY_MESSAGES` | No | `6` | Send up to six prior turns, rounded down to whole exchanges |
| `AI_MAX_INPUT_CHARS` | No | `500` | Current and prior user message limit |
| `AI_KNOWLEDGE_MAX_BYTES` | No | `48000` | UTF-8 knowledge budget before prioritizing records |
| `AI_FIRST_TOKEN_TIMEOUT_MS` | No | `15000` | First visible token deadline per attempt |
| `AI_REQUEST_TIMEOUT_MS` | No | `45000` | Total provider window, including fallback |
| `AI_REDIS_REST_URL` | Yes | None | Upstash-compatible HTTPS Redis REST URL with `EVAL` support |
| `AI_REDIS_REST_TOKEN` | Yes | None | Server-only Redis REST credential |
| `AI_RATE_LIMIT_SECRET` | Yes | None | Independent random server-only secret of at least 32 characters |
| `AI_RATE_LIMIT_PER_MINUTE` | No | `5` | Generations per client per minute |
| `AI_RATE_LIMIT_PER_DAY` | No | `30` | Generations per client per UTC day |
| `AI_GLOBAL_RATE_LIMIT_PER_DAY` | No | `200` | Generations across all clients per UTC day |

Use the model IDs and `/chat/completions` endpoint shown in the provider account. Confirm streamed `delta.content` and `max_tokens` support before enabling the feature. Set `AI_TEMPERATURE=omit` if a model rejects the `temperature` parameter, as NaraRouter's `subq-savant-1.5` did in local testing. The sample model IDs are not known to work for every provider or plan. In particular, [OpenCode Console documents](https://opencode.ai/docs/console/api/inference) that its free-tier models reject external API clients, even with an API key. Do not use its free model as the production fallback unless an authorized provider exposes that model for external clients.

## Vercel

1. In project **Settings → General**, use Node.js 24.x. Keep the existing Astro preset and `master` production branch. Leave the custom domain and redirects in place.
2. Under **Settings → Environment Variables**, set the provider and Redis variables for **Production**. Mark all tokens and the rate-limit secret as sensitive. For **Preview**, leave them unset to keep the endpoint off, or use separate test credentials and a lower global cap. No secrets are needed during build.
3. In the provider dashboard, set a hard quota/spending limit if available. In Vercel Firewall, an additional rate-limit rule matching only `POST /api/chat` can curb abusive traffic before invoking a function; the Redis limit is still required. Do not add a User-Agent bypass.
4. Redeploy through the existing Git workflow after review. Verify that `/api/chat` is absent from the sitemap, `GET /api/chat` returns 405, and a same-origin `POST` from the UI returns `Content-Type: text/event-stream` and `Cache-Control: no-store, no-transform`. In the browser Network panel, confirm the response arrives as deltas before the final event. Ask about the active project, follow a portfolio link, then ask a follow-up.

## Local verification

Run `npm run chat:test`, `npm run astro -- check`, `npm run build`, and `npm run seo:check`. The unit tests use local stream and Redis response fixtures; they do not consume provider quota. The Vercel output is under `.vercel/output/`, with static pages under `static/` and the API under `functions/`. For interactive development use `npm run dev -- --background`. The Vercel adapter does not implement `astro preview`; test the built function directly or use the project's authorized Preview deployment for hosting-specific behavior.
