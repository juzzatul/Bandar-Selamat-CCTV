# Bandar Selamat CCTV — Interactive Troubleshooting System

Static web app built with HTML, CSS, SVG overlays, and vanilla JavaScript. It runs on GitHub Pages and requires no build step or server-side code.

## Run locally

Open `index.html` in a modern browser. The app uses a regular bundled script (`js/app.bundle.js`) so it works from a local file as well as a static host.

## Deploy to GitHub Pages

1. Create a GitHub repository and upload the project files.
2. In the repository, open **Settings → Pages**.
3. Choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. Open the Pages URL shown by GitHub.

Keep `assets/approved-network-map.png`, `style.css`, `js/app.bundle.js`, and `index.html` in their current relative paths.

## Features

- User-approved network map image with selectable location overlays, zoom, and pan.
- 16 location inventories with equipment categories and counts supplied by the operator. IPs not provided are shown as unspecified.
- Device-category troubleshooting scenarios with YES/NO branches, corrective actions, retest, resolved/escalation outcomes.
- Local browser session records; no live monitoring or remote data storage.

## Source and limitations

`Bandar Selamat CCTV V3.pdf` is retained as the architecture reference. The visible map asset is the approved supplied map image. Location equipment counts and categories use the operator's latest inventory. Troubleshooting procedures are guided operator checks, not configured network tests. Status and session outcomes are manually recorded. The app does not monitor CCTV devices in real time.

## Project files

- `index.html`, `style.css`: interface and layout.
- `assets/approved-network-map.png`: map shown on the homepage.
- `data/locations.js`: location and equipment inventory, troubleshooting scenario lists.
- `js/app.bundle.js`: browser-ready app code.
- `js/app.js`, `js/flow.js`: readable source modules.
