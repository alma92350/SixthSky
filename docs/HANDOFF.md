# Handoff: Sixth Sky development

Last updated: 2026-11-29, stage 1c started: sensors and stealth (on branch `claude/fervent-hamilton-dlsm56`), on top of PR #12 (`57efe55`, fictional names only), PR #11, PR #10 (flares, PR CI, PNG icons), PR #9 (`a20c381`, mouse aim, HUD modes, threat arrow, difficulty), PR #8 (`67e6350`, performance pass), PR #7 (`5c4d4d6`, settings and touch polish), PR #6 (G effects v2), PR #5 (`f426e18`, guns, missiles and the Duel loop), PR #4 (`8f804a1`, AI opponent), PR #3 (padlock view), PR #2 (flight model v2) and PR #1 (save/service-worker fixes). `main` deploys to GitHub Pages on every push.
Read this first, then `CLAUDE.md` (rules) and `docs/PRD.md` (design, requirement IDs FR-xx).

## 1. Where the project stands

- **Stage 1a (Foundations) is done.** Build, tests, deploy, auto-update, offline/install, versioned saves with export/import, and a first flyable cockpit scene all work.
- **Stage 1b has started.** Done: flight model v2 (full attitude, loops, angle of attack, stall, three assist levels, thrust vectoring, flight-path marker) the padlock view with a head separate from the airframe, plus free look (FR-02), a deterministic AI opponent (`src/sim/`), and a playable Duel: gun with a lead-computing pipper, a helmet-cued IR missile, hits and kills, and a result screen (fight → result → menu), and G effects v2: the pilot's body is simulated (strain, fatigue, G-LOC) for the player and the bot alike, with grey-out, tunnel vision, blackout, red-out and breathing / G-suit sound. A settings screen, pause (also on backgrounding), gyro tilt-to-fly, a left-handed touch layout, larger touch targets, mouse-aim flying for PC, HUD declutter modes, an off-screen threat arrow and four Duel difficulty levels are in. What remains for 1b (real-phone checks, the playtest) is in the backlog below.
- **Stage 1b development is feature-complete; its gate is still open** (frame rate on real phones, touch playtest). Gyro is confirmed on a real phone.
- **Stage 1c (vertical slice): all features in (0.3.0–0.6.0)**: radar missile, chaff and notching; drone wingmen with orders and datalink; peer-to-peer Duel; the Warden's cockpit. **Its gate is open**: fun score 4/5 from playtests, P2P connecting on 80%+ of home networks, a legal check of names and shapes, and the 1b real-phone checks. Details: section 5b.
- **VR mode started early (0.7.0, FR-16, owner request 2026-11-29)** in the WebXR browser build (not the native Quest app the PRD plans for Phase 2): `src/render/xr.ts`, `src/ui/xrpad.ts`. **Owner tested on a Quest 2 (2026-11-29): runs smoothly, cockpit text readable, no motion sickness, thumbstick flying feels great.** 0.8.0 adds grab-the-stick (owner idea) so the right hand alone can fly the fight.
- **Next up: a real-phone session**: gyro aiming is confirmed working on a real phone (owner, 2026-11-29; device not recorded). Still to do: measure frame rate on an iPhone 13 and a mid-range Android, try the touch layouts, then run the touch playtest for the gate. Chaff (FR-09) waits for radar missiles in stage 1c.
- **Stage 1b (Flight prototype), Mar–Jun 2027 in the PRD.** Its gate: a Duel against one AI jet runs at 60 fps in Safari on an iPhone 13 and Chrome on a mid-range Android, and a touch-control playtest scores 4 of 5.
- The game is **browser-only with no backend**, deployed from this repo to GitHub Pages: https://alma92350.github.io/SixthSky/
- GitHub Pages is enabled and the site deploys (owner confirmed on 2026-11-29). If the URL ever returns 404, check Settings → Pages → `gh-pages`, `/ (root)`.
- Reference projects by the same owner, whose patterns this repo copies: [DataCenterMania](https://github.com/alma92350/DataCenterMania) (build, tests, deploy, `version.json` updates, save migrations, playtest scripts) and [IronVanguard](https://github.com/alma92350/IronVanguard) (first-person three.js game with WebXR on Quest 2, touch and PC controls). Look there before inventing a new pattern.
- The PRD's living version (editable doc) is linked at the top of `docs/PRD.md`. The repo copy is a snapshot; if the owner changes the design, ask for a fresh export.

## 1b. Versions

Every pull request that reaches `main` bumps the minor version (`npm version minor --no-git-tag-version`) and adds a `CHANGELOG.md` entry; CI fails a PR that does not raise the version. The menu shows the running version, so the owner can check which features are deployed. Current: **0.10.0**.

## 2. Run it

```bash
npm install
npm run dev          # http://localhost:5173
npm test             # Vitest, 18 tests
npm run build        # tsc --noEmit + vite build → dist/ (includes version.json)
npm i --no-save playwright && CHROME_PATH=/usr/bin/google-chrome node e2e/smoke.mjs
                     # desktop + phone smoke test against `vite preview`; screenshots in e2e/screenshots/
node e2e/perf-probe.mjs "" 10   # frame times, draw calls, triangles, dynamic scale (desktop + phone profiles)
```

`npm test` and `npm run build` must pass before every push (CI runs both; a failure blocks the deploy).

## 3. Code map

| Path | What it does | Notes |
|---|---|---|
| `src/main.ts` | Glue: menu, settings screen (`openSettings` / `onSettingChange`), pause (`setPaused`, also on tab hide), Duel loop (fixed 120 Hz `stepDuel`, player command from `Controls`, bot from `Bot`), result screen and Duel stats, save/export/import wiring, install button, update watcher, service worker registration | Will need splitting into `src/game/` (session, modes) as features grow |
| `src/content/aircraft.ts` | Invented jet names and roles shown to the player (`PLAYER_JET`, `ENEMY_JET`) | The only place names live; never use real names |
| `src/flight/model.ts` | Pure point-mass with full attitude: state holds the flight-path vector `f` and lift vector `u` (not Euler angles), plus angle of attack `alpha`, stall flag, G. Stick commands load factor; roll spins `u` about `f`; nose is `alpha` off the path (`bodyBasis`). Assist levels: assisted (auto-trim + AoA limiter), standard (AoA limiter), manual (stalls). `WARDEN` and `RONIN` (thrust vectoring) are gameplay airframe constants | `makeState`, `attitude`, `pathAttitude` convert to/from angles. No sideslip, spin or terrain collision yet |
| `src/flight/head.ts` | Pure head model: yaw/pitch relative to the airframe, neck limits (`PILOT_NECK`), `updateHead` (padlock chase with a swing-rate limit, free look, spring back to centre), `anglesToward`, `directionInBody`, `lookDirection` | Head never feeds back into the flight state (tested). Padlock reports when the target is beyond the neck's reach |
| `src/flight/pilot.ts` | Pure pilot body (FR-04): `stepPilot` builds `strain` above the G tolerance (5 G, lower with `fatigue`) and drains it below; full strain = G-LOC (3 s unconscious, then 1.5 s of vision returning); separate negative-G red-out; `visionOf` → grey, tunnel, black, red, warning | Lives in `Fighter.body` and is stepped in `stepDuel`, which makes an unconscious pilot's stick go limp (player and bot alike) |
| `src/ui/audio.ts` | `CockpitAudio`: Web Audio breathing (faster and harder with G) and G-suit hiss, synthesised from noise; started on the Duel click; M mutes | Presentation only (uses `Math.random` for noise, never the simulation) |
| `src/ui/gyro.ts` | Tilt-to-fly: `tiltToStick` compares the gravity direction with the one captured at flight start (steering-wheel turn = roll, top edge toward you = pull), so it is independent of grip and of iOS/Android sign conventions; `GyroInput` reads `devicemotion`, asks iOS permission from the settings tap | Opt-in (Settings → Touch). Math is unit-tested; **owner confirmed it works on a real phone (2026-11-29)**. Sensitivity (`GYRO`) can still be tuned from playtest feedback |
| `src/sim/rng.ts` | Seeded RNG (mulberry32); state is one integer, so it snapshots | Never use `Math.random` in the simulation |
| `src/sim/gun.ts` | Gun: `gunSolution` (range, lead direction from relative velocity, aim error), `hitChance`, `pipperDirection` (where the target must sit on screen for hits) | Gameplay numbers in `GUN` |
| `src/sim/missile.ts` | Short-range IR missile: `seekerSees` (helmet-cued lock within an off-boresight limit), `launchMissile`, `stepMissile` (boost, drag, proportional navigation, G limit, proximity fuze). A hit does 70 damage | Gameplay numbers in `MISSILE`. No flares yet |
| `src/sim/flare.ts` | Flares (FR-09): `releaseFlare`, `stepFlare` (falls, burns 3 s), `decoyChance` (higher far out and from the beam, lower up the tailpipe; halves with each flare the same seeker has already seen). The roll happens in `stepDuel` on the seeded RNG | Holding flares beats about 55–60% of 1.5–2.2 km rear shots; one flare far less. Chaff waits for radar missiles |
| `src/sim/sensors.ts` | Sensors and stealth (FR-05): `SensorProfile` (RCS by aspect, radar and IRST ranges), `WARDEN_SENSORS` / `RONIN_SENSORS`, `updateTrack` (gradual quality, estimate with shrinking error, memory when lost), `radarWarning`, `trackLevel`, `perfectTrack` (tests) | Gameplay numbers; tune by playtest |
| `src/sim/fighter.ts` | `Fighter` (flight state, health, ammo, missiles, seeker lock), `Command` (stick, gun, missile, helmet cue), `PilotContext` (incoming missiles), `Pilot` interface | The bot, scripted test pilots and later remote players all implement `Pilot` |
| `src/sim/bot.ts` | AI pilot: modes recover / evade / defend / pursue / lag / lead, chosen every `reaction` s from the geometry; steering = roll into the lift plane + G feed-forward + correction; closure-rate throttle; gun inside a cone; missile with a lock from behind the target's wing line; missile defence = run, then break about 1.3 s before impact (`evadePlan`); manages its own G (eases off before blackout) and starts pull-outs from the height a sustainable-G pull-out needs (`pullOutHeight`) | Same inputs as a player. All state in `memory`, randomness from its own seeded `Rng` |
| `src/sim/duel.ts` | `createDuel` / `stepDuel`: the whole fight per fixed step (seeker locks, launches, guns, missiles, kills, `events`, `result`); `runDuel` headless; `pilotContext`; `straightFlier`; `DUEL_STARTS` | The game loop in `main.ts` uses the same `stepDuel`, so tests cover what the player plays |
| `src/render/world.ts` | three.js `WebGLRenderer`; `setBogey` places the AI jet from its flight state; `setMissiles` (mesh pool), `explode`, `dirOnScreen` (pipper); islands and clouds are batched into 3 merged meshes; `setQuality` / `setRenderScale` set the pixel ratio; `stats()` for the probe; scene graph is `airframe` (follows the jet; cockpit meshes live here) > `head` (turned by `setHead`) > camera; `pathOnScreen` gives the flight-path marker, `bogeyDirection` feeds padlock; sea that follows the player, seeded islands and clouds, cockpit meshes parented to the camera, one orbiting "bogey" (scenery only) | Generic tailless delta shape, deliberately not a copy of a real jet |
| `tests/launch-zone.test.ts` | Calibrates the HUD launch zone against the real radar missile | Re-run after any missile tuning |
| `src/render/xr.ts`, `src/ui/xrpad.ts` | VR mode: headset session, VR helmet display, target marker, controller mapping | FR-16; see stage 1c item 7 |
| `e2e/vr.mjs` | Playwright + IWER (emulated Quest 2): enters VR, checks throttle, roll, radar and gun from the controllers, leaves VR | `IWER_JS` can point at another copy of `iwer.min.js` |
| `src/render/cockpit.ts`, `src/ui/situation.ts` | The Warden's cockpit and its large display; the heading-up tactical picture maths | Generic design; see stage 1c item 5 |
| `src/render/governor.ts` | `FrameGovernor`: dynamic resolution. Lowers the render scale (down to 0.6) when 2 s of frames average over 125% of the 60 fps budget, raises it after 6 s of headroom; if a drop brings no 10% gain (30 fps-capped phones) it undoes it and freezes | Pure, unit-tested |
| `src/ui/hud.ts` | DOM HUD over the canvas, driven by one `HudFrame` per frame: speed (kt), altitude (ft), heading, G, throttle, angle of attack, assist level, HP, gun rounds, missiles and LOCK, gun pipper, MISSILE warning, hit flashes, STALL / G-LOC RISK warning, PADLOCK label, vision from the pilot body (grey wash, tunnel, `#blackout` with a G-LOC label), moving flight-path marker, bogey box with range (nm), G vignette via CSS variables | Units are hard-coded imperial for now |
| `src/ui/input.ts` | `Controls`: keyboard, Gamepad API, touch stick (left 45% of the screen) and throttle slider; response curve and sensitivity. Weapons: hold F / FIRE / gamepad A = gun, R / MSL / gamepad B = missile. View: hold Space / tap the LOCK button / hold R3 = padlock; drag the mouse or a finger on the free screen area (`#look`) or use the right stick to look around | Drag down = pull, like a real stick |
| `src/ui/install.ts` | `beforeinstallprompt` capture, standalone and iOS detection | |
| `src/ui/updater.ts` | Polls `version.json` (start, every 10 min, on tab return), shows "Update ready"; reload only when not flying | |
| `src/core/save.ts` | `SaveData`, `SAVE_VERSION = 5` (v2 added `stats.duelsWon` / `duelsLost`; v3 added `settings.sound`, `gyro`, `touchLayout`; v4 added `settings.mouseAim`, `hudMode`, `difficulty`; v5 renamed unlock ids to the fictional names), migrations table, `normalize` (now type- and enum-checks every field, so junk imports fall back to defaults), export/import with a tag, `SaveStore`, export reminder | **Any shape change: bump `SAVE_VERSION`, add a migration and a test** |
| `src/core/storage.ts` | Guarded localStorage access, persistent-storage request | Never call `localStorage` directly elsewhere |
| `src/core/version.ts` | `APP_VERSION` / `APP_BUILD` (injected by Vite `define`) and `checkForUpdate` | |
| `vite.config.ts` | `base: './'`, emits `version.json` with version + build stamp, Vitest config | |
| `public/sw.js` | Service worker: network-first page, cache-first assets, never caches `version.json` | Cache name `sixthsky-v1` is static (same as DataCenterMania); hashed asset names make that safe |
| `public/manifest.webmanifest`, `public/icon*.png`, `public/apple-touch-icon.png`, `public/icon.svg` | PWA manifest (fullscreen, landscape) with PNG icons (192, 512, maskable 512) and the 180 px iOS home-screen icon, rendered from `icon.svg` | Re-render with Playwright if the SVG changes |
| `.github/workflows/ci.yml` | On pull requests to `main`: `npm ci`, `npm test`, `npm run build` (no publish) | Added after PRs #1–#9 were merged untested by CI |
| `.github/workflows/deploy.yml` | On push to `main`: `npm ci`, `npm test`, `npm run build`, force-push `dist/` to `gh-pages` | |
| `e2e/perf-probe.mjs` | Playwright: flies the build on desktop and phone profiles, reports median / p95 frame time, draw calls, triangles, pixel ratio and dynamic scale (via the read-only `window.__sixthskyStats`); fails above 60 draw calls | Frame times in a headless container are emulated (SwiftShader) and only useful to compare builds; draw calls are exact |
| `e2e/p2p.mjs` | Playwright: two windows pair by copying codes, the guest's controls reach the host's sim, both sense each other, leaving ends both | Runs both windows in one Chromium with mDNS hiding off (local addresses, no STUN) |
| `src/net/protocol.ts`, `src/net/peer.ts` | Peer-to-peer Duel: messages and snapshots, pairing codes, the WebRTC data channel | Host-authoritative; see stage 1c item 4 |
| `e2e/smoke.mjs` | Playwright: menu → fly → back, on desktop and phone profiles; checks HUD, save, page errors | Playwright is not a dependency; install with `--no-save` |

## 4. Rules that matter (from `CLAUDE.md` and the PRD)

- No server, accounts or analytics, ever. Multiplayer (later) is peer-to-peer WebRTC with invite or QR codes.
- Simulation code stays pure and deterministic (no DOM, no `Math.random`): it must run in a Worker, in tests, in bot-vs-bot balance simulations and on the multiplayer host.
- First-person only in combat: the camera never leaves the pilot's head (FR-01).
- **No real aircraft names** (owner decision, 2026-11-29): invented names only, from `src/content/aircraft.ts` (Warden = player, Ronin = Duel AI, Monolith, Harrow, Warden-N). Shapes stay generic, numbers are gameplay values.
- Phones are first-class: test touch at every step, and keep performance in mind (target 60 fps on an iPhone 13).

## 5. Next tasks: stage 1b backlog (in suggested order)

Each item lists its PRD requirement and a done-when check.

1. ~~Padlock view (FR-02)~~ **Done.** Hold Space / LOCK button / R3; the head swings to the bogey and stops at the neck limits.
2. ~~Separate head from airframe~~ **Done.** Free look by mouse drag, touch drag or right stick, with spring-back to centre.
3. ~~Flight model v2~~ **Done.** Remaining from it: sideslip/rudder, spins in manual mode, a sustained-G energy tuning pass with real playtests, mouse-aim instructor mode.
4. ~~AI opponent for the Duel~~ **Done.** Bot-vs-bot runs replay exactly from their seeds, and the bot wins guns duels against a straight flier from every tested seed. Later: smarter energy tactics (vertical moves, extending), skill levels exposed in a menu, missile defence once missiles exist.
5. ~~Guns and a short-range missile, Duel loop~~ **Done.** A Duel can be lost on desktop and phone (smoke test: shot down or crashed → result → menu, loss saved). Winning in the browser takes flying skill, so the win path is covered by the headless tests (bot as the shooter) but not by a browser test yet. Later: flares/chaff (FR-09), tracers and sound, a short kill-cam.
6. ~~G effects v2 (FR-04)~~ **Done.** At a fresh pilot's numbers, 9 G gives about 3.4 s to the G-LOC RISK warning and about 4.4 s to blackout (browser check); 7 G for 4 s only greys the picture. Head sags under G and shakes a little above 6 G and at the stall (off with reduced motion). Later: onset-rate effects, an anti-G straining input, sound settings once the settings screen exists.
7. ~~Touch polish~~ **Mostly done:** gyro tilt-to-fly (opt-in), left-handed mirrored layout, larger buttons (FIRE 96 px, others 72 px), pause instead of ending the flight when the phone backgrounds the tab. Gyro confirmed working on a real phone by the owner (2026-11-29). **Still to do on real phones:** tune gyro sensitivity if playtesters ask, then run the touch playtest for the gate. A true one-handed layout is not built.
8. ~~Performance pass~~ **Done here, needs real phones.** Scenery batched: draw calls 112–127 → 12. Dynamic resolution governor. Graphics quality caps the pixel ratio (1×/1.5×/2×) and Low also drops antialiasing (from the next start). `e2e/perf-probe.mjs` added (draw-call budget 60). **To do on real phones:** measure frame time on an iPhone 13 and a mid-range Android against the 60 fps gate; tune `DEFAULT_GOVERNOR` if needed; code-split three.js if load time is an issue.
9. ~~Settings screen~~ **Done.** Menu and pause → Settings: assist level, stick sensitivity, invert pitch, graphics quality (caps the render resolution: 1×, 1.5×, 2×), reduced motion, sound, and on touch screens gyro and layout. Changes apply at once and are saved.
10. ~~PRD stage 1b extras~~ **Mostly done:** mouse-aim instructor mode for PC (Settings; mouse moves a world-fixed aim point, left click gun, right click missile, Alt free look, keys override), HUD declutter modes Full / Combat / Minimal (H or Settings), off-screen arrow toward the threat, head push-down under G. Also added at the owner's request: **Duel difficulty** (Trainee, Rookie default, Veteran, Ace; Settings, shown on the Duel button), which only changes the bot's skill. Not done: target selection (needs several bogeys), head lean into turns.

## 5b. Stage 1c backlog: vertical slice (PRD: Jul–Dec 2027)

PRD scope: Warden vs Ronin, sensors and stealth, weapons, first drone orders, peer-to-peer Duel by invite code / QR code, final-quality cockpit for one jet. Gate: fun score 4 of 5; P2P connects on 80%+ of test home networks; legal check that names and shapes do not resemble real aircraft.

1. ~~Sensors and stealth (FR-05)~~ **Done:** `src/sim/sensors.ts`. Gradual tracks (none / suspected / tracked / weapons quality) from radar (aspect-dependent RCS, range ∝ RCS^¼), IRST (heat: afterburner, tail aspect), eyes/DAS (5 km all round) and passive RF (hears a radar pointed at you: bearing only, caps at "suspected", drives the SPIKE warning). Each `Fighter` has `sensors`, `radarOn`, `track`; `stepDuel` updates tracks on the seeded RNG. The bot acts on its own track (searches with radar when it has none, never fires blind, goes radar-silent once it holds you close). The player: radar toggle (V / RDR / gamepad X), target box only with a track, dashed uncertainty circle for a vague contact, SUSP/TRK/WPN readout, SPIKE warning; padlock needs a track. The Duel now starts 20 km apart. Numbers (Warden sees the Ronin nose-on at ~22 km, the Ronin sees the Warden at ~13 km) need playtesting.
2. ~~Medium-range radar missile, chaff, notching~~ **Done (0.3.0):** `MRM` in `src/sim/missile.ts` (kind `'radar'`: launch needs radar on + weapons track; mid-course on datalink while the shooter's radar holds the target, inertial otherwise; active seeker within 7 km; a notch gets one 30% roll per missile); chaff in `src/sim/flare.ts` (`CHAFF`, released with each flare, only against an active seeker, much better while notching, halving per bundle). Bot fires MRMs BVR and defends by notching + chaff. Measured: straight flier 40/40 hit; bot with countermeasures 25/40; bot without chaff 38/40. Not done: an Rmax/no-escape-zone graphic (the HUD shows range and `MRM RNG` only).
3. ~~First drone wingmen (FR-07)~~ **Done (0.4.0):** `src/sim/drone.ts` (`droneCommand`, stateless, runs inside `stepDuel`) + entity-based `src/sim/duel.ts` (`Duel.drones`, `orders`, `entity(id)`, `enemiesOf`, missiles/guns aim at ids like `a1`; `createDuel(..., { dronesA: 2 })`). Orders: attack, screen (engages within 8 km of the leader), scout (≥12 km ahead, radar on, doesn't turn back), decoy, rejoin; weapons free/hold. Datalink: a drone's track on the enemy jet replaces its leader's when better (×0.95, `by.datalink`). The bot keeps tracks on every enemy aircraft and picks its target (`chooseTarget`, sticky). Drones: `DRONE_AIRFRAME`, `DRONE_SENSORS`, 60 HP, 2 IR missiles, gun; unmanned (no G-LOC). Only the player's side has drones for now; the enemy side gets them when target selection exists for the player.
4. ~~Peer-to-peer Duel (FR-14)~~ **Done (0.5.0):** `src/net/protocol.ts` (messages, snapshots, `packCode`/`unpackCode`: deflate + base64url of the trimmed SDP, ~510 chars) and `src/net/peer.ts` (`PeerLink`: one reliable data channel, offer/answer by hand, public STUN only for address discovery, 3 s ICE gathering). `main.ts` has `mode` ('ai' | 'host' | 'guest') and `my`/`op` sides: the host steps `stepDuel` with the guest's latest command and sends snapshots (with every event since the last one) at 30 Hz; the guest sends its command at 30 Hz and applies snapshots; the build ID must match. Menu → Duel a friend: invite/reply codes, QR images (`qrcode-generator`), camera scan via `BarcodeDetector` where available. `e2e/p2p.mjs` pairs two windows and checks the whole flow. **Not done:** guest-side prediction (the guest sees its own jet with a round-trip of delay; fine on LAN, noticeable above ~100 ms), TURN relay for strict networks, drones in friend duels, the 80% home-network connection test for the gate.
5. ~~Final-quality cockpit for the Warden~~ **Done (0.6.0):** `src/render/cockpit.ts` (`Cockpit`: glare shield, panel, tub, consoles, canopy bow and hoop, headrest, moving stick and throttle; a large display as a 768x240 canvas texture redrawn ~7 times a second with tactical situation / stores / flight pages) fed by `main.ts` each frame; the tactical picture maths is pure (`src/ui/situation.ts`, tested). Generic shapes. Next steps for art: real modelled assets (glTF), lighting, cockpit textures.
6. Ask the owner to run the 1b real-phone checks (frame rate, touch playtest) alongside.
7. **VR mode (FR-16), early, done in 0.7.0:** `XrView` (`src/render/xr.ts`) starts an `immersive-vr` session on `renderer.xr` with a `local` reference space (origin = the pilot's eye), fixed foveation, 0.8 framebuffer scale on low quality; the headset pose drives the camera under the `head` group (kept centred in VR: no padlock, shake or sag). Its own HUD: a canvas panel fixed in the cockpit, a target sprite and gun pipper at 400 m (constant angular size, drawn over everything), and a fade sphere on the camera for grey-out / blackout. `XrPadReader` (`src/ui/xrpad.ts`, pure, tested) maps the `xr-standard` controllers; `Controls.xr` feeds them into the normal input. The game loop now runs on `renderer.setAnimationLoop` (needed inside a session). `e2e/vr.mjs` drives a session with Meta's IWER emulator (`iwer` dev dependency). **0.8.0, grab the stick:** holding the right grip flies by the controller's tilt relative to its angle at the grab (`grabDeflection`, orientation from the grip space in the reference space); the right thumbstick is then throttle plus a left/right flick selector for drone orders; right-hand countermeasures moved to the thumbstick click. **0.9.0:** a long press of right B (`LONG_PRESS_S` 0.5 s) switches the radar; a tap launches the radar missile on release. **Not done:** controller models, a VR menu (the menu is still the 2D page; pairing for a friend's duel happens before entering VR), a comfort horizon line.

## 5c. Stage 2 backlog (PRD stage 1d "Alpha"), started 2026-11-29 at the owner's request

Scope from the PRD: all 4 hero jets, drone families, Skirmish and Squadron Clash with bots, Academy, first campaign arc, save QR transfer. Shipped as parts, one PR each:

1. ~~Enemy drones + radar missile launch zone~~ **Done (0.10.0):** `createDuel(..., { dronesB })` gives side b its own drones (`b1`, `b2`; ENEMY_DRONES by difficulty in `main.ts`; named Shrike in `src/content/aircraft.ts`). Drones on both sides track every enemy, go for their leader's target and share it by datalink (`src/sim/duel.ts`, `src/sim/drone.ts`). The player's target is `duel[my].targetId` (best track, sticky): `main.ts` uses `tgt` for the box, pipper, health and zone. `launchZone()` in `src/sim/missile.ts` (Rmax / NEZ by closing speed and own speed), calibrated against the real missile in `tests/launch-zone.test.ts`; HUD bar `#hud-zone`. Not done: a key to cycle targets by hand; the bot does not yet give its drones orders (they stay on screen + weapons free).
2. Skirmish mode: you and your drones against a bot squadron (2–3 jets with drones), offline. Needs more than one enemy jet in the sim.
3. Academy: short guided lessons (flight, padlock, BVR and the launch zone, missile defence, drone orders).
4. More hero jets to fly (Monolith, Harrow) with their own numbers and sensors.
5. Save transfer by QR code (FR-24).
6. First campaign arc (8 missions).

## 6. Known issues and gaps

- **Bundle size:** about 514 kB (134 kB gzipped), mostly three.js. The size warning is raised to 1,500 kB in `vite.config.ts`; revisit with code splitting when content grows.
- **Renderer:** `WebGLRenderer` for now. The PRD targets the three.js WebGPU renderer with WebGL2 fallback; switch once visuals need it and test on iOS 26 Safari.
- **Padlock limits:** the neck reaches about 126° to each side and cannot look straight behind, so a threat at your six shows "TARGET OUT OF VIEW"; there is no off-screen arrow yet. Only one bogey exists, so there is no target selection ("nearest threat" once there are several). Free look springs back at once on release. No head lean under G yet (PRD).
- **Duel:** the AI Ronin spawns 7 km ahead, head-on, and fights with gun and missiles. No collision between jets. When the fight ends, the dead jet and its killer freeze (a surviving player keeps flying) for 1.5 s of fireball, then the result screen shows.
- **Missiles and flares:** flares (C / FLR / gamepad Y) can pull an IR missile off; the bot uses them too (not the Trainee). Running away still defeats long shots. The bot still only fires from behind the player's wing line; the player can fire from any aspect. No chaff (no radar missiles yet). Gameplay numbers in `MISSILE` need playtesting.
- **Sound:** only breathing and the G-suit so far (on/off in Settings or M, saved). **No tracers, muzzle flash or weapon sound** yet; hits show as a flash on the target box (scored) or a red vignette pulse (taken).
- **Bot fights:** with missiles and G limits, bot-vs-bot runs from the head-on start (Warden vs Ronin) end decisively in about 24 of 30 seeds within 150 s, but the Warden side wins about 18 to 6: not tuned for balance yet (stage 1e). No crashes and no bot G-LOC in 30 fights; lowest altitude about 860 m. Lowest altitude seen across 30 three-minute fights: about 500 m (recovery mode keeps them out of the sea).
- **Flight model:** no sideslip, spin or terrain collision (only sea level). Crash = altitude ≤ 0. Stall in manual mode is a "mush" (lift collapses, nose pushed back down) rather than a violent departure; tune by playtest. Assist level is switched with keys 1/2/3 until the settings screen exists (default Assisted, stored in the save, no format change).
- **Desktop mouse:** no mouse flying yet (keyboard and gamepad only).
- **HUD text:** English only; the PRD wants English + French at the public beta (DataCenterMania has an i18n module to copy).
- **Save storage:** localStorage for now. Move replays and large data to IndexedDB when they arrive (PRD: Progress and saves).
- **Save protection:** a save from a newer build is never overwritten (writes refused, menu warning); a corrupt save is backed up to `sixthsky.save.backup`. A future `/beta/` deploy shares the same origin and key, so consider a separate key for it.
- **Service worker:** only OK responses are cached; hashed `assets/` are cache-first, everything else network-first. Old hashed assets are never pruned from `sixthsky-v1`.
- **Open items from the code review (not fixed yet):**
  - XP keeps accruing while the "crashed" overlay is up.
  - `user-scalable=no` in `index.html` is an accessibility problem.
  - Tests cover the flight model, head and saves but not `input.ts`, the HUD or the service worker.
- **Export reminder:** after 3 flights and 14 days without an export; QR-code transfer (FR-24) is not built yet.

## 7. Open decisions (ask the owner, do not decide alone)

From the PRD's Open questions: cosmetic packs via signed unlock codes vs everything free; manual codes/QR only vs an optional third-party signaling service for internet invites; order of future factions; publishing on itch.io and app-store wrappers. (Decided 2026-11-29: fictional aircraft names only.)

## 8. Working notes (how this was run)

- **PR CI:** `ci.yml` now runs tests and the build on every pull request; `deploy.yml` still publishes on pushes to `main`.
- **Branch workflow in the cloud sessions:** work on `claude/fervent-hamilton-dlsm56`; PRs are squash-merged, so the next session should run `git fetch && git merge origin/main` on the branch (a force-push was blocked in that environment) and push normally.
- **Smoke test in the cloud container:** Chromium is preinstalled; run `NODE_PATH=$(npm root -g) CHROME_PATH=/opt/pw-browsers/chromium node e2e/smoke.mjs "" <screenshot-dir>` after `npm run build`. It checks the menu, HUD, padlock label, free look, save banking and page errors on desktop and phone profiles.
- Quick numeric checks of the flight model: write a small script and run it with `npx vite-node` (it imports the TypeScript directly).
- Nothing has been tried on a real phone yet. That is the main unknown for the stage 1b gate.

## 9. How to hand off again

Update this file at the end of each work session: bump the date and commit hash, move finished backlog items into "Where the project stands", and add new known issues. Keep the PRD in sync if design decisions change.
