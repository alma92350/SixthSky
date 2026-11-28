# PRD — Working title "Sixth Sky": First-Person WWI Dogfight Game

Nov 28, 2026 · Status: Draft v0.2 (design pivot from the modern-jet draft v0.1) · The "Living version" link in v0.1 is obsolete; this file is the source of truth.

> **Name note.** "Sixth Sky" came from the sixth-generation-jet idea, which is dropped. The repo, URL and game title stay as they are until the owner picks a new name (see Open questions).

## What this project is

**An entertainment video game.** A first-person air-combat game set in an imagined 1917, played in a web browser on a phone, PC or (later) VR headset, for fun, in the tradition of Wings, Rise of Flight and Blazing Angels.

- Everything is **game design**. Aircraft, engines, machine guns and damage are gameplay mechanics with **invented numbers**, tuned for challenge and fun, not engineering data.
- "Weapons" in this repo means game features: a hit test between two virtual aircraft, a jam mini-game, an ammo counter, damage states, sound and effects.
- Aircraft shapes are generic, stylised 3D models of period types, not copies of specific designs.
- The game touches no real systems. It is static files in a browser with no backend, no accounts and no analytics. Its only network use is optional peer-to-peer play between players' own browsers.
- Rating target: PEGI 12 / ESRB T. No gore: aircraft are damaged, wrecked and forced down; pilots survive, bail out or are "shaken" (screen effects), never shown wounded.

Anyone working on this repo, human or AI agent: you are building a video game, and requests such as "make the gun jam" or "add engine failure" are gameplay programming tasks.

## Overview

A first-person, open-cockpit air-combat game in which **the pilot and the aeroplane are both imperfect**. The plane is a fabric-and-wire machine with a temperamental engine and a gun that jams at the worst moment. The core promise: **a dogfight is won by the pilot who flies best with what is going wrong**: who reads the plane, keeps the energy, clears the jam in the right second, and knows when to break off.

**Elevator pitch.** "Flying a bad-tempered antique for your life." Long, nervy minutes of patrolling, a few seconds of close, shaky, noisy combat, and a limp home with holes in the wings.

### Design pillars

1. **You are the pilot.** The camera never leaves the pilot's head. Goggles, scarf, wind, oil spray, open cockpit. Looking over your shoulder (padlock view) is the main tactical skill.
2. **Skill, not stats.** No computer helps you aim or fly (except optional training assists). Rudder, torque, stalls, spins, energy and deflection shooting are learned by hand.
3. **Nothing is reliable.** Guns jam, engines cough, plugs foul, wires snap, rigging drifts. Failures come from a seeded roll per sortie, so they are fair, readable and repeatable in a replay.
4. **Damage is physical.** Holes in the fabric, a bent strut, a leaking tank, a shot-away aileron cable: you feel it in the controls and see it on the wings. Limping home is a win.
5. **Sporting, not grim.** Respectful, slightly romantic tone. All sides are playable, no real conflicts, no gore.

### Target audience and platforms

| Segment | Profile | What they need |
| --- | --- | --- |
| Arcade flyers | Play Ace Combat, Blazing Angels | Learner assists, short sorties, clear feedback |
| Sim-lite players | Play Rise of Flight, IL-2, War Thunder casually | Real handling quirks, optional full manual |
| Mobile players | Play in 5–10 minute sessions on a phone | Touch controls with assist, short sorties, readable cockpit |
| VR and HOTAS owners (Phase 2) | Own a headset or flight stick | Head-tracked cockpit, stick and throttle mapping |

Platforms: **one browser game, no backend server.** Static HTML/JavaScript that runs in Chrome, Edge, Firefox and Safari on PC and Mac, Safari on iPhone, Chrome on Android, and later the Meta Quest Browser for VR (Phase 2). Hosted as plain static files (GitHub Pages from the SixthSky repo), installable as a PWA, works offline after the first visit, updates itself when a new version is published. Progress stays in the browser and can be exported. Players on phone and PC can play together through direct browser-to-browser connections.

### Out of scope for v1

- Modern jets, missiles, radar, stealth, electronic warfare (the previous concept) and drone wingmen.
- Ground combat, bombing campaigns, carrier or naval operations, large-scale 32-player battles.
- Voice commands, a global ladder, matchmaking with strangers, any server.

