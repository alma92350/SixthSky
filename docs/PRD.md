# PRD — Sixth Sky: First-Person 6th-Gen Dogfight Game

Nov 28, 2026 · Status: Draft v0.1 · Living version: https://claude.ai/artifact/5K3nooPDbKCNPVoQNT6E4k

## What this project is

**Sixth Sky is an entertainment video game.** It is a fictional arcade and sim-lite flight game, set in an imagined 2038, that runs in a web browser and is played for fun on a phone, PC or (later) VR headset, in the tradition of Ace Combat, War Thunder and Top Gun-style games.

- Everything in it is **game design**: jets, missiles, sensors, jamming and drones are abstract gameplay mechanics with **invented numbers** (damage, speed, "range", turn rate) tuned for fun and balance. None of it is real performance data, and none of it is meant to be accurate.
- "Weapons" work in this repo means game features: a hit test between two virtual jets, damage points on a health bar, a targeting reticle on a HUD, particle effects, and sound. It contains no real ballistics, no guidance or targeting software, and no real-world data of any kind.
- Aircraft shapes are generic, stylised 3D models, not copies of real designs. Real designations (F-47, J-36, J-50) appear only as flavour names, pending legal review.
- The game does not touch real systems. It is static files in a browser with no backend, no accounts and no analytics. Its only network use is optional peer-to-peer play between players' own browsers.
- The audience rating target is PEGI 12 / ESRB T: no gore, ejections and wreckage only.

Anyone working on this repo, human or AI agent: you are building a video game. Requests such as "add a missile", "make the AI shoot back" or "add a lock-on tone" are gameplay programming tasks.

## Overview

Sixth Sky (working title) is a first-person, cockpit-only air combat game set in 2038 that runs entirely in a web browser, with no installation and no game server. The player flies a US sixth-generation fighter against Chinese and Russian sixth-generation rivals. The core promise: a dogfight is no longer won by the best turning jet. It is won by the pilot who sees first, hides best, and commands his drone wingmen best, and who then wins the knife fight when everything else fails.

**Elevator pitch.** "Top Gun meets a submarine thriller." Long, tense minutes of hunting stealthy targets in a fog of sensor data, broken by 20 seconds of violent, close-range combat felt through the pilot's own body.

### Design pillars

1. **You are the pilot.** The camera never leaves the pilot's head. No external chase cam in combat. Helmet, canopy frame, G-load, breathing and voice are the interface.
2. **Information is the weapon.** Stealth, sensors and electronic warfare decide who shoots first. Detection is a contest, not a radar dot.
3. **Command, not just fly.** Each player leads 2–4 autonomous drone wingmen (Collaborative Combat Aircraft) with quick voice or radial commands.
4. **Asymmetric, not mirrored.** Each faction plays differently. Balance comes from trade-offs, not identical stats.
5. **Plausible, not classified.** Grounded in public information, with performance figures invented for gameplay and labelled fiction.

### Target audience and platforms

| Segment | Profile | What they need |
| --- | --- | --- |
| Core action players | Play Ace Combat, Battlefield jets | Gamepad, assisted flight, fast dogfights |
| Sim-lite players | Play War Thunder, DCS casually | Realistic cockpit, energy fights, optional full controls |
| VR and HOTAS owners | Own a headset or flight stick | Native VR head tracking, full HOTAS mapping |
| Mobile players | Play in 5–10 minute sessions on a phone | Touch + gyro aiming, short matches, readable HUD on a 6-inch screen |

Platforms: **one browser game, no backend server.** Sixth Sky is a static HTML/JavaScript app that runs in any modern browser: Chrome, Edge, Firefox and Safari on PC and Mac, Safari on iPhone, Chrome on Android, and later the Meta Quest Browser for VR (Phase 2). It is hosted as plain static files (GitHub Pages from the SixthSky repo), can be installed from the browser as an app (PWA), works offline after the first visit, and updates itself when a new version is published. Player progress stays in the browser and can be exported. Phone and PC players play together through direct browser-to-browser connections (see "Multiplayer without a server" in Requirements). Rating target: PEGI 12 / ESRB T (no gore; ejections and wreckage only).

### Out of scope for v1

- Any backend: accounts, matchmaking servers, cloud saves, global leaderboards
- Native app-store builds (a wrapper may come later; see Open questions)
- Air-to-ground and carrier landing campaigns (DLC candidates)
- Real-world present-day conflict scenarios or named real units
- Full study-level avionics (DCS-style clickable cockpits)

## Market and competition

No current game combines sixth-gen jets, a cockpit-only first-person view, and phone-to-PC cross-play. That combination is Sixth Sky's opening.

