# Notes for Claude

- Design source: Figma file `l0LWoehNTdTctZRa6f1f2z`, section "Current Flows" (node 9280:1410). Frames are iPhone 16, 393 x 852. Match Figma 1:1.
- Screens: `V` in `index.html`. Per-screen settings: `SCREENS`. A new screen needs a row in both. Names: `GLOSSARY.md`.
- Test: `npm test` (`tests/layout.spec.js`). Add a Figma position there when you place something new.
- Deploys: Vercel, from `main`. Work on a branch and open a pull request so the person can check the preview link first.
- iOS home-screen quirks: read the comments in `fit()` before changing phone sizing. The see-through status bar hit an iOS 26 bug, so the app uses the solid one. Ask for a `?debug` screenshot before guessing.
- Fonts in `fonts/` are trial versions.
- Live map: `REAL`, `GEO`, `toLL()` and `MAP_STYLE` in `index.html`. Pins, zones and markers are placed in Figma screenshot coordinates and converted to lat/lng with `toLL()`, so the map opens matching Figma. To move everything onto the real streets, adjust `GEO`. The map runs on Mapbox GL JS (`vendor/mapbox-gl/`) with `MAPBOX_TOKEN` and a hand-built red style on Mapbox Streets v8 tiles. Only the non-Watchman maps are red. The Watchman map (`wmap`) uses `WATCH_STYLE` and `GEO_W` (Dayton, TX) and must never use the red style. A Mapbox Studio style URL can replace `MAP_STYLE`.
