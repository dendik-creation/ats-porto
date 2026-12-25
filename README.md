# Dendi’ Setiawan — Portfolio

Portfolio of Dendi’ Setiawan, fullstack developer: [dendikcreation.dev](https://dendikcreation.dev). The site is built with Astro, TypeScript, scoped CSS, and self-hosted Inter.

## Development

Requires Node.js `>=22.12.0`.

```sh
npm install
npm run dev -- --background
npm run astro -- check
npm run build
```

Use `npm run astro -- dev status` and `npm run astro -- dev stop` to manage the background server.

## Design and content

- [`DESIGN.md`](DESIGN.md) documents the FigCraft design and its responsive and interaction rules. Shared styles are in [`src/styles/`](src/styles/).
- Edit [`en.cv.ts`](src/i18n/cv/en.cv.ts) and [`id.cv.ts`](src/i18n/cv/id.cv.ts) for portfolio content. Project, work experience, and credential slugs are shared between languages. Only projects marked `isPin: true` appear in Selected Work.
- English starts at `/`; Indonesian starts at `/id/`. Both have a project archive and detail pages for projects, work experience, and credentials.
- Portfolio feeds for projects and work experience are at `/rss.xml` and `/id/rss.xml`. The site also publishes `/llms.txt`, `/robots.txt`, and `/sitemap.xml`.