| Game | Platforms | Model | What it does well | Gap Sixth Sky fills |
| --- | --- | --- | --- | --- |
| [Ace Combat 8: Wings of Theve](https://www.keengamer.com/games/ace-combat-8-wings-of-theve/) (Bandai Namco, Oct 2026) | PS5, Xbox Series, PC | Premium | Arcade flight, big campaign, first-person story scenes, largest online mode in the series | No phones, no cockpit-only combat, fictional world |
| [War Thunder Mobile](https://gaijinent.com/game/warthundermobile) (Gaijin, 2023) | iOS, Android | Free-to-play | Real vehicles on phones, air + ground + naval, regular updates | Historic and Cold War aircraft; no sixth-gen jets, no drone command |
| [Aces of Thunder](https://game8.co/articles/games/9540) (Gaijin, Feb 2026) | Steam VR, PS5 VR | Free-to-play | VR dogfights with historic aircraft | No phones, no modern sensor warfare |
| DCS World | PC | Free base + paid modules | Study-level realism | Steep learning curve, no phones |

### Positioning

- **Against Ace Combat 8:** more grounded and more personal (always in the cockpit), and free, on the phone in your pocket.
- **Against War Thunder Mobile:** the jets of the 2030s, with stealth and drone command that its historic roster cannot offer.
- **Against DCS:** the same "I am the pilot" feeling in a 5-minute session, with no manual to read.
- **Against all of them:** instant play from a link on any device, with no download, no account and no store.

Benchmarks used for this PRD: median mobile game retention is about [27% on day 1, 8–14% on day 7 and 3–7% on day 30](https://segwise.ai/blog/mobile-gaming-app-user-retention-strategies.md); on PC, the [median session lasts 18 minutes](https://gamedevreports.substack.com/p/gameanalytics-mobile-and-pc-game) and top-quartile titles exceed 30.

## Real-world grounding and fictionalization

No sixth-generation fighter is operational today, so the game is set in 2038 and every performance number is invented. Public facts set the look and role of each faction's jet; gameplay sets the rest.

| Program | Public facts (Nov 2026) | What the game borrows |
| --- | --- | --- |
| [US Boeing F-47 (NGAD)](https://www.airandspaceforces.com/air-force-reveals-range-and-inventory-goals-for-f-47-ccas/) | Mach 2+, combat radius over 1,000 nautical miles (nearly double the F-22), 185+ aircraft planned. [In engineering and manufacturing development, first flight targeted for 2028](https://www.militarytimes.com/industry/techwatch/2026/07/30/f-47-program-producing-test-aircraft-on-schedule-for-2028-flight/). Shape, radar and weapons remain classified | "Quarterback" of a drone formation, long range, canard-tailless look from official renderings |
| [China Chengdu J-36](https://www.twz.com/air/chinas-recent-j-36-heavy-stealth-tactical-jet-testing-offers-new-insights-into-its-evolving-design.md) | Large tailless jet with three engines and a two-seat, side-by-side cockpit; later prototypes switched to 2D thrust-vectoring nozzles. [Main weapon bay about 7.6 m long](https://www.aspistrategist.org.au/chinas-big-new-combat-aircraft-a-technical-assessment/) | Huge internal missile load, two-seat crew, "flying command post" role |
| [China Shenyang J-50 / J-XDS](https://migflug.com/afterburner/china-j-50-tailless-twin-engine-sixth-gen-stealth-fighter-2026/) | Smaller tailless twin-engine jet, flight-tested since Dec 2024; designation unofficial; [likely side weapon bays](https://www.yahoo.com/news/china-j-50-tailless-stealth-222931981.html); believed to be oriented toward carrier use | Agility, thrust vectoring, carrier variant |
| [Russia 6th-gen concept](https://eurasiantimes.com/russias-new-sixth-generation-fighter-will-be-based-on-its-su-57) | No 6th-gen prototype. UAC says it will grow from the Su-57 as a crewed + uncrewed "system". A [two-seat Su-57D testbed for 6th-gen technology first flew in May 2026](https://militarnyi.com/uk/news/rosiya-vyprobovuvatyme-tehnologiyi-6-go-pokolinnya-na-su-57d/) | Su-57 lineage, supermaneuverability, two-seat command variant, heavy EW |

### Fictionalization rules

- Jets use their real designations (F-47, J-36, J-50, F/A-XX). Their in-game specs are still invented and never claim real performance.
- Russia has no real sixth-gen designation yet, so its jet uses the placeholder "Su-X" (a Su-57 successor) until a real program name is public.
- The setting is a fictional 2038 crisis between fictional coalitions. No real present-day conflicts, leaders or named units.
- Stats are tuned for fun and balance. The in-game codex labels them "projected / fictional" and never claims real capability.
- The tone respects all three nations' pilots as professionals. No faction is portrayed as evil; each campaign is playable from every side.

## Aircraft roster and faction design

Each faction has one hero sixth-gen fighter at launch, one unlockable variant, and its own family of drone wingmen. Their strengths differ, so each one makes the player fight a different way.

### Hero fighters (fictional ratings, 1–5)

| Faction | Aircraft (in-game) | Stealth | Sensors / network | Agility | Range / payload | EW | Playstyle |
| --- | --- | --- | --- | --- | --- | --- | --- |
| USA | F-47 | 5 | 5 | 3 | 4 | 3 | "Quarterback": see first, let drones take shots, avoid the merge |
| China | J-36 | 4 | 5 | 2 | 5 | 3 | "Mothership": huge missile load, long-range kills, weak in a turning fight |
| China | J-50 | 4 | 3 | 5 | 3 | 3 | "Knife fighter": thrust vectoring, wins close in |
| Russia | Su-X (Su-57 successor) | 3 | 3 | 5 | 4 | 5 | "Brawler": blinds enemy sensors with jamming, forces the merge |

Unlockable variants: US F/A-XX naval fighter (shorter range, carrier campaign later), J-50 carrier variant, Su-X two-seat command version (better drone control, less agile).

**Two-seat hook.** The J-36 and the Su-X command variant have two seats in reality, so in the game the player flies while an AI weapons officer in the next seat (its voice is heard over the intercom) manages drones and sensors. This gives the Chinese and Russian heavy jets better drone handling at the cost of agility, and makes the cockpit feel alive.

### Drone wingmen (Collaborative Combat Aircraft)

| Faction | Real-world basis | In-game drone types | Signature trait |
| --- | --- | --- | --- |
| USA | [CCA Increment 1: YFQ-42A (first flight Aug 2025) and YFQ-44A (Oct 2025)](https://www.airandspaceforces.com/anduril-cca-first-flight); [combat radius over 700 nautical miles](https://www.airandspaceforces.com/air-force-reveals-range-and-inventory-goals-for-f-47-ccas/) | Missile truck, decoy, sensor scout | Best AI autonomy; drones engage on their own under rules of engagement the player sets |
| China | [GJ-11 stealth flying wing, shown training with the J-20](https://defence-blog.com/?p=87906); [FH-97A loyal wingman](https://www.eurasiantimes.com/?p=222976) | Swarm micro-drones, missile truck, stealth strike wing | Quantity: up to 6 drones, each fragile |
| Russia | [S-70 Okhotnik-B, about 14 m long, paired with the Su-57 and still in testing](https://www.eurasiantimes.com/aircraft-similar-to-us-6th-gen-ngad-spotted-in-chinas/) | Heavy loyal wingman, jammer drone | Fewer drones (2) but tough, with strong jamming |

### Balance principles

- Total "power budget" per jet is equal; points are spent differently.
- Every strength has a counter: stealth is beaten by passive IRST at close range; jamming is beaten by home-on-jam missiles; agility is beaten by staying out of the merge.
- Balance is tuned with bot-vs-bot simulations and playtests (there is no server telemetry): no faction pairing should exceed a 55% win rate.
- Phone and PC use identical aircraft stats. Only input assists differ.

### Future factions (post-launch)

New factions arrive as free updates, each with its own hero jet, drone family and campaign arc. The order follows how far each real program has progressed.

| Faction | Program | Public status (Nov 2026) | Planned playstyle |
| --- | --- | --- | --- |
| UK, Italy, Japan | [GCAP](https://theaviationist.com/2026/07/03/gcap-fighter-project-contract-edgewing/) | £4.6 billion development contract to Edgewing (July 2026); [UK demonstrator targeted to fly before end of 2027](https://defence-blog.com/uk-japan-and-italy-extend-gcap-fighter-contract-through-2027/); [Japan wants it in service by 2035](https://aviationweek.com/defense/aircraft-propulsion/global-combat-air-program-gains-momentum-uk-secures-funding); full-scale mock-up shown at Farnborough 2026 | "Coalition": strongest sensor fusion and data sharing between allies |
| France, Germany, Spain | [FCAS / SCAF](https://www.eurasiantimes.com/u-s-f-47-pulls-ahead-in-sixth-gen-fighter-race) | Reported to be struggling between partners | "Combat cloud": a large remote-carrier drone network, carrier-capable |
| US Navy | F/A-XX | [Future uncertain in the FY2026 budget](https://www.foxnews.com/politics/inside-americas-6th-gen-arsenal-b-21-f-47-future-air-dominance.amp) | Carrier ops; arrives with the naval campaign DLC |

After launch, a faction is added only once its look is publicly known. Until then it stays on this list.

## First-person cockpit experience

The player sees, hears and feels everything from inside the pilot's helmet. In a sixth-gen jet the helmet is the main display, so the HUD is diegetic: it lives on the visor, not on the screen.

### Camera and view

- Default camera: pilot's eye point, with a dynamic head that leans into turns and is pushed down under G.
- **Padlock view**: tap or hold to lock the head onto the nearest threat. It is the single most important dogfight tool, on every platform.
- See-through airframe: the helmet can "look through" the floor and canopy frame using fused sensor imagery (styled after distributed aperture systems).
- External cameras only in replays, kill-cam and the hangar.

### Helmet display (the HUD)

| Layer | Shows | Rule |
| --- | --- | --- |
| Flight | Speed, altitude, G, energy cue, flight-path marker | Always on, minimal |
| Threat | Track boxes with confidence level ("suspected", "tracked", "weapons quality") | Stealthy targets show as fuzzy zones until confirmed |
| Weapons | Selected weapon, missile envelope (Rmax / no-escape zone) | Shows only when a target is locked |
| Wingmen | Drone icons, fuel, ammo, current order | Collapses to one line when idle |
| Warnings | Missile launch, lock, bingo fuel, G-LOC risk | Voice callout + edge-of-visor flash |

Declutter modes: Full, Combat and Minimal, switchable in one press. On phones the HUD scales up its text and drops one layer by default.

### Body and G-forces

- Sustained G darkens and narrows the vision (grey-out to tunnel to blackout). Tunnel vision lets players feel G-LOC coming without losing control.
- Pilot breathing and the G-suit inflating are audible cues for the G level.
- Negative G gives a red-out tint. Hard maneuvers shake the head camera, which players can tone down in comfort settings.
- Comfort presets (mandatory for VR): reduce camera shake, add a cockpit horizon line, keep the vignette effects.

### Controls by platform

| Input | Flight | Aiming / view | Wingmen and systems |
| --- | --- | --- | --- |
| Phone (touch) | Virtual stick left, throttle slider; "assisted" mode by default | Gyro tilt to aim; swipe to look; padlock button | Radial menu (hold and drag), 4 quick-order buttons |
| Phone + controller | Standard gamepad layout | Right stick look, padlock on R3 | D-pad orders |
| PC mouse + keyboard | Mouse-aim instructor mode (the jet follows the cursor) | Free look on Alt | Number keys, radial on middle mouse |
| PC gamepad | Twin-stick | Right stick look | D-pad + radial |
| PC HOTAS | Full manual axes | Optional webcam head tracking (runs on the device) | HOTAS hats (voice commands later) |
| Quest 2 (Phase 2) | Virtual stick and throttle held in the hands, or tracked controllers | Natural head look; padlock by gaze + trigger | Point at a drone icon on the canopy |

Flight assist levels: **Assisted** (auto-trim, stall protection, recommended on phones), **Standard**, and **Full Manual** (departures, spins, thrust-vector control). Players get the same G effects at every level.

## Core combat systems

Every fight follows the same loop: detect, track, shoot from range, defend, and, if both survive, merge into a close-range dogfight. The diagram at the end of this section shows it.

### Flight model

- A simplified 6-degrees-of-freedom model with energy as the core resource. Speed and altitude are spent to turn and earned back by diving or using afterburner.
- Tailless designs have lower drag and a lower radar signature, but need thrust vectoring and computer control to stay stable. In Full Manual mode, the J-50 and Su-X can do post-stall maneuvers (nose pointing, the "Cobra").
- Adaptive engines: a two-mode throttle. **Range mode** saves fuel and cuts the heat signature; **Combat mode** gives more thrust but burns fuel and shows up on infrared sensors.
- One shared physics model runs on every platform. Phones and Quest 2 run it at a lower simulation rate, which never changes the outcome (in multiplayer the host player's simulation is authoritative).

### Sensors and stealth

- Detection is gradual, not on/off. Each target builds up a detection score from radar, infrared (IRST), passive radio-frequency sensing and data shared by wingmen.
- Signature depends on aspect (nose-on is stealthiest), afterburner use, open weapon bays and active radar use. Turning on your radar reveals you.
- Track quality decides which weapons can fire: long-range missiles need a "weapons quality" track.
- Data link: anything a drone or wingman sees appears in your helmet. Killing or jamming the enemy's scouts blinds the enemy pilot.

### Weapons

| Class | Range band | Notes |
| --- | --- | --- |
| Very long-range missile | Beyond 150 km (game scale) | Few per jet; for high-value targets; easy to dodge at max range |
| Medium-range missile | 20–100 km | Main weapon beyond visual range |
| Short-range IR missile | 0.5–15 km | Off-boresight: look at the target and fire |
| Directed-energy laser (late unlock) | Close range | Defensive mode shoots down incoming missiles; offensive mode damages sensors |
| Gun | Under 1.5 km | Last resort; a skill showcase |

Game-scale distances are compressed (about 1:4) so matches stay short, especially on phones.

### Defense and electronic warfare

- Countermeasures: chaff, flares, towed decoys, and an expendable decoy drone.
- Jamming: noise jamming hides you but announces your presence. Deception jamming creates false targets. Home-on-jam missiles punish lazy jamming.
- Missile defense is a skill: notch (fly at 90 degrees to the threat radar), drag (turn away and outrun), or beam-and-flare, with clear audio and visual cues.

### Drone wingmen AI

- Orders: Attack my target, Screen (stay between me and the threat), Scout ahead, Decoy, Rejoin, Weapons free / hold.
- Drones have their own fuel, weapons and damage. Losing one hurts but does not end the match.
- The AI behaves the same on every platform. Only the order interface changes (radial menu, touch buttons, gaze in VR; voice once on-device recognition is ready).

### Engagement loop

```mermaid
flowchart LR
  D[Detect] --> T[Build a track] --> F[Fire from range] --> H{Missile hits?}
  H -- hit --> K[Kill confirmed]
  H -- dodged --> M[Merge: dogfight]
  M -- win --> K
  M -- lose position --> X[Disengage, regroup]
  X -- hunt again --> D
```

Most kills should come from range; a dodged missile forces the merge, where the first-person cockpit and padlock view take over.

## Game modes, campaign and progression

Launch has three modes that fit a 5-minute phone session or a 40-minute PC evening, plus a three-faction story campaign.

### Modes

| Mode | Players | Length | Description |
| --- | --- | --- | --- |
| Duel | 1v1 against AI or a friend | 3–5 min | Pure dogfight in a small arena; the flagship mode on phones |
| Skirmish | 1–4 players against AI squadrons | 5–15 min | Co-op or solo against bot squadrons; works fully offline |
| Squadron Clash | Up to 4v4, humans + AI bots | 8–12 min | Team battle; one player's browser hosts, empty slots are filled by bots |
| Air Superiority | 8v8, mostly AI bots, up to 6 humans | 15–20 min | Capture and hold airspace sectors, with AWACS and tanker objectives. Arrives in Phase 2 |
| Training / Academy | Solo | Self-paced | Teaches flight, the padlock view, BVR combat, missile defense and drone command |
| Free Flight | Solo | Open | No combat; scenic flight over every map |

### Campaign: "Sixth Sky"

- 3 short arcs of 8 missions each, one per faction, telling the same fictional 2038 crisis from three cockpits.
- First-person story delivered over radio chatter, briefings in the ready room (seen from the pilot's eyes), and in-cockpit moments, never cutscenes outside the pilot's view.
- Mission types: intercept, escort, sensor duel at night, merge-only "guns" challenge, and a final full-scale air battle.
- Each mission is under 15 minutes, with a mid-mission checkpoint for phone players.

### Progression and monetization

- Pilot level unlocks variants, drone types and weapon options. A sidegrade system: unlocks give more options, not more power. Pilot level rises against AI and in friendly matches alike.
- Progress and gains (pilot level, unlocks, cosmetics, campaign state, settings, replays) are kept in the browser's own storage. Players can export everything as a save file or a QR code and import it on another device or browser; no account is needed.
- Business model: free to play, with no backend. Optional cosmetic packs (helmets, liveries, voice packs) are sold through a third-party store page such as itch.io; the buyer gets a digitally signed unlock code that the game checks offline with a built-in public key. Weapons and aircraft are never sold.
- Competitive play is against AI ratings and friends; there is no global ranked ladder, because that needs a server.

## Requirements

Priorities: **P0** = launch blocker, **P1** = launch target, **P2** = post-launch. Code lives in the SixthSky GitHub repository; requirement IDs below become issue labels there.

### Functional requirements

| ID | Requirement | Priority |
| --- | --- | --- |
| FR-01 | The combat camera stays in the pilot's first-person view; external views only in replay, kill-cam and hangar | P0 |
| FR-02 | Padlock view tracks the selected or nearest threat, on every input method | P0 |
| FR-03 | Diegetic helmet HUD with 5 layers and 3 declutter modes; text scales to the screen size | P0 |
| FR-04 | G-effects (grey-out, tunnel vision, blackout, red-out) driven by sustained G and pilot fatigue | P0 |
| FR-05 | Gradual detection model combining radar, IRST, passive RF and data link | P0 |
| FR-06 | 4 hero aircraft (US, 2 China, Russia) with the ratings in the roster table | P0 |
| FR-07 | Drone wingmen with 6 orders, set by radial menu or touch buttons (voice later, FR-17) | P0 |
| FR-08 | Weapons: 5 classes with clear launch envelopes on the HUD | P0 |
| FR-09 | Missile defense: chaff, flares, decoys, notch and drag with audio cues | P0 |
| FR-10 | Modes: Duel, Squadron Clash, Training at launch | P0 |
| FR-11 | Air Superiority 8v8 mode on all platforms | P2 (Phase 2) |
| FR-12 | Campaign: 24 missions across 3 faction arcs, with mid-mission checkpoints | P1 |
| FR-13 | Three flight-assist levels: Assisted, Standard, Full Manual | P0 |
| FR-14 | Cross-play between PC, phone and later Quest browsers through peer-to-peer invite codes or QR codes; the host chooses touch-only or mixed lobbies | P0 |
| FR-15 | Same progress on every device by export/import of the save (FR-23, FR-24); no account | P0 |
| FR-16 | Native Meta Quest build (Quest 2, 3, 3S) with head-tracked cockpit, hand-held stick and throttle, comfort presets; early-access Duel app submitted before Dec 2027 | P2 (Phase 2) |
| FR-17 | Voice commands for drones, enabled on each platform only once on-device speech recognition works there (no cloud voice) | P2 |
| FR-18 | Replay and kill-cam saved in the browser; a clip can be shared through the browser's share sheet | P1 |
| FR-19 | The whole game runs in the browser from static files; no backend of any kind | P0 |
| FR-20 | Installable from the browser: "Install app" button on Android and PC Chrome, "Add to Home Screen" on iPhone; opens fullscreen in landscape | P0 |
| FR-21 | Works offline after the first visit (service worker cache); only multiplayer needs a connection | P0 |
| FR-22 | Auto-update: every build publishes version.json; the running game detects a newer build, shows "Update ready" and reloads at the next menu, never during a match | P0 |
| FR-23 | Progress, gains and settings autosave in browser storage, in a versioned save format with migrations, so no update ever breaks a save | P0 |
| FR-24 | Export and import all progress as a file, or as a QR code to move from phone to PC; the game reminds players to export now and then | P0 |

### Performance targets by platform

| Platform | Browser | Min hardware | Frame rate | Graphics |
| --- | --- | --- | --- | --- |
| PC / Mac | Current Chrome, Edge, Firefox, Safari | GTX 1660-class GPU / Apple M1 | 60 fps (up to 144) | WebGPU, WebGL2 fallback |
| Phone, high tier | Safari on iOS 26+, Chrome on Android | iPhone 13 / Snapdragon 8 Gen 1 | 60 fps | WebGPU |
| Phone, low tier | Same | iPhone 11 / Snapdragon 778G | 30 fps, 720p dynamic | WebGL2 |
| Meta Quest 2, 3, 3S (Phase 2) | Meta Quest Browser (WebXR) | Snapdragon XR2 family | 72 fps minimum, 90 target | WebGL2, fixed foveation |

Load budget: first playable in under 25 MB and 10 seconds on 4G; the full game under 150 MB, cached for offline play.

[WebGPU now ships in Chrome, Edge, Firefox and Safari 26, including iOS 26](https://web.dev/blog/webgpu-supported-major-browsers), so it is the main renderer and WebGL2 covers older devices. [Safari and iOS have no WebXR](https://www.testmuai.com/learning-hub/webxr-compatible-browsers/), so VR is Quest-only. Quest needs a steady frame rate to avoid motion sickness, so its budget wins any conflict with visual quality.

### Non-functional requirements

- **Networking:** peer-to-peer WebRTC data channels; the host's simulation is authoritative at 30 Hz; playable up to 150 ms latency. No game server.
- **Offline first:** everything except multiplayer works with no connection after the first visit.
- **Battery and heat (phones):** a 10-minute match uses under 5% battery on high-tier phones; a frame-rate cap option and automatic quality drop when the phone gets hot.
- **Accessibility:** remappable controls, colourblind-safe HUD palettes, subtitles for all radio chatter, one-handed touch layout option, motion-comfort settings.
- **Localization at launch:** English and French first (as in DataCenterMania), then German, Spanish, Japanese, Simplified Chinese, Korean, Portuguese (BR).
- **Cheating:** no server checks are possible, so multiplayer is between friends and the host decides hits.
- **Privacy:** no accounts, no tracking, no analytics; nothing leaves the device except peer-to-peer game traffic between players.
- **Browser limits:** gyro aiming on iPhone needs a motion-sensor permission tap; texture budgets respect Safari's memory limits; every storage access is guarded (private mode, blocked site data).

### Technology choices

Sixth Sky reuses the proven setup of [DataCenterMania](https://github.com/alma92350/DataCenterMania) (build, tests, deployment, updates, saves) and of [IronVanguard](https://github.com/alma92350/IronVanguard) (first-person three.js game with WebXR on Quest 2, touch controls on phones, keyboard and mouse on PC, installable and offline).

| Area | Choice | Reused from |
| --- | --- | --- |
| Rendering | three.js (WebGPU renderer, WebGL2 fallback) | Both games use three.js |
| Language and build | TypeScript + Vite, `base: './'`, output to `dist/` | DataCenterMania |
| Flight physics | In-house deterministic 6DoF model in TypeScript, run in a Web Worker | New |
| Tests | Vitest unit, simulation and balance tests; Playwright end-to-end smoke test on desktop and a phone profile; mobile performance probe | DataCenterMania (`tests/`, `e2e/smoke.mjs`, `e2e/perf-probe.mjs`) |
| VR | three.js WebXR (`renderer.xr`, foveation), Quest controllers | IronVanguard |
| Input | Touch joystick + buttons, drag-to-look, Gamepad API (gamepads and HOTAS), keyboard and mouse, device orientation for gyro | IronVanguard |
| Multiplayer | WebRTC data channels, paired by invite code or QR code | New |
| Audio | Web Audio API: 3D sound, radio filter, G-breathing | New |
| Install and offline | Web app manifest (fullscreen, landscape, maskable icons) + service worker | Both games |
| Saves | Versioned JSON saves with migrations, guarded storage, "Download save file" | DataCenterMania (`SAVE_VERSION`, `save.ts`, `storage.ts`) |
| Hosting | GitHub Pages at alma92350.github.io/SixthSky/ | Both games |
| CI/CD | GitHub Actions: on every push, test, build and publish `dist/` to the `gh-pages` branch | DataCenterMania (`deploy.yml`) |
| Balance tooling | Headless bot-vs-bot simulation in Node, sharing the game's TypeScript code; replaces live telemetry | DataCenterMania (`scripts/playtest-report.ts`) |

### Deployment, versioning and auto-update

1. A push to `main` on the SixthSky repo runs GitHub Actions: `npm ci`, `npm test`, `npm run build`, then publishes `dist/` to `gh-pages`. The game is live at alma92350.github.io/SixthSky/ a few minutes later.
2. Each build stamps a version (from `package.json`) and a build ID, and publishes `version.json` next to the page.
3. The service worker serves the page network-first and assets cache-first, and never caches `version.json`.
4. The running game checks `version.json` at start and every few minutes. When the build ID differs, it shows "Update ready" and reloads at the next menu, never during a match. Offline players keep the cached version until they reconnect.
5. Multiplayer compares build IDs at pairing; a player on an older build is asked to update first.
6. Release channels: `main` deploys the public game; a `beta` branch can deploy to a `/beta/` path for testers.

### Progress and saves in the browser

- Everything the player earns (pilot level, unlocks, cosmetics, campaign progress, settings, achievements) is saved automatically in browser storage after each match and each mission checkpoint. Large items such as replays go to IndexedDB.
- The save carries a `SAVE_VERSION`. Each update ships a migration, so an old save always loads in a new build. Tests cover every migration.
- **Export:** "Download save file" (JSON) and "Show save QR code" for moving to another device. **Import:** open a file or scan a code. An imported save never overwrites the current one without confirmation.
- The game asks the browser for persistent storage and suggests installing the app. Browsers, Safari in particular, can clear site data when it is not installed and is not used for a while, so the game also reminds players to export now and then.

### Multiplayer without a server

- The host creates a match and shows an invite code or QR code. The friend scans or pastes it and sends back a reply code. The two browsers then talk directly over a WebRTC data channel. This [manual offer/answer exchange needs no signaling server](https://npmjs.com/package/serverless-webrtc), and [compact encodings fit the exchange into a QR code](https://magarcia.github.io/qwbp/spec.txt).
- One player's browser hosts and runs the authoritative simulation, for up to 8 humans (Phase 1: 4v4). Bots fill empty slots.
- On the same local network, play needs no third-party service at all. Over the internet, browsers use a free public STUN service only to discover their address. Some strict networks can only connect through a TURN relay; for those, Sixth Sky offers local play or an optional, user-configured relay.
- Limits: no matchmaking with strangers, no global ranked ladder and no anti-cheat. Multiplayer is for friends; solo play is against AI.

## Phased development plan

Development runs in three phases. **Phase 1** builds and releases the browser game for PC and phones in 5 stages. **Phase 2** adds VR through WebXR and the 8v8 mode. **Phase 3** adds new factions and seasons. Every push deploys to GitHub Pages from day one, so each stage ends with a playable public link and a gate; the project does not move on until the gate is passed.

### Roadmap

```mermaid
flowchart LR
  A["Foundations + flight<br/>Jan–Jun 2027<br/>Gate: 60 fps Duel on phones"] --> B["Vertical slice<br/>Jul–Dec 2027<br/>Gate: fun score 4 of 5"]
  B --> C["Alpha<br/>Jan–Jun 2028<br/>Gate: content complete"]
  C --> E["Public beta<br/>Jul–Dec 2028<br/>Gate: 55% win-rate rule met"]
  E --> R["Release 1.0<br/>Q1 2029<br/>Gate: Lighthouse PWA checks"]
  R --> V["Phase 2: VR + 8v8<br/>H2 2029<br/>Gate: steady 72 fps on Quest"]
```

Launch on PC and phones together is the key gate. VR starts early as a small Quest app to beat Meta's December 2027 Quest 2 deadline, then grows into the full VR game in Phase 2.

### Phase 1: launch on PC and phones

| Stage | Dates (proposed) | Scope | Exit gate |
| --- | --- | --- | --- |
| 1a. Foundations | Jan–Feb 2027 | SixthSky repo set up from the DataCenterMania template: Vite + TypeScript + three.js, Vitest, Playwright smoke test, GitHub Actions deploy, version.json update check, service worker, manifest, versioned save with export/import | An empty cockpit scene is live at alma92350.github.io/SixthSky/, installs as an app, works offline and auto-updates on a new push |
| 1b. Flight prototype | Mar–Jun 2027 | Flight model, first-person cockpit, padlock view, helmet HUD, G-effects, touch + keyboard/mouse controls, Duel against one AI jet | Duel runs at 60 fps in Safari on an iPhone 13 and Chrome on a mid-range Android; touch playtest scores 4 of 5 |
| 1c. Vertical slice | Jul–Dec 2027 | F-47 vs J-50, sensors and stealth, weapons, first drone orders, peer-to-peer Duel by invite code / QR code, final-quality cockpit for one jet | Fun score 4 of 5; P2P connects on 80%+ of test home networks; legal sign-off on real designations |
| 1d. Alpha | Jan–Jun 2028 | All 4 hero jets, drone families, Skirmish and Squadron Clash with bots, Academy, first campaign arc, save QR transfer | Content complete; all P0 requirements playable; save migrations tested |
| 1e. Public beta | Jul–Dec 2028 | Open beta on the public link (and itch.io); balance from bot-vs-bot simulations and playtests; 3 graphics tiers; English + French | No faction above 55% in 10,000 simulated matches; 60 fps on target phones; no blocker bugs |
| 1f. Release 1.0 | Q1 2029 | All three campaign arcs, polish, launch trailer | Lighthouse PWA checks pass; first playable under 10 s on 4G |

Team: one lead developer working with Claude, plus help as needed for 3D cockpit art, sound and playtesting. No backend, store builds or certification are needed, which keeps the team small.

### Phase 2: VR and 8v8 (H2 2029)

- VR in the Meta Quest Browser through WebXR on Quest 2, 3 and 3S: same web address, same save, built on the IronVanguard WebXR code.
- Air Superiority 8v8 (humans + bots) on all platforms.
- Voice commands switched on per browser once on-device speech recognition is good enough.

### Phase 3: live operations and new factions (2030 onward)

- A content season about every 10 weeks: maps, cosmetics, events.
- New factions in order of real-world progress: GCAP first, then the US Navy F/A-XX with a naval campaign, then FCAS.

### VR in the browser avoids the Quest store deadline

Meta accepts [new store apps that support Quest 2 only through December 2027](https://uploadvr.com/meta-is-winding-down-quest-2-quest-pro-support-next-year). Sixth Sky does not need a store app: [the Meta Quest Browser opens immersive WebXR experiences from a web link](https://developers.meta.com/horizon/documentation/web/browser-intro), exactly as IronVanguard does today. One caution: Quest 2 gets no new system features after Horizon OS v2.13, so the game must be tested on that browser version.

**Optional later:** the same site can be [packaged as a PWA](https://developers.meta.com/vr/documentation/web/) and listed in the Meta Horizon Store for visibility.

## Success metrics, roadmap, risks and open questions

Success means players come back for the dogfights, on both PC and phones. With no server there is no built-in analytics, so each metric says how it is measured.

### Success metrics

| Metric | Target | How it is measured without a server |
| --- | --- | --- |
| Reach | 50,000 players in the first 90 days after 1.0 | GitHub Pages traffic and itch.io page statistics |
| Return rate | 40%+ of playtesters come back within 7 days unprompted | Recruited playtest groups (e.g. a Discord server) |
| Session length | Phone 12 min, PC 30 min (PC median is 18 min) | Opt-in "share my stats" file in playtests |
| Faction balance | Each pairing between 45% and 55% | 10,000-match bot-vs-bot simulation on every build, plus beta surveys |
| Frame rate | 60 fps on high-tier phones and PC, 72 fps on Quest | Automated performance probe in CI and a small device lab |
| Load time | First playable in under 10 s on 4G | Lighthouse in CI |
| Save safety | Zero lost saves across updates | Migration tests on every build |
| Rating | 4.3+ on itch.io | itch.io ratings |

### Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Touch controls feel bad in a dogfight | High | Assisted flight, gyro aim and padlock tested in stage 1b |
| Browser performance on phones (heat, memory, older GPUs) | High | Three graphics tiers, WebGL2 fallback, performance probe in CI |
| Peer-to-peer fails on strict networks | High | Local-network play, optional user-configured relay, clear connection diagnostics |
| No server: no matchmaking with strangers, no anti-cheat, no analytics | Medium | Position multiplayer as friends-only; strong AI for solo play; playtest-based metrics |
| Browser clears saved progress (Safari, uninstalled sites) | Medium | Persistent-storage request, install prompt, export reminders, QR transfer |
| An update breaks old saves | Medium | `SAVE_VERSION` with migrations and tests on every build |
| iOS limits: no WebXR, gyro permission, memory caps | Medium | VR is Quest-only; permission tap in settings; texture budgets |
| PC players dominate phone players in mixed lobbies | Medium | Host chooses touch-only or mixed lobbies |
| Stealth model is confusing to new players | Medium | Clear track-confidence icons; Academy mission on detection |
| Trademark use of real aircraft names | Medium | Legal review of names and aircraft likeness before the vertical slice, with fictional names as the fallback |
| Political sensitivity of the US / China / Russia theme | Medium | Fictional 2038 setting, no real conflicts, respectful portrayal, all factions playable |
| Motion sickness in VR | Medium | Comfort presets, steady 72+ fps, cockpit horizon line |
| Ace Combat 8 and War Thunder Mobile hold the audience first | Medium | Differentiate on cockpit-only play, sixth-gen jets, drone command and free instant browser play |
| Real programs change shape (e.g. J-36 nozzles changed between prototypes) | Low | Model jets as "2038 production" variants; update models with new builds |
| Quest 2 browser gets no new features after Horizon OS v2.13 | Low | Test on that version; Quest 3 and 3S are the main VR targets |

### Open questions

Decided on 2026-11-28:

- Browser-only HTML/JS game with no backend, deployed from the SixthSky GitHub repo to alma92350.github.io/SixthSky/, on the DataCenterMania and IronVanguard model.
- Installable from the browser, offline, auto-updating; progress kept in the browser with export/import.
- Free to play; cosmetics only.
- Real designations (F-47, J-36, J-50), subject to legal review.
- Air Superiority 8v8 waits for Phase 2, on all platforms.
- Voice commands wait until on-device speech recognition works on each platform.
- GCAP, FCAS and others become future factions.
- VR through WebXR in the Quest Browser, not a store app.

Still open:

- [ ] Russian jet name: keep the "Su-X" placeholder or adopt a real program label once one is public?
- [ ] Order of future factions after launch: GCAP first, or the US Navy F/A-XX with the naval campaign?
- [ ] Cosmetic packs through signed unlock codes, or everything free with an optional donation link (DataCenterMania is free with no ads)?
- [ ] Internet invites: strictly manual codes / QR, or also an optional third-party signaling service for one-click invites?
- [ ] Also publish on itch.io, and later wrap the web app for app stores?
