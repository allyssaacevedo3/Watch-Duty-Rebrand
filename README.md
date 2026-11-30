# Shelter app prototype

This repo is the whole site. There is no build step: `index.html` is served as-is.

## Hosting on Vercel (current)
Vercel is connected to this GitHub repo and redeploys automatically on every push to `main`.

One-time setup:
1. Sign up at https://vercel.com/signup with "Continue with GitHub" (Hobby plan, free).
2. Click Add New > Project, find `watch-duty-rebrand`, click Import.
3. Leave every setting as it is (Framework Preset shows "Other") and click Deploy.
4. Your link is shown on the project page, e.g. `watch-duty-rebrand.vercel.app`.

`vercel.json` holds the settings: no build, serve the repo root, send unknown paths back to the prototype, and never cache `index.html` so the phone always gets the newest version.

## Viewing on iPhone
Open the Vercel link in Safari, tap Share > Add to Home Screen. The page already has the
`apple-mobile-web-app-capable` tags, so it opens full screen like an app.
A home-screen icon belongs to the address it was added from, so after moving hosts, delete the old icon and add it again from the new link.

## Netlify (old)
`netlify.toml` and `_redirects` are kept so Netlify keeps working until it's turned off. They do nothing on Vercel.

## What's here
- `index.html`: the clickable prototype. All images are embedded, so it works offline except for the Google Fonts link.
- `components/`: component preview page.
- `vercel.json`: Vercel settings.
- `netlify.toml`, `_redirects`: Netlify settings.
- `favicon.svg`: tab icon.
