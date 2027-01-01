# iRecord Windows Page

Landing page for [iRecord](https://github.com/linimbus/iRecordWindows) — a minimal native Windows screen recorder.

Release notes and x86 / x64 packages are published in this repository's Releases tab.

Highlights:

- Local MCP server (Streamable HTTP): `list_screens`, `screenshot` and `record_start` / `pause` / `resume` / `status` / `stop` across all monitors, with auto-start, optional Bearer authentication, loopback / LAN / IPv4 / IPv6 binding, a one-click service guide and a tray menu **Check for updates** entry
- Image editor: selectable OCR text boxes over recognised lines (click, drag or Ctrl+A, auto-copied to the clipboard and cached per image), pin-on-top and hideable toolbar (hidden by default), plain/dashed lines, single and double arrows, cross and check marks, four-edge crop and movable image regions with unlimited undo
- Settings window with left-hand tabs: General, Recording, Screenshot, MCP server and Output & tools, with recording / screenshot hotkeys edited inline and aligned control widths
- Tray menu submenus for recording and screenshots, plus automatic updates through the official GitHub Releases REST API: tray icon upward arrow, tray menu update item, matching x86/x64 zip download, in-place file replacement and restart
- Native capture engine (Windows Graphics Capture / D3D11 / Media Foundation), embedded in the executables; MP4 / MKV / MOV / WebM / GIF output
- Configurable recording border colour with eight presets and custom colour, shared by the countdown frame and CLI `--border-color`
- Seven screenshot modes, timed captures, batch OCR, external OpenAI-compatible OCR engines (for example iOCR), eight UI languages and a headless CLI for automation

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