## Setting and aircraft

### Setting

An imagined 1917-style air war in a fictional world: air services with invented names and colour schemes (working names Blue, Red and Green; to be chosen), flying over a generic patchwork landscape of fields, hedges, rivers, villages and trenchless "front-line" country. No real nations, battles or people. Period flavour in voice, music, uniforms and aircraft markings, not history.

### Aircraft archetypes (fictional ratings 1–5, invented numbers)

| Archetype | Speed | Climb | Turn | Stability | Quirk |
| --- | --- | --- | --- | --- | --- |
| Rotary scout | 3 | 3 | 5 | 1 | Engine torque: turns fast one way, slowly the other; vicious snap-roll and spin; engine run by blip-cut, not throttle |
| Inline fighter | 5 | 3 | 3 | 4 | Fast and sturdy; heavier on the controls; a dive can shed fabric or wings if overspeed |
| Triplane | 2 | 5 | 4 | 3 | Climbs and turns on a sixpence, slow, weak dive limit |
| Pusher | 2 | 2 | 3 | 4 | Excellent forward view and forward gun; slow; vulnerable from behind |
| Two-seater | 3 | 2 | 2 | 5 | Pilot flies, a gunner (AI) covers the rear; the gunner can be hit or jam |

Aircraft stats are gameplay values, never claimed as real performance. Models are generic shapes. Real type names are not used in v1 (see Open questions).

### Balance principles

- Each archetype has one thing it does best and one thing that can kill its pilot. Balance comes from trade-offs, not equal stats.
- Phone and PC use identical aircraft numbers. Only input assists differ.
- Every strength has a counter: the turner is out-dived, the diver is out-turned, the climber is caught at its slow top speed.

## First-person cockpit experience

### Camera and view

- Open cockpit, first person only: goggles frame, windscreen, struts and wires, gun on the cowl, a few period instruments.
- **Padlock view** (hold a key or tap a button): the head swings to the other aircraft within neck limits. Free-look by dragging. The cockpit stays fixed to the airframe.
- Sun, haze, cloud shadows and glare are tactical (attack out of the sun).

### Instruments instead of a HUD

No helmet display, no radar, no target boxes. The cockpit shows only what a 1917 pilot had, and some of it lies:

| Instrument | Behaviour |
| --- | --- |
| Airspeed | A pitot-style gauge: lags, reads low in a dive |
| Altimeter | Slightly wrong; set it before takeoff |
| Tachometer / engine | RPM and oil pressure; needle drops before a failure |
| Compass | Swings in turns |
| Gun counter | Rounds left in the belt or drum |
| Fuel pressure | Hand pump must be worked; falling pressure cuts the engine |

Optional **training overlay** (on by default for Learner): horizon line, stall warning, a ghost marker for the other aircraft. It can be turned off per level.

### Body and G-forces

- Light G in the period (a hard pull is 3–4 G in game terms), with grey-out and breathing effects kept for hard turns and dives.
- Oil spray on goggles, wind roar, a rotary engine's bark, flapping fabric, wire hum that rises with speed.

### Controls by platform

| Platform | Flight | View | Gun and chores |
| --- | --- | --- | --- |
| Phone (touch) | Left-thumb stick (elevator and ailerons), rudder by tilt or two on-screen pedals, throttle slider; Learner assist by default | Drag right side to look; padlock button | Fire button; tap the jam icon to clear a stoppage |
| PC | Keyboard (W S A D, Q E rudder, Shift / Ctrl throttle), mouse optional | Mouse drag, hold V to padlock | F fire; R clear jam / change drum; P fuel pump |
| Gamepad / HOTAS | Stick and rudder axes, throttle | Right stick, padlock button | Triggers and face buttons |
| VR (Phase 2) | Hand-held stick and throttle | Head tracking | Real hand actions: pump, cock the gun, change a drum |

Flight assist levels (FR-13): **Learner** (rudder coordination, stall protection, forgiving spins), **Pilot** (full handling, some failures), **Veteran** (everything: torque, spins, all failures).

## Core systems

### Flight model

Deterministic 6DoF-lite model in TypeScript, run in a Web Worker, shared with tests and the multiplayer host:

