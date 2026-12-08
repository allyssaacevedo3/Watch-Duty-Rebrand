# Shelter app prototype

A clickable iPhone 16 prototype built from the Figma file (section "Current Flows"). There is no build step: `index.html` and the files next to it are served as-is.

## Viewing it
- **Live link (Vercel):** every merge to `main` redeploys it.
- **On iPhone:** open the link in Safari, tap Share > Add to Home Screen. It opens full screen like an app.
  - After a change to the status bar setting (`apple-mobile-web-app-status-bar-style`), delete the home-screen icon and add it again. iOS only reads that setting when the icon is added.
  - The home, shelter list and SOS maps are a live map of Charleston (Mapbox, colored like the Figma map). The Watchman map is a live map of Dayton, TX in its own grey and green style. Without internet, or with `?nomap` on the link, they fall back to the Figma map images.
  - Add `?debug` to the link to see the sizes iOS reports. A screenshot of that panel is the fastest way to explain a layout problem on a device.

## Making changes
1. Work on a branch, not `main`. Vercel builds a preview link for every branch and pull request.
2. Check the preview link on your phone.
3. Merge the pull request. The live link updates within a minute or two.

## Tests
`npm install`, then `npm test`. This opens the prototype at iPhone 16 size and checks it against the Figma frames: tab bar, home card, shelter carousel, shelter sheet and emergency reminder positions; that the reminder never shows in the Watchman flow; that every screen opens and every image loads. GitHub runs the same tests on every push and pull request (`.github/workflows/layout-tests.yml`).

## What's here
- `index.html`: the prototype. Screens are in `V`, and each screen's settings (flow, tab, status bar) are in `SCREENS`.
- `vendor/mapbox-gl/`: the map library (Mapbox GL JS 3.36.1, Mapbox terms of service), served from this repo. The public token is `MAPBOX_TOKEN` in `index.html`; restrict it to the Vercel domains in your Mapbox account.
- `assets/`: photos, maps and icons, shared with the component gallery.
- `fonts/`: GT Planar and FKT Sinvoll Sans Mono, the Figma fonts. These are **trial** versions; check the licenses before sharing the link widely. Instrument Sans and DM Mono load from Google Fonts as fallbacks.
- `components/`: component gallery with Figma links. See `components/SYNC.md`.
- `tests/`: layout tests. `GLOSSARY.md`: the agreed names for parts of the app.
- `vercel.json`: Vercel settings (no build, serve the repo root, never cache `index.html` so phones get the newest version).
