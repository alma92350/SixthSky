# Handoff: Sixth Sky development

Last updated: 2026-11-28, after the design pivot to a WWI game (PRD v0.2) and the lock-rule Duel.
Read this first, then `CLAUDE.md` (rules) and `docs/PRD.md` (design, requirement IDs FR-xx).

## 1. Where the project stands

- **Stage 1a (Foundations) is done:** build, tests, deploy, auto-update, offline/install, versioned saves with export/import.
- **Built on top of it so far:** padlock view and head/airframe separation (FR-02), angle-of-attack flight model with stall and three assist levels (FR-13), a seeded AI bot, the **lock-and-hold Duel** (hold the other aircraft in your cone for 6 cumulative seconds to win; now the Camera-gun practice mode), G effects with breathing audio, a settings screen and graphics tiers.
- **Next is stage 1b of the new plan: the period (1917) flight model**, cockpit instruments instead of a HUD, and the first aircraft archetype. See "Design pivot" below and `docs/PRD.md` v0.2. Its gate: a new player can take off, turn, stall, recover and land on a phone with Learner assist.
- The game is **browser-only with no backend**, deployed from this repo to GitHub Pages: https://alma92350.github.io/SixthSky/
- GitHub Pages is enabled (`gh-pages`, `/ (root)`) and the site is deployed from `main`.
- Reference projects by the same owner, whose patterns this repo copies: [DataCenterMania](https://github.com/alma92350/DataCenterMania) (build, tests, deploy, `version.json` updates, save migrations, playtest scripts) and [IronVanguard](https://github.com/alma92350/IronVanguard) (first-person three.js game with WebXR on Quest 2, touch and PC controls). Look there before inventing a new pattern.
- `docs/PRD.md` (v0.2) is the source of truth. The "living version" link from v0.1 is obsolete.

## 2. Run it

```bash
npm install
npm run dev          # http://localhost:5173
npm test             # Vitest, 51 tests
npm run build        # tsc --noEmit + vite build → dist/ (includes version.json)
npm i --no-save playwright && CHROME_PATH=/usr/bin/google-chrome node e2e/smoke.mjs
                     # desktop + phone smoke test against `vite preview`; screenshots in e2e/screenshots/
```

`npm test` and `npm run build` must pass before every push (CI runs both; a failure blocks the deploy).

## 3. Code map

| Path | What it does | Notes |
|---|---|---|
| `src/main.ts` | Glue: menu, flight loop (fixed 120 Hz physics step), save/export/import wiring, install button, update watcher, service worker registration | Will need splitting into `src/game/` (session, modes) as features grow |
| `src/flight/model.ts` | Pure point-mass flight model: stick commands G, AoA (rate-limited) produces it through a lift curve; bank aims lift; thrust, parasite + induced + stall drag, gravity. `step(state, input, dt, airframe, assist)` | `F47_GAME` / `J50_GAME` constants are gameplay values. No sideslip or true spins; vectoring is a lift/authority term, not a separate nozzle model |
| `src/flight/head.ts` | Pure head model: neck limits, `aimAt` (target in airframe frame → head angles), `stepHead` smoothing | Tested in `tests/head.test.ts` |
| `src/sim/` | Pure, deterministic simulation. `rng.ts` seeded RNG; `geom.ts` vectors, velocity, nose direction; `guns.ts` minimal hit-scan guns model + lead computing (stub for FR-08); `bot.ts` `createBot(seed, skill)` controller (lead pursuit, defensive break, physics-based ground avoidance, range-aware throttle) and `straightFlier`; `duel.ts` `DuelSim` / `runDuel` guns-only duel with hp and ammo, `headOn` / `tailChase` scenarios; `types.ts` `Controller` | Tests in `tests/bot.test.ts`. A `Controller` is `(me, foe, dt) => {input, fire}`: the same shape a replay or a network peer can implement |
| `src/render/world.ts` | three.js `WebGLRenderer`, sea that follows the player, seeded islands and clouds, `aircraft` group holding a `headNode` (camera) and the cockpit (fixed to the airframe), one orbiting "bogey" (scenery only) | Generic tailless delta shape, deliberately not a copy of a real jet |
| `src/ui/hud.ts` | DOM HUD over the canvas: speed (kt), altitude (ft), heading, G, throttle, bogey box with range (nm), G vignette via CSS variables | Units are hard-coded imperial for now |
| `src/ui/input.ts` | `Controls`: keyboard, Gamepad API, touch stick (left 45% of the screen) and throttle slider; response curve and sensitivity | Drag down = pull, like a real stick. Also free-look (drag on the canvas, springs back) and padlock (V / Space / gamepad RB / LOCK button) |
| `src/ui/install.ts` | `beforeinstallprompt` capture, standalone and iOS detection | |
| `src/ui/updater.ts` | Polls `version.json` (start, every 10 min, on tab return), shows "Update ready"; reload only when not flying | |
| `src/core/save.ts` | `SaveData`, `SAVE_VERSION = 1`, migrations table, `normalize`, export/import with a tag, `SaveStore`, export reminder | **Any shape change: bump `SAVE_VERSION`, add a migration and a test** |
| `src/core/storage.ts` | Guarded localStorage access, persistent-storage request | Never call `localStorage` directly elsewhere |
| `src/core/version.ts` | `APP_VERSION` / `APP_BUILD` (injected by Vite `define`) and `checkForUpdate` | |
| `vite.config.ts` | `base: './'`, emits `version.json` with version + build stamp, Vitest config | |
| `public/sw.js` | Service worker: network-first page, cache-first assets, never caches `version.json` | Cache name `sixthsky-v1` is static (same as DataCenterMania); hashed asset names make that safe |
| `public/manifest.webmanifest`, `public/icon.svg` | PWA manifest (fullscreen, landscape) and SVG icon | See known issues: iOS needs a PNG icon |
| `.github/workflows/deploy.yml` | On push to `main`: `npm ci`, `npm test`, `npm run build`, force-push `dist/` to `gh-pages` | |
| `e2e/smoke.mjs` | Playwright: menu → fly → back, on desktop and phone profiles; checks HUD, save, page errors | Playwright is not a dependency; install with `--no-save` |

## 4. Rules that matter (from `CLAUDE.md` and the PRD)

- No server, accounts or analytics, ever. Multiplayer (later) is peer-to-peer WebRTC with invite or QR codes.
- Simulation code stays pure and deterministic (no DOM, no `Math.random`): it must run in a Worker, in tests, in bot-vs-bot balance simulations and on the multiplayer host.
- First-person only in combat: the camera never leaves the pilot's head (FR-01).
- Real designations (F-47, J-36, J-50) are allowed pending legal review; the Russian jet is "Su-X". Shapes stay generic, numbers are gameplay values.
- Phones are first-class: test touch at every step, and keep performance in mind (target 60 fps on an iPhone 13).

## Design pivot (2026-11-28): read this before anything else

The owner dropped the modern sixth-generation-jet concept. **Sixth Sky is now a first-person WWI-style dogfight game** where weapons are unreliable and the pilot's skill and the aircraft's imperfections are the point. `docs/PRD.md` (v0.2) is rewritten for it. The title is still "Sixth Sky" until the owner picks a new one (open question in the PRD).

What exists and what happens to it:

| Code | Verdict |
|---|---|
| `src/flight/head.ts`, padlock, free-look, `Controls`, `Hud` shell | Keep: padlock and head model are central to the new design. The HUD must become diegetic instruments (FR-03) in stage 1b |
| `src/flight/model.ts` (point-mass, AoA, stall, assist levels) | Keep as the base, then replace the jet airframe (`F47_GAME`, `J50_GAME`, 9 G, 650 m/s, afterburner) with a 1917 model: torque, rudder and yaw, spin, structural limit, seeded quirks |
| `src/flight/gtol.ts`, `src/ui/audio.ts` (G effects, breathing) | Keep, retune: period aircraft pull far less G |
| `src/sim/` (seeded RNG, bot, `DuelSim`, `lock.ts`) | Keep. The lock rule (hold the other in your cone for 6 cumulative seconds) is now the **Camera-gun practice** mode. The bot gets period behaviour, and later jams and failures |
| Missile and gun code | Removed in this session (the half-done missile module and the instant-hit gun model are gone). The new machine gun with heat, ammo and seeded jams is stage 1c |
| Settings screen, quality tiers, save, deploy, updater, install | Keep unchanged |

## 5. Next tasks: stage plan from the PRD

1. **Stage 1b, period flight model.** Rotary-scout airframe; torque, rudder and yaw, spin and recovery, structural overspeed, wind; Learner / Pilot / Veteran assists (rename the current assisted / standard / manual levels in the save with a migration and a test, or map them without a shape change); diegetic instruments and cockpit replace the HUD; generic period aircraft models. Keep it pure and extend `tests/flight.test.ts`.
2. **Stage 1c, guns and jams.** Machine gun: ammo, heat, seeded jam causes, hand-clearing action, hit and damage model; Duel mode against a period bot. Seeded failures (FR-23) so replays and bot-vs-bot runs reproduce.
3. **Stage 1d, failures and archetypes.** Engine and fuel chores, component damage with handling effects, the other four archetypes, Flying school.
4. **Stage 1e, sorties and campaign.** Patrol sortie, campaign, ranks and unlocks, localization, public beta.
5. Cross-cutting: iOS PNG icons, performance pass on real phones, touch polish and gyro, Playwright check for padlock.

## 6. Known issues and gaps

- **iOS home-screen icon:** iOS ignores SVG `apple-touch-icon`. Add `apple-touch-icon.png` (180×180) and PNG manifest icons (192, 512, maskable 512), as IronVanguard does.
- **Bundle size:** about 514 kB (134 kB gzipped), mostly three.js. The size warning is raised to 1,500 kB in `vite.config.ts`; revisit with code splitting when content grows.
- **Renderer:** `WebGLRenderer` for now. The PRD targets the three.js WebGPU renderer with WebGL2 fallback; switch once visuals need it and test on iOS 26 Safari.
- **Bogey:** flown by the bot, shown with a HUD box. It has no weapons in the game yet (the guns model exists only in `src/sim/` and is not wired to the player), no collision, and after a pass it may fly far away: no re-engage-range logic or AI-side "respawn".
- **Flight model:** no sideslip, true spin or terrain collision (only sea level). Crash = altitude ≤ 0. Roll is applied about the flight path, not the body axis (fine below the stall, approximate in a cobra).
- **Assist selector** sits in the menu for now; the full settings screen (item 8) should absorb it.
- **Desktop mouse:** no mouse flying yet (keyboard and gamepad only).
- **HUD text:** English only; the PRD wants English + French at the public beta (DataCenterMania has an i18n module to copy).
- **Save storage:** localStorage for now. Move replays and large data to IndexedDB when they arrive (PRD: Progress and saves).
- **Export reminder:** after 3 flights and 14 days without an export; QR-code transfer (FR-24) is not built yet.

## 7. Open decisions (ask the owner, do not decide alone)

From the PRD's Open questions: cosmetic packs via signed unlock codes vs everything free; manual codes/QR only vs an optional third-party signaling service for internet invites; Russian jet name; order of future factions; publishing on itch.io and app-store wrappers.

## 8. How to hand off again

Update this file at the end of each work session: bump the date and commit hash, move finished backlog items into "Where the project stands", and add new known issues. Keep the PRD in sync if design decisions change.