- Lift and drag from angle of attack with a stall that drops a wing (inherited from the current flight model).
- **Engine and propeller:** torque and gyroscopic effect (strong on rotaries), slipstream over the tail, throttle response lag.
- **Rudder and yaw:** adverse yaw, coordinated turns, slip and skid ball; flying without rudder costs speed.
- **Spin:** a stalled aircraft can spin; recovery is a learned procedure (stick forward, opposite rudder).
- **Structural limit:** overspeed and over-G cause flutter, then loss of fabric or a wing. Hard to hit in Learner.
- **Wind and turbulence:** a steady wind plus gusts; ground effect on landing.
- **Airframe imperfections:** each aircraft has a seeded personality (slightly out-of-rig, pulls left, slow aileron, heavy elevator).

### Engine and chores

- Throttle (or blip-cut on rotaries), mixture or fuel-pressure pump, oil. Neglect causes coughs, then a cut.
- **Restart** is possible in the air while gliding if airspeed holds (windmilling), as a short mini-action.

### Weapons: unreliable by design

The aircraft carries one or two fixed machine guns firing through or past the propeller, and sometimes a flexible gun for a gunner. All numbers are invented.

| Mechanic | What the player experiences |
| --- | --- |
| Limited ammunition | A belt or drum, a few seconds of fire |
| Heat | Long bursts heat the gun, slowing it down and raising the jam chance |
| Jams | Seeded, cause-based: bad ammunition, heat, a twisted belt. A jam stops fire; clearing it is a short hand action (cock and clear, hit the receiver, change drum) that costs seconds and attention |
| Synchroniser fault | Rare; bullets hit your own propeller and damage it |
| Spread and drop | Short effective range, dispersion, and some drop: deflection shooting is a skill |
| Damage to target | Fabric holes, damaged controls, leaking fuel, engine hit, structural failure; no pilot injury shown |

### Damage and failures

Component-based damage, deterministic and seeded: wings and fabric, spars, control cables, engine, tank, wheels. Damage changes handling and is visible. A burning tank can be fought by diving or by abandoning the aircraft (bail-out is a safe, comic-free exit with a "grounded for the day" screen).

### AI pilots

The existing seeded bot is reused and reworked: it flies the **same** flight model and inputs, has a temperament and a skill level, suffers the **same** jams and failures, and decides when to break off. Easy bots forget to check their six; veterans use the sun and their energy.

### Engagement loop

```mermaid
flowchart LR
  P[Patrol] --> S[Spot a contact]
  S --> A[Approach and position]
  A --> F[Fire, jam, clear, fire]
  F --> D{Winner?}
  D -- no --> B[Break off or turn again]
  B --> A
  D -- yes --> H[Limp home and land]
```

Most fights are short and decided by position and energy before the first shot. Surviving and landing matters for scoring.

## Game modes, campaign and progression

### Modes

| Mode | Players | Length | Notes |
| --- | --- | --- | --- |
| Flying school | Solo | Self-paced | Takeoff, turns, rudder, stalls, spin recovery, landing, clearing a jam |
| **Camera-gun practice** | Solo or 1v1 | 3–6 min | The friendly training rule already built: keep the other aircraft in your sight cone for 6 cumulative seconds to win. No shooting, no damage |
| Duel | Solo or 1v1 | 3–8 min | Machine guns with jams and damage; first to force the other down or out wins |
| Patrol sortie | Solo | 8–15 min | Fly a route, meet contacts, fight or avoid, land |
| Squadron | 2v2 to 4v4 | 8–12 min | Peer-to-peer; bots fill slots (Phase 1 late or Phase 2) |

### Campaign: "A season over the lines"

12 missions across three air services, mixing patrols, escorts, interceptions and a few weather or night-fall flights. Mid-mission checkpoints on the ground only (landing). A late-game boss duel against a named rival ace (invented).

### Progression and monetization

- Pilot rank and level from flying time and results; unlocks are cosmetic: paint schemes, markings, scarves, goggles, trophies.
- Free to play, no ads, no tracking. Whether to offer optional cosmetic packs is an open question.

## Requirements

### Functional requirements

