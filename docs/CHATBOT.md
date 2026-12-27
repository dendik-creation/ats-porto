# Dion

Dion is DendikCreation's personal AI assistant and digital storyteller. The name comes from **D**end**i**kCreati**on**. The greeting uses “Dendi builds. Dion tells.” or “Dendi berkarya. Dion bercerita.” In Dion's own voice: “Dendi builds things. I tell their stories.” / “Dendi yang berkarya, aku yang bercerita.” Dion speaks for himself and describes Dendi's work in the third person.

Portfolio pages are prerendered. [`POST /api/chat`](../src/pages/api/chat.ts) runs on demand and streams replies from an OpenAI-compatible provider. Opening the panel loads the chat controller and Markdown renderer and reads the current quota without calling the provider. See [Chat sidebar](DESIGN.md#chat-sidebar) for the layout, avatar, and motion.

## Replies and sources

- The [knowledge builder](../src/chat/server/knowledge.ts) combines the EN and ID CVs at build time. It keeps one entry per collection and slug, along with canonical links and localized facts. See [What goes into the assistant](DATA_IMPLEMENTATION.md#what-goes-into-the-assistant) before adding data.
- The [server prompt](../src/chat/server/prompt.ts) verifies the active page against the portfolio route index. Unrecognized paths use general context. When the knowledge budget is tight, the server keeps the profile and prioritizes complete records relevant to the page and question.
- Replies use the visitor's language, start with the answer, and avoid filler and em dashes. For common list questions, the server gives the model up to four records. When more exist, it appends a localized link to the full collection. For example, project previews link to `/projects/` or `/id/projects/`; work previews link to `/#experience` or `/id/#experience`. A question about a named project or role can still get a detailed answer.
- The API normalizes the provider stream into `delta`, `done`, and `error` events. Only URLs in the server allowlist can become clickable. The assistant does not browse or run tools.

## Chat data and quotas

Questions go to the configured provider with public portfolio context and up to six earlier messages. The app keeps chat history in the current tab's `sessionStorage`, or in memory if storage is unavailable. Stop keeps partial text. Retry reuses the last question. New conversation clears the tab's chat.

Redis keeps request counters and an expiring lock using a keyed hash of the client IP. The per-client minute limit, per-client daily limit, and global daily limit are checked together. A generation uses one quota slot; a configured fallback can make one extra provider call before any answer text reaches the visitor. Use separate Redis databases for local testing, Vercel Preview, and Production if their counters need to be independent. Tokens for the same database share its counters.

The usage ring reads the current client's daily total and configured limit from [`GET /api/chat/usage`](../src/pages/api/chat/usage.ts). Completed replies send the reservation's daily usage in `done`. Stopping a reply or starting a new conversation does not refund a reserved request. Opening the sidebar again refreshes the total.

## Local setup

1. Copy [`.env.example`](../.env.example) to `.env`. Fill in the AI provider URL, API key, and model ID. Keep credentials out of Git.
2. In [Upstash Console](https://console.upstash.com/redis), create or open a Redis database and copy its REST URL and standard write-capable token. The read-only token cannot update counters or locks. Set `AI_RATE_LIMIT_SECRET` to a separate random secret of at least 32 characters.
3. Run `npm run dev -- --background`. After changing `.env`, stop the running server with `npm run astro -- dev stop` before starting it again. The endpoint returns `503` when the provider or Redis configuration is missing.

The table lists code defaults. A blank optional value uses its default.

| Variable | Required | Default | Purpose |
|---|---|---|---|
| `AI_BASE_URL` | Yes | None | HTTPS OpenAI-compatible base URL including the provider's API prefix, usually `/v1` |
| `AI_API_KEY` | Yes | None | Server-only provider secret |
| `AI_PRIMARY_MODEL` | Yes | None | Exact Chat Completions model ID |
| `AI_FALLBACK_MODEL` | No | Disabled | One alternate model from the same endpoint |
| `AI_TEMPERATURE` | No | `0.3` | Sampling temperature, or `omit` to leave it to the provider |
| `AI_MAX_OUTPUT_TOKENS` | No | `300` | Provider `max_tokens`; accepts `16` to `600`. Use `500` for more room on longer answers |
| `AI_MAX_HISTORY_MESSAGES` | No | `6` | Up to three earlier question-and-answer exchanges |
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

Use the model IDs available to your provider account. Test that each model accepts `max_tokens` and returns streamed `delta.content`. The NaraRouter pair `subq-savant-1.5` and `lfm3-1.7b` was verified locally with `AI_TEMPERATURE=omit`. The primary rejected an explicit temperature. IDs in `.env.example` are examples; access and availability depend on the provider and account.

## Vercel

1. In project **Settings → General**, use Node.js 24.x. Keep the existing Astro preset and `master` production branch. Leave the custom domain and redirects in place.
2. Under **Settings → Environment Variables**, set provider and Redis variables for **Production** and mark credentials as sensitive. For **Preview**, leave them unset to keep chat off, or set separate test credentials and a lower global cap. The build does not need secrets.
3. Set a hard provider spending limit if available. A Vercel Firewall rate limit on `POST /api/chat` is optional; the Redis limits still apply.
4. Redeploy through the existing Git workflow. Confirm `GET /api/chat` returns `405`, `GET /api/chat/usage` returns the daily count and limit, and a chat request returns `text/event-stream` with `Cache-Control: no-store, no-transform`. Keep both endpoints out of the sitemap. Watch for deltas before `done`, then check that the archive link on a list reply opens the right locale.

## Checks and troubleshooting

Run `npm run chat:test`, `npm run astro -- check`, `npm run build`, and `npm run seo:check`. The chat tests use stream and Redis fixtures, so they consume no live quota. The build writes the Vercel output to `.vercel/output/`, with static pages in `static/` and the API in `functions/`. Use the dev server for UI testing and a configured Vercel Preview when checking hosting behavior.

| Symptom | What to check |
|---|---|
| `429 RATE_LIMITED` | Check `Retry-After`. Daily counters roll over at midnight UTC. Restarting Astro or starting a new conversation does not reset Redis counters. |
| `429 BUSY` | Another answer is running for the same client. Wait for it to finish or stop it in the tab that started it. |
| `503 UNAVAILABLE` | Check provider and Redis settings, then check whether Redis or the AI provider is temporarily unavailable. |
| `502 PROVIDER_ERROR` | Verify the selected model accepts the request payload and returns visible text in its stream. |
| Answer reaches its length limit | Check `AI_MAX_OUTPUT_TOKENS`. A shorter question or a single project usually gives a better result than asking for every detail at once. |
