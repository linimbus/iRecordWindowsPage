# iRecord Windows Page

Landing page for [iRecord](https://github.com/linimbus/iRecordWindows) — a minimal native Windows screen recorder.

Release notes and x86 / x64 packages are published in this repository's Releases tab.

Highlights:

- Automatic updates through the official GitHub Releases REST API: tray icon upward arrow, tray menu update item, matching x86/x64 zip download, in-place file replacement and restart
- Image editor: plain/dashed lines, single and double arrows, cross and check marks, four-edge crop with undo, movable image regions that leave white behind with undo
- Redesigned image-editor toolbar: 3 × 2 colour swatches, stacked equal-width font/style/size controls, merged 3 × 3 action grid and mouse-wheel zoom
- Native capture engine (Windows Graphics Capture / D3D11 / Media Foundation), MP4 / MKV / MOV / WebM / GIF output
- Configurable recording border colour with eight presets and custom colour, shared by the countdown frame and CLI `--border-color`
- Seven screenshot modes, timed captures, batch OCR, built-in RapidOCR with DirectML GPU / CPU fallback, small / mobile models, configurable model cache timeout, external OCR engines, eight UI languages and a headless CLI for automation

Static site (HTML / CSS / vanilla JS) deployed with GitHub Pages:

- `index.html` — single page, English by default with an English / 中文 toggle
- `assets/css/site.css` — dark theme, responsive layout
- `assets/js/i18n.js` — English and Chinese copy
- `assets/js/site.js` — scroll reveal and screenshot lightbox
- `assets/img/` — screenshots and icon copied from the iRecord repository

## Local preview

Open `index.html` directly, or serve the folder:

```powershell
python -m http.server 8080
```

Then visit <http://localhost:8080>.

## Deployment

Pushing to `main` triggers `.github/workflows/static.yml`, which uploads the repository root as a Pages artifact
(Pages source must be set to **GitHub Actions** in the repository settings).
