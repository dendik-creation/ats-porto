import type { APIRoute } from 'astro';
import { getSecret } from 'astro:env/server';
import { readConfig } from '../../../chat/server/config';
import { respondWithUsage } from '../../../chat/server/response';

export const prerender = false;

export const GET: APIRoute = (context) => respondWithUsage(
  context.request, context.url.origin, () => context.clientAddress,
  () => readConfig(getSecret, import.meta.env.DEV),
);
