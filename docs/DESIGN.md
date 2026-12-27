# Portfolio design

Use the [FigCraft portfolio file](../.design/dendik-creation-portfolio.figcraft) for visual direction, especially [Foundations](figcraft://node/1) and [Selected Work](figcraft://node/5031). For exact values in the live implementation, read the [CSS tokens](../src/styles/tokens.css), component styles, and [motion tokens](../src/scripts/motion/tokens.ts). If they differ from FigCraft, record the difference and resolve it as a separate design decision. The technology marks are an approved exception to the FigCraft reference.

## Reading flow

The homepage reads in this order in both languages: introduction, Selected Work, Experience, Skills, Volunteer, Awards & certifications, Contact, footer. The introduction names Indonesia as Dendi's base and briefly describes his work.

Keep site navigation in the footer with Visitors, the localized RSS feed, and `llms.txt`. Place the EN/ID link beside the theme toggle. The language switch leads to the equivalent page. The Contact section lists the portfolio email address and LinkedIn with their brand icons.

Project cards and compact rows open the localized project detail. Pinned project and credential details lead back to their homepage sections; other entries lead back to their archives. Experience and Volunteer detail pages lead back to their sections on the localized homepage. In both lists, only the organization name links to the detail; the position, dates, and logo stay outside the link.

## Layout and typography

Center a reading column up to 644 px wide, with left-aligned text inside it. Use the self-hosted Inter Variable family loaded in [`Layout.astro`](../src/layouts/Layout.astro), with the fallbacks in `--font-body`.

| Setting | Desktop, 1024 px and up | Tablet, 640 to 1023 px | Mobile, below 640 px |
| --- | ---: | ---: | ---: |
| Side gutters | 24 px | 24 px | 20 px |
| Homepage section gap | 96 px | 80 px | 64 px |
| Interior page top | 80 px | 64 px | 36 px |
| Home section titles | 28 px | 28 px | 24 px |
| Introduction, size / line height | 24 / 33 px | 24 / 33 px | 21 / 30 px |
| Body, size / line height | 18 / 29 px | 18 / 29 px | 16 / 25 px |
| Detail title, size / line height | 32 / 40 px | 32 / 40 px | 28 / 36 px |
| Project grid columns | 2 | 2 | 1 |
| Project grid column / row gap | 24 / 24 px | 20 / 20 px | 20 / 20 px |
| Project card focus radius | 18 px | 18 px | 18 px |

Use semibold, tightly tracked home section titles. Footer text is 14 / 21 px. Keep shared values in `src/styles/tokens.css`; keep component-specific sizing in scoped styles, such as [`ProjectGrid.astro`](../src/components/molecules/ProjectGrid.astro) and [`ProjectCard.astro`](../src/components/molecules/ProjectCard.astro).

## Color and assets

Use `--page` (`#fcfcfc` light, `#111111` dark) for the background and `--ink` (`#202020` light, `#ededed` dark) for primary text. Use semantic text, rule, surface, hover, and focus tokens so both themes stay consistent. Follow the OS theme until the visitor chooses one. Use the matching homepage logo and [`favicon.webp`](../public/favicon.webp) in the browser tab. Leave the colors of product screenshots intact.

## Components and evidence

- Start the homepage with a full-width Frost Gradient banner against the top edge. Fade the Ash palette into the page background behind the introduction. Rotate the same banner 180 degrees at the bottom edge of every page. Draw only while the banner is visible, at about 30 fps. The footer rests on a still frame when the cursor is away. The hero and footer use a static fallback without WebGL or with reduced motion.
- Use a blue particle field for the 404 number above the recovery links. Let the particles gather on arrival and follow the cursor. Use a static number with reduced motion or when the canvas cannot run.
- In Selected Work and the project archive, use a 5:4 preview panel with a rounded notch for the detail arrow. Fit the full cover below the notch, and place the title, year, and description below the preview. On detail pages, show the cover and gallery images at their original proportions. Put any device frames or other artwork in the image file itself.
- Below the project card grid in the archive, use a separate one-column list of [Compact Project Rows](figcraft://node/404) for projects without images. At 640 px and up, put `/` between the title and description. Below 640 px, stack the text without the separator.
- The homepage shows pinned awards and certifications with a View all link. The archive uses the same row design and keeps awards above certifications.
- Use the shared square [`ExperienceLogo.astro`](../src/components/atoms/ExperienceLogo.astro) box to the left of the organization and position on Experience and Volunteer lists and detail pages. Use the same square logo asset in both locales. The image fills the box without padding and clips to its rounded corners. Leave the box empty when the logo is missing.
- Use a disclosure button for extra project screenshots. It expands and collapses with GSAP; without JavaScript, show the images and their links directly.
- Use [`ImageViewer.astro`](../src/components/molecules/ImageViewer.astro) for project screenshots and credential images. Leave certificates uncropped. Fade the dialog and backdrop in and out, then return focus to the trigger on close. Reduced motion skips the gallery and viewer animations.
- Use [`ToolIconList.astro`](../src/components/molecules/ToolIconList.astro) in Skills and in project and experience details. FigCraft can use a labeled placeholder for a technology mark. [`BrandIcon.astro`](../src/components/atoms/BrandIcon.astro) supplies the artwork and native brand colors; FigCraft still governs placement, size, and spacing. Show the name on hover, keyboard focus, or tap. Use readable text when the mark is unavailable.

## Chat sidebar

Keep **Ask Dion** / **Tanya Dion** as a text link near the start of the reading column. After it scrolls out of view, the same link peeks down from the top edge. It returns to its original position when the visitor scrolls back. [`ChatBotAvatar.astro`](../src/components/atoms/ChatBotAvatar.astro) loads the `bot-avatars` Ghost with its default fabric shading when visible. The panel, input, and page layout stay in Astro.

| Viewport | Panel behavior |
| --- | --- |
| 1280 px and up | Non-modal sidebar. Recenter the reading column in the space left by the panel. |
| 640 to 1279 px | Modal sidebar with a backdrop. |
| Below 640 px | Fullscreen modal. Keep the composer above the keyboard and respect safe-area insets. |

Place the daily quota ring at the top start of the sidebar. Hover, keyboard focus, or tap reveals the count as `5/30 request` in both locales. The fill updates when a reply finishes. Leave the empty panel quiet above Dion's idle Ghost, greeting, and page-specific suggested questions. Keep those elements just above the composer, with the input on its own row and Send or Stop at the lower right.

In the conversation, the Ghost appears only on the latest reply. It leads one randomly chosen English progress verb per request in both locales and returns to idle next to the elapsed time when the reply finishes. Earlier replies keep their timing text. The completion label follows the question's language and intent, falling back to the page language.

The [shared gradient](../src/components/molecules/FrostGradient.astro) holds an Ash frame while idle. When an answer starts, the shader flows in Frost blue and the avatar enters its working state. Stop the shader when generation ends or the panel is hidden. Use a moving CSS gradient if WebGL is unavailable. Reduced motion preserves the color change and keeps the gradient and avatar still.

[`ChatPanel.astro`](../src/components/molecules/ChatPanel.astro) persists across locale and page changes. Escape dismisses the quota tooltip first when visible; otherwise it closes the panel and returns focus to the opener. On tablet and mobile, following an internal answer link closes the modal. Check these behaviors in both themes, along with Stop, reduced motion, and the composer at a short viewport height. See [Dion](CHATBOT.md) for response behavior and configuration.

## Motion and accessibility

### Directional curtain

The curtain is the main page transition. It is one solid viewport layer with a straight edge and no decoration. Its `--color-transition-curtain` token is `#eaeaea` in light mode and `#242424` in dark mode. Keep the same axis and color until the cycle ends, even if the viewport crosses a breakpoint or the theme changes.

| Viewport | Direction | Initial reveal | Navigation cover | Navigation reveal |
| --- | --- | ---: | ---: | ---: |
| 1024 px and up | Left to right | 650 ms | 350 ms | 450 ms |
| Below 1024 px | Bottom to top | 550 ms | 300 ms | 400 ms |

Direct loads start covered and only reveal. When arriving at the top without a hash, the homepage introduction or detail header marked `data-page-intro` moves up 6 px and fades from 82% to full opacity over 400 ms. It starts 200 ms before the curtain clears. The curtain uses `power3.inOut` and the content uses `power3.out`. Keep the rest of the first viewport settled, including on history restoration. Use [the motion tokens](../src/scripts/motion/tokens.ts) for timing, easing, and direction.

[`Layout.astro`](../src/layouts/Layout.astro) mounts one persistent [`PageTransition.astro`](../src/components/PageTransition.astro) and disables Astro's visual transition. The [GSAP controller](../src/scripts/motion/page-transition.ts) wraps the `astro:before-preparation` loader so fetching and covering run together. The loader waits for both before the swap. The reveal starts on `astro:after-swap`, once Astro has updated the DOM and restored scroll. The [page motion setup](../src/scripts/motion/index.ts) tears down ScrollTrigger before the swap and mounts it for the destination.

Reduced motion skips the curtain and content entrance. External links, downloads, same-page anchors, links opened in another tab, and links with `data-astro-reload` keep native behavior. Use `data-astro-reload` for file endpoints or links handled by the image viewer. The layer starts hidden without JavaScript. If the motion bundle stalls, the initial cover clears after 1.5 s; during navigation, a 6 s watchdog releases a stalled cover without waiting indefinitely for the request.

### Scroll and interaction

Use a short, one-time opacity reveal for project images, headings, and Experience, Volunteer, and credential rows below the fold. Start it when half the element's height is in view, or half the viewport for taller elements. Keep the directional link underline, card arrow nudge, row highlight, and theme toggle feedback. Restrict magnetic avatar motion to fine-pointer desktop devices.

Keep a 2 px keyboard focus ring with a 3 px offset. Before shipping a visual change, check both themes and locales at narrow and wide widths. Verify that labels wrap without overflow, the viewer closes with Escape and restores focus, and tool names remain available on keyboard and touch.

For curtain changes, check the 1024 px breakpoint in both directions, then navigate from a scrolled page and use Back and Forward. Test rapid clicks, a delayed or failed request, reduced motion, and JavaScript disabled. At the swap, the curtain should cover the viewport. After the cycle, it should be hidden and the destination content should be readable.
