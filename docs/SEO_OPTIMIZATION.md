# Search and discovery

The public origin is `https://www.dendikcreation.dev`, configured in [`astro.config.mjs`](../astro.config.mjs). Vercel permanently redirects the apex domain and preserves the path and query. Generate public URLs from Astro's `site` through [`siteUrl`](../src/components/seo/discovery.ts). Keep paths stable and localize page titles and descriptions.

## Canonical routes

| Page | English | Bahasa Indonesia |
| --- | --- | --- |
| Portfolio | `/` | `/id/` |
| Project archive | `/projects/` | `/id/projects/` |
| Project detail | `/projects/{slug}/` | `/id/projects/{slug}/` |
| Experience detail | `/experience/{slug}/` | `/id/experience/{slug}/` |
| Volunteer detail | `/volunteer/{slug}/` | `/id/volunteer/{slug}/` |
| Credential archive | `/credentials/` | `/id/credentials/` |
| Credential detail | `/credentials/{slug}/` | `/id/credentials/{slug}/` |

Use trailing slashes on page URLs and keep `.xml` and `.txt` endpoints as file URLs. English has no prefix. Legacy paths from the previous site structure permanently redirect through `vercel.json`: `/en` and the old about paths to the matching homepage, old work paths to the matching project archive, old services paths to the skills section, and old contact paths to the contact section. Keep legacy paths out of internal links and the sitemap. Use the existing [discovery path helpers](../src/components/seo/discovery.ts) and the [experience](../src/i18n/experience.ts) and [credential](../src/i18n/credentials.ts) route helpers.

Use `#project`, `#experience`, `#skill`, `#volunteer`, `#credential`, and `#contact` for the homepage sections in both languages. Reuse the [section IDs](../src/i18n/sections.ts) for in-page links and discovery. Keep fragments out of canonical page URLs and sitemaps.

[`SeoHead.astro`](../src/components/seo/SeoHead.astro) sets the canonical to the current locale's own page. Paired pages link to both `en` and `id` with `hreflang`, with English as `x-default`. It also provides Open Graph and social card metadata, the localized RSS discovery link, and structured data. The shared layout sets the HTML language. The 404 page uses `noindex` and stays out of the sitemap.

Use `basics.seoDescription` for the homepage and localized UI copy for archive descriptions. Use `seoDescription` for projects, `summary` for roles, and `detailSummary` or `summary` for credentials. Keep structured data consistent with the page: profile and person on home, `ItemList` in display order on both archives, `CreativeWork` on project details, `Role` on experience and volunteer details, and credential or award information on credential details. Keep the default social image at [`/og.webp`](../public/og.webp), 1200 × 630 px. For social previews, use the same first nonblank project image as the project cover, or the credential image where available.

## Sitemap and robots.txt

- Publish `/sitemap.xml` as the public **sitemap index**. The build copies the generated `/sitemap-index.xml` to that name so both URLs work. Keep the generated numbered child files, such as `/sitemap-0.xml`, at the URLs listed in the index.
- The child sitemaps list both localized homepages, archives, and project, experience, volunteer, and credential detail pages. Locale alternates are generated from the EN/ID route pairing. Add or remove a page through its route and source data; do not maintain a second manual list of URLs.
- Keep the 404 page, feed endpoints, discovery text files, and raw assets out of the page sitemap. [`src/pages/robots.txt.ts`](../src/pages/robots.txt.ts) serves `/robots.txt`, allows crawling, and advertises the sitemap on the configured origin.
- `/api/chat` (POST) and `/api/chat/usage` (GET) are on-demand endpoints. Their responses carry `X-Robots-Tag: noindex`. Keep them out of the sitemap and `llms.txt`. Answer links still point to the same canonical pages and homepage section fragments.

## RSS

English uses `/rss.xml` and Indonesian uses `/id/rss.xml`. [`portfolio-feed.ts`](../src/components/seo/portfolio-feed.ts) lists projects, work experience, and certifications in each locale. The feed sorts newest first using project dates, role start dates, and certificate issue dates. Links use the canonical origin. GUIDs retain their original apex-domain values so feed readers recognize existing items. Related channel links point to the corresponding homepage sections. The feed records CV dates as `dc:date` without inventing publication timestamps.

## llms.txt

Publish one root `/llms.txt` from [`src/pages/llms.txt.ts`](../src/pages/llms.txt.ts). Keep it a short, readable index: link to both homepages, their sections, and the archives, then to selected projects, work experience, volunteer roles, and credentials. Pair each listed record with its Indonesian URL. For credentials, include the issuer, date, and short summary when available. The archives provide access to projects outside Selected Work. Put RSS and the XML sitemap in the optional links section. Keep the full narratives on their pages.

## Verification

1. Run `npm run build` and `npm run seo:check`. The check reads the static Vercel build in `dist/client/`, compares the sitemap indexes and their children with the generated pages, validates search and social metadata, and resolves internal links against the build output.
2. Inspect the built EN and ID pages for their title, description, canonical, reciprocal `hreflang`, and structured data. Check the built `robots.txt`, both RSS feeds, and `llms.txt` for absolute links and the correct locale.
3. After deployment, verify that the public sitemap index and child files, `robots.txt`, both RSS feeds, and `llms.txt` return HTTP 200.

Page metadata is rendered into each HTML response. After a client-side language switch, check that Astro has updated the title, canonical, alternate links, and `<html lang>` for the destination. RSS and `llms.txt` links open their file URLs directly.

Traffic reporting stays in the existing Umami setup. Compare page language by route and visitor geography separately: an English pageview does not identify the visitor's country.