| ID | Requirement | Priority |
| --- | --- | --- |
| FR-01 | First-person open cockpit only; the camera never leaves the pilot's head | P0 |
| FR-02 | Padlock view and free-look with neck limits; cockpit fixed to the airframe | P0 |
| FR-03 | Diegetic instruments (no HUD), with period imperfections; optional training overlay | P0 |
| FR-04 | Light G effects: grey-out, breathing, goggle oil and wind effects; reduced-motion setting | P1 |
| FR-05 | Flight model with torque, rudder and yaw, stall, spin, structural limits and seeded airframe quirks | P0 |
| FR-06 | Engine system with fuel pressure, coughs, cuts and air restart | P1 |
| FR-07 | Unreliable machine guns: ammunition, heat, seeded jams, hand-clearing action, rare synchroniser fault | P0 |
| FR-08 | Component damage with visible and handling effects; no gore | P0 |
| FR-09 | Five aircraft archetypes with distinct handling | P0 |
| FR-10 | Modes at launch: Flying school, Camera-gun practice, Duel, Patrol sortie | P0 |
| FR-11 | Squadron mode 2v2 to 4v4 peer-to-peer | P1 |
| FR-12 | Campaign of 12 missions with ground checkpoints | P1 |
| FR-13 | Three assist levels: Learner, Pilot, Veteran | P0 |
| FR-14 | Cross-play between PC, phone and later Quest browsers via peer-to-peer invite codes or QR codes; host chooses touch-only or mixed lobbies | P0 |
| FR-15 | Same progress on every device by export/import of the save (no account) | P0 |
| FR-16 | Native-feeling VR in the Quest Browser through WebXR with hand-held stick and throttle | P2 (Phase 2) |
| FR-17 | Replay and "from the cockpit" clip saved in the browser; share through the browser's share sheet | P1 |
| FR-18 | The whole game runs in the browser from static files; no backend of any kind | P0 |
| FR-19 | Installable from the browser (Android and PC Chrome button, iPhone Add to Home Screen); fullscreen landscape | P0 |
| FR-20 | Offline play after first visit, with an automatic update check that never reloads mid-flight | P0 |
| FR-21 | Versioned local save with migrations; every old save loads in a new build | P0 |
| FR-22 | Save export and import (file, and QR code) with an export reminder | P0 |
| FR-23 | Seeded failures: the same seed gives the same jams and failures, enabling fair replays and bot-vs-bot balance runs | P0 |
| FR-24 | English and French at public beta; more languages later | P1 |

### Performance targets by platform

| Platform | Browser | Min hardware | Frame rate | Graphics |
| --- | --- | --- | --- | --- |
| PC / Mac | Current Chrome, Edge, Firefox, Safari | GTX 1660-class GPU / Apple M1 | 60 fps (up to 144) | WebGPU, WebGL2 fallback |
| Phone, high tier | Safari on iOS 26+, Chrome on Android | iPhone 13 / Snapdragon 8 Gen 1 | 60 fps | WebGPU or WebGL2 |
| Phone, low tier | Same | iPhone 11 / Snapdragon 778G | 30 fps, 720p dynamic | WebGL2 |
| Meta Quest 2, 3, 3S (Phase 2) | Meta Quest Browser (WebXR) | Snapdragon XR2 family | 72 fps minimum, 90 target | WebGL2, fixed foveation |

Load budget: first playable in under 20 MB and 10 seconds on 4G; the full game under 120 MB, cached for offline play. The 1917 look (fabric, wood, wire, open fields) is lighter to render than a modern jet scene.

### Non-functional requirements

- **Networking:** peer-to-peer WebRTC data channels; the host's simulation is authoritative at 30 Hz; playable up to 150 ms latency. No game server.
- **Offline first:** everything except multiplayer works with no connection after the first visit.
- **Battery and heat (phones):** a 10-minute sortie uses under 5% battery on high-tier phones; a frame-rate cap option and automatic quality drop when hot.
- **Accessibility:** remappable controls, colourblind-safe instruments and overlay, subtitles for all radio and voice, one-handed touch layout, motion-comfort settings.
- **Localization:** English and French first, then German, Spanish, Japanese, Simplified Chinese, Korean, Portuguese (BR).
- **Cheating:** no server checks are possible, so multiplayer is between friends and the host decides hits.
- **Privacy:** no accounts, no tracking, no analytics; nothing leaves the device except peer-to-peer game traffic.
- **Browser limits:** gyro aiming on iPhone needs a motion-sensor permission tap; textures respect Safari's memory limits; every storage access is guarded.

