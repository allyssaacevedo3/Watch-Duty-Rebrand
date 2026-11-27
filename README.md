# Shelter app prototype: Netlify deploy

This folder is the whole site. There is no build step.

## Fastest: drag and drop
1. Download this `netlify-site` folder to your computer.
2. Go to https://app.netlify.com/drop and sign in.
3. Drag the `netlify-site` folder onto the page. Netlify gives you a live URL in a few seconds.
4. Optional: in Site configuration > Change site name, pick a nicer subdomain.

To update later, open the site in Netlify, go to Deploys, and drag the updated folder onto the deploy drop zone.

## From GitHub instead
Push this folder to a repo, then in Netlify choose Add new site > Import an existing project.
Leave the build command empty and set the publish directory to the folder (`netlify.toml` already says `publish = "."`).

## What's here
- `index.html`: the clickable prototype. All images are embedded, so it works offline except for the Google Fonts link.
- `netlify.toml`: no-build config and a few safe headers.
- `_redirects`: sends any unknown path back to the prototype instead of a 404.
- `favicon.svg`: tab icon.
