# Portfolio design

Use the [FigCraft portfolio file](../.design/dendik-creation-portfolio.figcraft) for visual direction, especially [Foundations](figcraft://node/1) and [Selected Work](figcraft://node/5031). For exact values in the live implementation, read the [CSS tokens](../src/styles/tokens.css), component styles, and [motion tokens](../src/scripts/motion/tokens.ts). If they differ from FigCraft, record the difference and resolve it as a separate design decision. The technology marks are an approved exception to the FigCraft reference.

## Reading flow

The homepage reads in this order in both languages: introduction, Selected Work, Experience, Skills, Volunteer, Awards & certifications, footer. Keep the introduction short; let the work and its evidence carry the page.

Keep site navigation in the footer with Visitors, the localized RSS feed, and `llms.txt`. Place the EN/ID link beside the theme toggle. The language switch leads to the equivalent page. Contact links belong in the introduction and detail actions next to the content they refer to.

Project cards and compact rows open the localized project detail. Pinned project and credential details lead back to their homepage sections; other entries lead back to their archives. Experience and Volunteer detail pages lead back to their sections on the localized homepage. In both lists, only the organization name links to the detail; the position, dates, and logo stay outside the link.

## Layout and typography

Center a reading column up to 644 px wide, with left-aligned text inside it. Use the self-hosted Inter Variable family loaded in [`Layout.astro`](../src/layouts/Layout.astro), with the fallbacks in `--font-body`.

| Setting | Desktop, 1024 px and up | Tablet, 640 to 1023 px | Mobile, below 640 px |
| --- | ---: | ---: | ---: |
| Side gutters | 24 px | 24 px | 20 px |
| Homepage top / section gap | 128 / 96 px | 96 / 80 px | 64 / 64 px |
| Interior page top | 80 px | 64 px | 36 px |
| Home section titles | 28 px | 28 px | 24 px |
| Introduction, size / line height | 24 / 33 px | 24 / 33 px | 21 / 30 px |
| Body, size / line height | 18 / 29 px | 18 / 29 px | 16 / 25 px |
| Detail title, size / line height | 32 / 40 px | 32 / 40 px | 28 / 36 px |
| Project grid columns | 2 | 2 | 1 |
| Project grid column / row gap | 24 / 40 px | 20 / 40 px | 20 / 32 px |
| Project preview radius | 16 px | 14 px | 12 px |

Use semibold, tightly tracked home section titles. Footer text is 14 / 21 px. Keep shared values in `src/styles/tokens.css`; keep component-specific sizing in scoped styles, such as [`ProjectGrid.astro`](../src/components/molecules/ProjectGrid.astro) and [`ProjectCard.astro`](../src/components/molecules/ProjectCard.astro).

## Color and assets

Use `--page` (`#fcfcfc` light, `#111111` dark) for the background and `--ink` (`#202020` light, `#ededed` dark) for primary text. Use semantic text, rule, surface, hover, and focus tokens so both themes stay consistent. Follow the OS theme until the visitor chooses one. Use the matching homepage logo and [`favicon.webp`](../public/favicon.webp) in the browser tab. Leave the colors of product screenshots intact.

## Components and evidence

- Crop real product screenshots into 5:4 card previews. Keep project-specific compositions inside the preview and preserve the card's outer dimensions on interaction.
- Below the project card grid in the archive, use a separate one-column list of [Compact Project Rows](figcraft://node/404) for projects without images. At 640 px and up, put `/` between the title and description. Below 640 px, stack the text without the separator.
- The homepage shows pinned awards and certifications with a View all link. The archive uses the same row design and keeps awards above certifications.
- Place a reserved square logo box to the left of the organization and position on the Experience and Volunteer lists and their detail pages. Leave the box empty when the logo is missing.
- Use [`ImageViewer.astro`](../src/components/molecules/ImageViewer.astro) for project screenshots and credential images. Leave certificates uncropped. Keep the image link usable without JavaScript; with JavaScript, open the viewer in the page and return focus to its trigger on close.
- Use [`ToolIconList.astro`](../src/components/molecules/ToolIconList.astro) in Skills and in project and experience details. FigCraft can use a labeled placeholder for a technology mark. [`BrandIcon.astro`](../src/components/atoms/BrandIcon.astro) supplies the artwork and native brand colors; FigCraft still governs placement, size, and spacing. Show the name on hover, keyboard focus, or tap. Use readable text when the mark is unavailable.

## Motion and accessibility

Use the existing motion hooks and tokens for the masked introduction, one-time project and section reveals, and directional link underlines. Animate only the card's inner preview and arrow on hover. Restrict magnetic motion to fine-pointer desktop devices. Keep content usable before the motion bundle runs, on deep links, and when reduced motion is enabled.

On entry, reveal only the eligible cards in the first Selected Work row. Scroll reveals start per element once half its height is in view, or half the viewport for taller elements. Experience, Volunteer, and credential rows have their own triggers so rows below the fold wait their turn. Volunteer details use a short entrance for the heading and summary.

Keep a 2 px keyboard focus ring with a 3 px offset. Before shipping a visual change, check both themes and locales at narrow and wide widths. Verify that labels wrap without overflow, the viewer closes with Escape and restores focus, and tool names remain available on keyboard and touch.