### Technology choices

The project reuses the proven setup of [DataCenterMania](https://github.com/alma92350/DataCenterMania) (build, tests, deployment, updates, saves) and [IronVanguard](https://github.com/alma92350/IronVanguard) (first-person three.js game with WebXR on Quest, touch controls, installable and offline).

| Area | Choice | Reused from |
| --- | --- | --- |
| Rendering | three.js (WebGL2 now, WebGPU where supported) | Both games |
| Language and build | TypeScript (strict) + Vite, `base: './'`, output to `dist/` | DataCenterMania |
| Flight physics | In-house deterministic model in TypeScript (`src/flight/`), pure and seeded; later in a Web Worker | Exists in the repo |
| Simulation | Pure, deterministic `src/sim/`: seeded RNG, AI pilots, duel rules, failures | Exists in the repo |
| Tests | Vitest unit and simulation tests; Playwright smoke test on desktop and a phone profile; performance probe | DataCenterMania |
| VR | three.js WebXR, Quest controllers | IronVanguard |
| Input | Touch stick and buttons, drag-to-look, Gamepad API, keyboard and mouse, device orientation | IronVanguard |
| Multiplayer | WebRTC data channels, paired by invite code or QR code | New |
| Audio | Web Audio API: engine, wire hum, wind, breathing, gun and jam sounds | Breathing exists in the repo |
| Install and offline | Web app manifest + service worker | Both games |
| Saves | Versioned JSON saves with migrations, guarded storage, export/import | DataCenterMania |
| Hosting and CI | GitHub Pages; GitHub Actions test, build and publish to `gh-pages` | DataCenterMania |
| Balance tooling | Headless bot-vs-bot simulation in Node sharing the game's TypeScript code | DataCenterMania |

### Deployment, versioning and auto-update

1. A push to `main` runs GitHub Actions: `npm ci`, `npm test`, `npm run build`, then publishes `dist/` to `gh-pages`.
2. Each build stamps a version and a build ID and publishes `version.json` next to the page.
3. The service worker serves the page network-first and assets cache-first, and never caches `version.json`.
4. The running game checks `version.json` at start and every few minutes, shows "Update ready", and reloads at the next menu, never during a flight.
5. Multiplayer compares build IDs at pairing; an older build is asked to update first.
6. A `beta` branch can deploy to a `/beta/` path for testers.

### Progress and saves in the browser

- Everything the player earns (pilot rank and level, unlocks, cosmetics, campaign progress, settings) is saved automatically after each flight. Large items such as replays go to IndexedDB.
- The save carries a `SAVE_VERSION` with migrations and tests. Any shape change bumps the version.
- **Export:** "Download save file" (JSON) and a QR code. **Import:** open a file or scan a code, never overwriting without confirmation.
- The game asks the browser for persistent storage, suggests installing, and reminds players to export.

### Multiplayer without a server

- The host shows an invite code or QR code; the friend sends back a reply code; the browsers then talk directly over WebRTC. No signaling server needed.
- One browser hosts the authoritative simulation; bots fill empty slots.
- On a local network no third-party service is needed; over the internet a free public STUN service finds addresses. Strict networks may need a user-configured relay.
- Limits: no matchmaking with strangers, no ladder, no anti-cheat. Multiplayer is for friends.

## Phased development plan

Every push deploys to GitHub Pages, so each stage ends with a playable public link and a gate.

| Stage | When | What | Gate |
| --- | --- | --- | --- |
| 1a. Foundations | Done | Vite + TypeScript + three.js, tests, deploy, updates, saves, padlock and head model, G effects, settings, bot, camera-gun duel | Live link, installs, offline, auto-updates |
| 1b. Period flight model | Next | Replace the jet model with a 1917 aircraft model: torque, rudder and yaw, spin, structural limit, seeded airframe quirks; cockpit and instruments replace the HUD; first archetype (rotary scout) | A new player can take off, turn, stall and recover, and land, on a phone with Learner assist |
| 1c. Guns and jams | Then | Machine gun with heat, ammunition, seeded jams and hand-clearing; hit and damage model; Duel mode against a period bot | A Duel can be won or lost with at least one jam in it, on phone and desktop |
| 1d. Failures and archetypes | Then | Engine and fuel chores, damage effects on handling, remaining four archetypes, Flying school | Every archetype is flyable and feels distinct in a playtest |
| 1e. Sorties and campaign | Then | Patrol sortie, campaign missions, ranks and unlocks, polish, localization | Public beta |
| 2. VR and Squadron | Later | Peer-to-peer squadron up to 4v4, WebXR in the Quest Browser with hand-held controls | Quest playtest |
| 3. Live content | Later | New air services, aircraft, seasons | — |

Ratings, store pages and wrappers come after the public beta.

## Success metrics, risks and open questions

### Success metrics

| Metric | Target | How it is measured without a server |
| --- | --- | --- |
| Reach | 50,000 players in the first 90 days after 1.0 | GitHub Pages traffic and itch.io statistics |
| Return rate | 40%+ of playtesters return within 7 days unprompted | Recruited playtest groups |
| Session length | Phone 10 min, PC 25 min | Opt-in "share my stats" file in playtests |
| Fairness | Jam and failure rates feel fair (under 15% "unfair" in surveys) | Playtest surveys |
| Balance | Each archetype pairing between 40% and 60% | Bot-vs-bot simulation on every build |
| Frame rate | 60 fps on high-tier phones and PC | Automated performance probe in CI |
| Load time | First playable under 10 s on 4G | Lighthouse in CI |
| Save safety | Zero lost saves across updates | Migration tests on every build |

### Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Period handling is frustrating on touch | High | Learner assist, rudder auto-coordination, stall protection, tuned in stage 1b playtests |
| Unreliable weapons feel unfair | High | Seeded and telegraphed failures (heat, cause icons), generous Learner settings, replays that show the cause |
| Browser performance on phones | High | Three graphics tiers, WebGL2 fallback, performance probe in CI |
| Peer-to-peer fails on strict networks | High | Local play, optional relay, clear connection diagnostics |
| No server: no matchmaking, anti-cheat or analytics | Medium | Position multiplayer as friends-only; strong AI; playtest-based metrics |
| Browser clears saved progress | Medium | Persistent storage request, install prompt, export reminders, QR transfer |
| An update breaks old saves | Medium | `SAVE_VERSION` with migrations and tests on every build |
| iOS limits: no WebXR, gyro permission, memory caps | Medium | VR is Quest-only; permission tap; texture budgets |
| Period setting reads as glorifying war | Low | Sporting tone, fictional air services, no gore, no real conflicts, pilots survive |
| Competition (Rise of Flight, IL-2, War Thunder) holds the audience | Medium | Differentiate on instant free browser play, phone-first controls, and the "everything is unreliable" identity |
| Existing jet-era code and docs confuse contributors | Low | HANDOFF lists what is reused and what is retired |

### Open questions

Decided on 2026-11-28:

- Browser-only HTML/JS game with no backend, deployed from the SixthSky repo to alma92350.github.io/SixthSky/.
- Installable, offline, auto-updating; progress in the browser with export/import.
- Free to play.
- **The setting is a WWI-style (1917) air war, not modern jets.** Modern aircraft, missiles, stealth and drones are removed from the design.
- Weapons are machine guns that are deliberately unreliable; the pilot's skill and the aircraft's imperfections are the core of the game.
- Camera-gun practice (hold the other aircraft in your sight for 6 cumulative seconds) stays as a friendly training mode.

Still open:

- [ ] **Game title:** keep "Sixth Sky" or rename? (Candidate directions: a name about canvas, wire and wind.)
- [ ] **Setting tone:** a war setting with fictional air services, or a friendly international flying-circus / air-tournament setting with the same aircraft and mechanics?
- [ ] Real period aircraft names, or only invented names for all archetypes?
- [ ] Colours and names of the three fictional air services.
- [ ] Cosmetic packs through signed unlock codes, or everything free with an optional donation link?
- [ ] Internet invites: strictly manual codes / QR, or also an optional third-party signaling service?
- [ ] Also publish on itch.io, and later wrap the web app for app stores?
