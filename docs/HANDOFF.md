# Handoff: Sixth Sky development

Last updated: 2026-11-28, after the item-4 work-in-progress commit (stage 1b in progress).
Read this first, then `CLAUDE.md` (rules) and `docs/PRD.md` (design, requirement IDs FR-xx).

## 1. Where the project stands

- **Stage 1a (Foundations) is done.** Build, tests, deploy, auto-update, offline/install, versioned saves with export/import, and a first flyable cockpit scene all work.
- **Stage 1b has started:** padlock view (FR-02) and head/airframe separation are done (hold V / Space / LOCK button; drag the view to free-look).
- **Flight model v2 is done** (FR-13): angle of attack, stall, three assist levels (menu selector, saved in `settings.assist`, default Assisted), departure in manual, thrust vectoring (`J50_GAME`). Nose attitude = flight path + AoA; the HUD flight-path marker drops below centre by the AoA; STALL warning.
- **AI opponent is done** (`src/sim/`): a seeded, deterministic bot flies the same flight model and inputs as the player. In the game the bogey is now this bot (no weapons yet, so it cannot hurt you).
- **Next is stage 1b (Flight prototype), Mar–Jun 2027 in the PRD.** Its gate: a Duel against one AI jet runs at 60 fps in Safari on an iPhone 13 and Chrome on a mid-range Android, and a touch-control playtest scores 4 of 5.
- The game is **browser-only with no backend**, deployed from this repo to GitHub Pages: https://alma92350.github.io/SixthSky/
- GitHub Pages is enabled (`gh-pages`, `/ (root)`) and the site is deployed from `main`.
- Reference projects by the same owner, whose patterns this repo copies: [DataCenterMania](https://github.com/alma92350/DataCenterMania) (build, tests, deploy, `version.json` updates, save migrations, playtest scripts) and [IronVanguard](https://github.com/alma92350/IronVanguard) (first-person three.js game with WebXR on Quest 2, touch and PC controls). Look there before inventing a new pattern.
- The PRD's living version (editable doc) is linked at the top of `docs/PRD.md`. The repo copy is a snapshot; if the owner changes the design, ask for a fresh export.

## 2. Run it

```bash
npm install
npm run dev          # http://localhost:5173
npm test             # Vitest, 39 tests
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

## WIP: item 4 (guns and short-range missile) is half done

State of the branch, honestly:

- `src/sim/duel.ts` now has hit points, gun ammo, missile rounds, cooldowns, lock, `missiles[]`, `events` (when `recordEvents`) and per-pilot threat info (`Context.incoming`). `src/sim/bot.ts` has missile use, missile defence and seeded aim noise (`aimNoise`, `lockHold`, `missileMin/Max`, `defends` in `BotSkill`). `src/sim/types.ts` has `Control.missile`, `Threat`, `Context`.
- `src/sim/missile.ts` is a **rewrite**. Commit `371cee6` (titled as a docs change) accidentally also contained an earlier, different missile module (`IR_MISSILE`, proportional navigation); it is recoverable with `git show 371cee6:src/sim/missile.ts`. Pick one implementation and delete the other.
- `tests/missile.test.ts` has **5 `it.skip` cases that fail and are not diagnosed to the end**: missile intercept from behind (the missile slows to about 370 m/s and is still ~600 m behind a 250 m/s target after 12 s, so tune boost/drag/life), the gun-burst test (test bug: a passive shooter's nose is above its flight path by the AoA, so place the target on the nose with the `ahead()` helper), the missile-kill test (depends on the intercept fix), and the two bot comparison tests (depend on tuning).
- **Guns-only Duel loop is wired into the game**: `src/main.ts` runs a `DuelSim`; F / FIRE button / gamepad A fires the guns; HUD has health bars, gun ammo and a lead pipper; `src/render/effects.ts` draws tracers, sparks, smoke and explosions; a result screen offers Rematch or Menu; an Opponent selector (Easy / Normal) sets the bot skill; a win gives +40 XP. Missiles are not wired (the bot is created with `missileMin: Infinity`, the player has no missile control).
- The e2e smoke test now also checks that the trigger spends ammo and the health bars draw.
- Tests pass only because those 5 are skipped. Re-enable them as the work lands.

## 5. Next tasks: stage 1b backlog (in suggested order)

Each item lists its PRD requirement and a done-when check.

1. ~~Padlock view (FR-02)~~ and ~~separate head from airframe~~: done. Still to do: verify on real phones, tune neck limits and smoothing (`NECK`, `rate` in `head.ts`), and add a Playwright check for padlock.
2. ~~Flight model v2~~: done. Still to do: playtest the three assist levels by feel (constants `aoaMax`, `aoaRate`, `stallDrag`, `departure` in `model.ts`), hook J50/Su-X airframes into aircraft selection, add a recovery hint in manual.
3. ~~AI opponent for the Duel~~: done. Still to do: difficulty tiers beyond `SKILL_NORMAL` / `SKILL_EASY`, offensive/defensive vertical moves (high yo-yo, scissors), a bot that uses missiles once item 4 lands, bot-vs-bot balance runs for the J-50.
4. **Guns and a short-range missile (FR-08, minimal).** Gun with lead-computing pipper, one IR missile with a simple seeker and envelope; hits and kills; Duel mode loop (fight → result → menu). Done when: a Duel can be won or lost on phone and desktop.
5. **G effects v2 (FR-04).** Grey-out → tunnel → blackout driven by sustained G with recovery time, breathing audio (Web Audio), reduced-motion setting already in the save.
6. **Touch polish.** Gyro aiming option (DeviceOrientation; iOS needs a permission tap), larger hit areas, one-handed layout. Then run the touch playtest for the gate.
7. **Performance pass.** Measure on real phones; add graphics tiers (`settings.quality` already exists in the save); port `e2e/perf-probe.mjs` from DataCenterMania.
8. **Settings screen.** Invert pitch, sensitivity, assist level, quality, reduced motion: the fields already exist in `SaveData.settings` but there is no UI yet.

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
