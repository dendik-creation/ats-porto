# Portfolio design

Source: [Dendi’ Creation portfolio in FigCraft](.design/dendik-creation-portfolio.figcraft) · [Foundations](figcraft://node/1) · [Selected Work](figcraft://node/5031).

## Layout

The portfolio is a left-aligned reading column, centered at **644 px** maximum. Maintain **24 px** side gutters on desktop and tablet, **20 px** on mobile. Home starts at **128 / 96 / 64 px** with section gaps of **96 / 80 / 64 px**; detail pages start at **80 / 64 / 36 px**. The footer holds site navigation, visitor analytics, and the localized RSS link, with the EN/ID switch beside the theme icon. Contact links and detail actions stay with the content they relate to.

Home order: introduction, Selected Work, experience, skills, awards and certifications, footer. The same layout and section order serve both languages.

## Color and typography

Use the semantic variables in [`src/styles/tokens.css`](src/styles/tokens.css). Page backgrounds are `#FCFCFC` and `#111111`; primary text is `#202020` and `#EDEDED`. Keep navigation, rules, and controls neutral; the project previews and skill marks supply color in both themes. Follow the visitor’s OS theme until they choose one.

Use **Inter Variable**, left-aligned. Home section titles use **28 px** on desktop and tablet and **24 px** on mobile, with semibold weight and compact tracking. The introduction runs **24/33 px** and **21/30 px**, and body type runs **18/29 px** and **16/25 px**. Detail titles are **32/40 px** and **28/36 px**. Metadata and footer text use **14/21 px**.

Use the matching light or dark brand logo on the homepage and `public/favicon.webp` in the browser tab. The default social image uses the light logo and palette at 1200 × 630.

## Projects, experience, and credentials

- **Selected Work** is driven by `isPin` in each localized CV. Render two columns on desktop/tablet and one on mobile. Crop authentic product screenshots into **5:4** thumbnails. Use **24 / 20 px** column gaps, **40 / 40 / 32 px** row gaps, and **16 / 14 / 12 px** thumbnail radii.
- The full archive shows the project card grid first, followed by a separate single-column list of [Compact Project Rows](figcraft://node/404) for projects without images. Detail pages present evidence at its own proportions; certificates stay uncropped. Each position in the Experience list links to its contribution, period, location, and technologies. Preserve slugs across languages.
- Editorial motion pairs a masked introduction with a one-time Selected Work reveal and directional link underlines. The card’s inner preview and arrow move on interaction; its outer dimensions stay fixed. Use the [shared motion tokens](src/scripts/motion/tokens.ts). Reduced motion keeps the final layout and instant interaction feedback. Use a **2 px** keyboard focus ring with **3 px** offset.
- Skills and project stacks share a list of [`BrandIcon.astro`](src/components/atoms/BrandIcon.astro) marks in native brand colors. Tool names appear on hover, keyboard focus, or tap. Use readable labels where no mark is registered.
