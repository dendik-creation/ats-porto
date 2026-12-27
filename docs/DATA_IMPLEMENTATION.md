# Portfolio data implementation

Edit [`en.cv.ts`](../src/i18n/cv/en.cv.ts) and [`id.cv.ts`](../src/i18n/cv/id.cv.ts) together. These files own the public portfolio facts: identity, contact, roles, dates, contributions, project descriptions, tools, links, and evidence. [`src/data/cv.ts`](../src/data/cv.ts) defines the types. Use the localized UI dictionaries under [`src/i18n/ui/`](../src/i18n/ui/) for reusable labels, action text, and accessibility copy. Components own presentation and choose which fields to show.

## From CV to page

Use `resolveLocale()` and `getCV(locale)` from [`src/i18n/index.ts`](../src/i18n/index.ts) for the page's content, and `t(locale)` for UI copy. Each project, experience, volunteer, and credential route generates its localized pages from the matching collection and passes one typed record to the detail template. Derive lists, details, and discovery output from the same records.

| Collection | Rendering |
| --- | --- |
| `basics` | The introduction uses the person's name and region, the email link, and GitHub and LinkedIn profiles. The other profiles can still be present in the CV without appearing in the introduction. |
| `projects` | [`Projects.astro`](../src/components/organisms/Projects.astro) includes only `isPin: true` in Selected Work, newest first. The [archive](../src/components/templates/ProjectsIndex.astro) includes every project: cards with covers first, then a separate list of rows without covers. Each group is newest first. [`ProjectDetail.astro`](../src/components/templates/ProjectDetail.astro) uses the same record for the summary, evidence, stack, date, and external actions. |
| `work` | [`Experience.astro`](../src/components/organisms/Experience.astro) uses the CV order. The list shows the organization, position, and period. The [detail](../src/components/templates/ExperienceDetail.astro) adds location, summary, contributions, and `keywords` as the technology stack. An omitted or blank `logo` leaves the reserved box empty. |
| `skills` | The CV owns the homepage skill groups, their labels, and tool order. [`Skills.astro`](../src/components/organisms/Skills.astro) renders the localized list directly, and profile metadata uses the same tool list. Keep project and work stacks in their respective `keywords` fields. |
| `volunteer` | Uses the same list and detail templates as Experience, in CV order. In the list, `organization`, `position`, and the period are shown. The detail adds location, summary, and contributions from `highlights`. Leave `logo` empty until an asset is available; the reserved box appears on both surfaces. |
| `certificates` | [Awards and certifications](../src/components/organisms/Certifications.astro) uses the same list on home and in the archive. The homepage shows only `isPin: true`; the archive includes every entry. Both display awards first and certifications second, newest by issue date within each group. Entries known only by year follow month-specific entries from that year. The [detail](../src/components/templates/CredentialDetail.astro) shows the image, issuer, and available dates or credential ID. Supply `url` only when there is a destination for the action. |

`languages` has no separate homepage section. It is used in the profile's structured metadata.

## What goes into the assistant

The [chat knowledge builder](../src/chat/server/knowledge.ts) reads the same EN and ID CVs at build time. It joins matching records by collection and slug and keeps the canonical detail URLs, useful descriptions, contributions, stacks, and public links. It strips HTML markup and omits local asset paths, the downloadable CV URL, unlisted contact profiles, and standalone credential IDs. Public credential verification URLs can still be included. The generated knowledge module is server-only.

Projects and credentials marked `isPin: true` take priority in broad chat previews. Work and volunteer previews follow CV order. Chat links use the same published route and section helpers as the portfolio. Update facts in the CVs; edit the [server prompt](../src/chat/server/prompt.ts) for response style or the [localized chat dictionaries](../src/i18n/ui/) for interface copy. The build logs the record count and knowledge size. See [Portfolio assistant](CHATBOT.md#replies-and-sources) for preview and link behavior.

## Publishing rules

1. Publish both locale records together. Use the same unique lowercase, hyphenated `slug` for the same project, work experience, volunteer role, or credential. Preserve existing slugs when names change. The [locale registry](../src/i18n/index.ts) checks uniqueness and matching slug order for all four collections.
2. Set `isPin` to the same boolean in both locale records for each project and credential. Pinning is the only membership rule for Selected Work and the homepage credential list. Pin parity is an editorial rule, separate from the slug check.
3. Write the copy for each audience. Keep proper names, tool names, URLs, and credential identifiers intact where appropriate. Translate the meaning, then read each version on its own. State what the product does and what Dendi contributed before listing tools. Keep `cardDescription` short, use `description` for detail, and give `seoDescription` a factual summary that stands alone.
4. Keep asset paths and optional fields intentional. Store local assets in `public/` and reference them with site paths such as `/projects/keras/1.webp`. List project images in display order. The [cover helper](../src/components/molecules/project-cover.ts) uses the first nonblank image, normally `1.webp`. The detail gallery shows the remaining images in order. `cardDescription` falls back to `description`; `detailSummary` is optional. Supply `links.live`, `links.repo`, or `links.playStore` only when real destinations exist. [`projectLinks()`](../src/data/format.ts) filters out blank links.
5. Keep date precision as supplied. Projects use `YYYY-MM` by default; work and volunteer roles use month precision and the shared `Present` value for an ongoing role. Credentials can use a year, month, or known full date. Render dates through the locale formatter where possible.

Do not use em dashes (`U+2014`) in project documentation or public copy in either language. This includes CV entries, interface labels, accessibility text, and generated metadata. Use a period, comma, or colon where it reads naturally, or a plain hyphen (`-`) for a short separator. Check rendered pages and discovery output for the character and its encoded forms.

Example card copy for the same project:

- EN: “A web app for running and reviewing per-user audits.”
- ID: “Aplikasi web untuk menjalankan audit per pengguna dan meninjau hasilnya.”

## Current exceptions

- [`Hero.astro`](../src/components/organisms/Hero.astro) reads identity and links from the CV but still writes the BI Booster leadership claim and parts of the introduction in the component. New factual copy belongs in the localized CV.
- Some localized labels still live in component branches. Keep new reusable interface copy in the UI dictionaries.

For a content change, run `npm run astro -- check` and `npm run build`. Check both detail URLs, the footer language switch, and the correct card or row format in the archive. For a pin change, verify both homepages and the relevant chat preview. For a date, title, or URL change, also check [discovery output](SEO_OPTIMIZATION.md).
