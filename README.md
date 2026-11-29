# Sixth Sky

First-person sixth-generation fighter dogfights in the browser, set in a fictional 2038, flown from inside the cockpit. All jets have invented names (Warden, Monolith, Ronin, Harrow) and generic shapes. Runs on **PCs** (keyboard, mouse, gamepad, HOTAS) and **phones** (touch), later in **VR on Meta Quest** through WebXR. Free, installable as a web app, works offline. No server.

**Play:** https://alma92350.github.io/SixthSky/ (redeployed automatically: every push to `main` runs the tests, builds and publishes to the `gh-pages` branch)

Design: [`docs/PRD.md`](docs/PRD.md) · Picking up development: [`docs/HANDOFF.md`](docs/HANDOFF.md)

## Status: stage 1a (foundations)

| Done | |
|---|---|
| Build | Vite + TypeScript + three.js, static output in `dist/` |
| Deploy | GitHub Actions → `gh-pages` on every push to `main` |
| Updates | Each build publishes `version.json`; the game shows "Update ready" and reloads from the menu, never mid-flight |
| Offline + install | Service worker and web app manifest; "Install app" button (Chrome, Edge, Android), Add to Home Screen hint on iPhone |
| Saves | Versioned save in browser storage (`SAVE_VERSION` + migrations), export / import as a file, export reminder, persistent-storage request |
| Flight | First point-mass flight model (G and bank driven), cockpit view, helmet HUD, G vignette, one orbiting bogey |
| Controls | Keyboard, gamepad, touch stick + throttle |

## Install
- Android / PC Chrome or Edge: **Install app** on the start screen, or browser menu → Install app.
- iPhone / iPad: Safari → Share → Add to Home Screen.

## Controls
| | PC | Phone |
|---|---|---|
| Pull / push | S / ↓, W / ↑ | Left-thumb stick, drag down / up |
| Roll | A D / ← → | Left-thumb stick, left / right |
| Throttle | Shift / Ctrl | Slider on the right |
| Menu | Esc | ⏸ |

Gamepad: left stick flies, right / left trigger changes throttle.

## Develop

```bash
npm install
npm run dev        # local dev server
npm test           # unit tests (Vitest)
npm run build      # typecheck + production build into dist/
npm run e2e        # builds, then drives the game in Chromium (desktop + phone); needs `npm i -D playwright`
```

## Releasing
Bump `version` in `package.json` for notable releases; every build gets a fresh build ID anyway, which is what triggers "Update ready" for players. If the save format changes, bump `SAVE_VERSION` in `src/core/save.ts` and add a migration with a test.

## GitHub Pages (one-time)
Settings → Pages → Source: **Deploy from a branch**, branch **`gh-pages`**, folder **`/ (root)`**.
