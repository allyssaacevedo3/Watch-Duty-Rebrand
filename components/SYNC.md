# Keeping components in sync with Figma

Each component in code is linked to the Figma node it was built from:

- `components/figma.js` is the full list: component, Figma node id, link, and the code helper that renders it.
- `components/components.js` has a `// Figma: <link>` line above each helper.
- Every rendered component carries `data-figma="<link>"` in the page, so you can inspect any element and jump to its source.
- The gallery (`/components/`) shows "… in Figma ↗" buttons on each section and an ↗ on each icon.

## Updating after a Figma change

1. Edit the component in Figma. Keep it on the 🧩 Components page and keep the same component (don't delete and recreate it; that gives it a new node id).
2. Ask Claude: **"sync components from Figma"** (optionally name which ones).
3. Claude reads each linked node, compares fills, strokes, padding, radius, type and icon artwork with the code, updates `components.css`, `components.js` and `icons.js`, checks the gallery against Figma screenshots, and opens a pull request. Vercel and Netlify post preview links; merging to `main` deploys it.

If you add a new component in Figma, send its link and it will be added to `figma.js` and built.

## Figma page layout

The 🧩 Components page is split into numbered sections, and the gallery follows the same order:

1. Icons
2. Logos
3. Buttons, Tiles & Cards
4. Content, Alerts & Modals (warning popup, emergency modal, SOS, sent location card, comment input)
5. Navigation (tab bar)
6. Escape Route (zone label, your location, mode pills, route actions, route card)
7. iOS System (reference only, not built in code)
8. Legacy (kept for history, not used in the app)

## Text styles

`components/text-styles.css` mirrors the 30 local text styles in Figma as `ts-*` classes, for example `ts-title1`, `ts-headline-bold`, `ts-body-italic`, `ts-body-2` (mono). Sizes, line heights and letter spacing match Figma. The gallery's "Text styles" section shows them all.

## Fonts

Figma and code both use GT Planar (Regular, Medium, Bold, Black, Italic 15) and FKT Sinvoll Sans Mono. These are **trial fonts**, included in `fonts/` for class use only. Buy licenses before using this in a portfolio or anywhere public. Instrument Sans and DM Mono load from Google Fonts only as fallbacks.

## Images

Images: photos and the logo live in `../assets/` and are shared with the prototype (`index.html`). The prototype's own icons are separate (exported from the Figma screens), so an icon change still needs updating in both `icons.js` and the `F` table in `index.html`.
