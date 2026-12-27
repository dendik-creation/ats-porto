// @ts-check
import { copyFile } from 'node:fs/promises';
import { defineConfig, passthroughImageService } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import { buildChatKnowledge } from './src/chat/server/knowledge.ts';

const site = 'https://www.dendikcreation.dev';
const knowledge = buildChatKnowledge(site);
const knowledgeModule = 'virtual:portfolio-chat-knowledge';
const resolvedKnowledge = `\0${knowledgeModule}`;

// https://astro.build/config
export default defineConfig({
  site,
  adapter: vercel({ maxDuration: 60 }),
  image: { service: passthroughImageService() },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'id'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', id: 'id' } },
    }),
    {
      name: 'chat-knowledge',
      hooks: {
        'astro:config:setup': ({ updateConfig, addWatchFile }) => {
          addWatchFile(new URL('./src/i18n/cv/en.cv.ts', import.meta.url));
          addWatchFile(new URL('./src/i18n/cv/id.cv.ts', import.meta.url));
          updateConfig({
            vite: {
              plugins: [{
                name: 'portfolio-chat-knowledge',
                resolveId(id) {
                  if (id === knowledgeModule) return resolvedKnowledge;
                },
                load(id, options) {
                  if (id !== resolvedKnowledge) return;
                  if (!options?.ssr) this.error('Portfolio chat knowledge is server-only');
                  return `export default ${JSON.stringify(knowledge)}`;
                },
              }],
            },
          });
        },
        'astro:build:done': ({ logger }) => {
          const facts = [knowledge.profile, ...knowledge.entities.map(({ text }) => text)].join('\n\n');
          logger.info(`${knowledge.entities.length + 1} entities; ${Buffer.byteLength(facts)} bytes of prompt knowledge (${JSON.stringify(knowledge.counts)})`);
        },
      },
    },
    // Publish the generated index at the public sitemap URL after the sitemap integration runs.
    {
      name: 'sitemap-alias',
      hooks: {
        'astro:build:done': ({ dir }) =>
          copyFile(new URL('sitemap-index.xml', dir), new URL('sitemap.xml', dir)),
      },
    },
  ],
});
