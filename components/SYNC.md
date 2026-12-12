# Keeping components in sync with Figma

Each component in code is linked to the Figma node it was built from:

- `components/figma.js` is the full list: component, Figma node id, link, and the code helper that renders it.
- `components/components.js` has a `// Figma: <link>` line above each helper.
- Every rendered component carries `data-figma="<link>"` in the page, so you can inspect any element and jump to its source.
- The gallery (`/components/`) shows "… in Figma ↗" buttons on each section and an ↗ on each icon.

## Updating after a Figma change

1. Edit the component in Figma. Keep it on the 🧩 Components page and keep the same component (don't delete and recreate it; that gives it a new node id).
2. Ask Claude: **"sync components from Figma"** (optionally name which ones).
3. Claude reads each linked node, compares fills, strokes, padding, radius, type and icon artwork with the code, updates `components.css`, `components.js` and `icons.js`, checks the gallery against Figma screenshots, and pushes to a branch. Vercel posts a preview link; merging to `main` deploys it.

If you add a new component in Figma, send its link and it will be added to `figma.js` and built.

Fonts: code uses the same fonts as Figma, GT Planar and FKT Sinvoll Sans Mono, from `../fonts/` (trial versions: check the licenses before sharing the link widely). Instrument Sans and DM Mono load from Google Fonts only as fallbacks.

Images: photos and the logo live in `../assets/` and are shared with the prototype (`index.html`). The prototype's own icons are separate (exported from the Figma screens), so an icon change still needs updating in both `icons.js` and the `F` table in `index.html`.
