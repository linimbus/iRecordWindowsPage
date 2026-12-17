# iRecord Windows Page

Landing page for [iRecord](https://github.com/linimbus/iRecordWindows) — a minimal native Windows screen recorder.

Current release: **1.8.8** (x86 / x64).

Highlights in 1.8.8:

- Native capture engine (Windows Graphics Capture / D3D11 / Media Foundation), MP4 / MKV / MOV / WebM / GIF output
- Configurable recording border colour with eight presets and custom colour, shared by the countdown frame and CLI `--border-color`
- Optional mouse click highlight effect (left white, right orange-red, middle blue)
- Image editor vertical scrollbar for tall zoomed images, toolbar cleanup and improved OCR accuracy
- Seven screenshot modes, timed captures and a headless CLI for automation

Release notes and packages are published in this repository's Releases tab.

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
