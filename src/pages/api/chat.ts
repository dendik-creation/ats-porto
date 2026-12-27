import type { APIRoute } from 'astro';
import { getSecret } from 'astro:env/server';
import knowledge from 'virtual:portfolio-chat-knowledge';
import { readConfig } from '../../chat/server/config';
import { respondToChat } from '../../chat/server/response';

export const prerender = false;

export const ALL: APIRoute = (context) => respondToChat(
  context.request, context.url.origin, () => context.clientAddress,
  () => readConfig(getSecret, import.meta.env.DEV), knowledge,
);
