# Changelog

Every update that is deployed bumps the minor version (0.1 → 0.2 → 0.3 …). The running version is shown at
the bottom of the menu (`v0.2.0`), and the "Update ready" banner names the new one. Newest first.

## 0.15.0 — 2026-11-29

Stage 2, part 6: the first campaign arc. With it, all of stage 2's content is in.

- **Campaign · Lantern** (menu): 2038, the fictional Veil Islands. You fly the Warden as Lantern 1 through eight missions that open one after another, each with a briefing, objectives on screen and radio chatter from Overwatch and your wingman:
  1. First Watch: intercept a lone intruder.
  2. Quiet Hunter: down a Ronin with a radar missile (no IR missiles today).
  3. Shepherd: escort; lose no Wisp.
  4. Dark Sensor: a night sensor duel; switching your radar on fails the mission.
  5. Knife Range: guns only, head-on with an ace.
  6. Squadron: a leader, his wingman and a Shrike.
  7. Jammer: hunt a Harrow that is jamming your radar.
  8. Sixth Sky: the final battle against three jets and their Shrikes.
- The enemy flies at the mission's own skill (the Trainee setting keeps every mission at Trainee). A completed mission gives 60 XP the first time.
- Night missions have a dark sky and shorter visibility.
- During lessons and missions the heading moves down above the G line, so the objective panel has the top of the screen.
- Saves move to version 8 (campaign progress); older saves upgrade automatically.

## 0.14.0 — 2026-11-29

Stage 2, part 5: move your progress to another device by QR code.

- **Move to another device** (menu): shows your whole progress as a QR code. Scan it with the other device's camera: it opens the game and offers to load that progress (pilot, level, records, Academy, unlocked jets, settings). You can also copy the link and paste it into the other device's game.
- Nothing goes through a server: the progress rides in the part of the link after "#", which browsers never send anywhere; the address is cleaned as soon as it is loaded.
- Loading checks and upgrades the save exactly like importing a file, asks before replacing anything, and refuses codes from a newer version or that were cut short.

## 0.13.0 — 2026-11-29

Stage 2, part 4: two more jets to fly.

- **Monolith** ("mothership"): the longest-ranged radar, four radar missiles and three Wisps (its back-seater runs them), but slow to roll and poor in a low-speed turning fight. Unlocks when you finish the Academy or reach pilot level 3.
- **Harrow** ("brawler"): out-turns the others at low speed, four IR missiles and extra flares and chaff. While its radar is on it jams: enemy radar reaches 40% less far against it (though its emissions still give it away). It is the easiest jet to see. Unlocks with a Skirmish win or at pilot level 5.
- Choose your jet in **Settings** (Duel and Skirmish; the Academy and friend duels stay on the Warden). Locked jets say how to unlock them; the result screen tells you when one unlocks. The Duel button shows the jet you fly.
- Fixed: the Academy's first-time XP now counts toward your level straight away.
- Saves move to version 7 (the chosen jet); older saves upgrade automatically.

## 0.12.0 — 2026-11-29

Stage 2, part 3: the Academy.

- **Academy** (menu): five short guided lessons. The current step shows at the top of the screen (and on the VR helmet display) and is checked as you fly:
  1. Flight basics: climb, turn east, pull 5 G, level off.
  2. Padlock and guns: lock your view on a target and shoot it down.
  3. Beyond visual range: radar on, build a WPN track, fire inside the launch zone, keep the radar on him until it hits.
  4. Missile defence: a radar missile comes at you; notch it and drop chaff.
  5. Drone command: send your Wisps to scout, get their datalink track, order the attack.
- A finished lesson gets a ✓ and 30 XP the first time; after each one you can go straight to the next, or try again.
- **Skirmish wins and losses are now recorded** (shown on the menu with your Academy progress).
- Saves move to version 6 (Academy progress and Skirmish results); older saves upgrade automatically.

## 0.11.0 — 2026-11-29

Stage 2, part 2: Skirmish.

- **New mode: Skirmish** (menu). You and your two Wisps against a whole enemy squadron: the Ronin leader, its wingman jets and Shrike drones. Down every enemy jet to win; downing the leader is a kill, but his wingmen fight on. The squadron grows with the difficulty: Trainee 2 jets (wingman guns only), Rookie 2 jets + 1 Shrike, Veteran 3 jets + 1 Shrike, Ace 3 jets + 2 Shrikes.
- The HUD counts the enemy jets left; the result shows how many enemy aircraft you brought down. A Skirmish gives XP but does not count in your Duel record.
- **AI wingmen now defend themselves** (yours and the enemy's): with a missile coming they release flares and chaff and turn across its path.
- Fixed: the menu hint now says the launch zone bar is left of the altitude box.

## 0.10.0 — 2026-11-29

Stage 2 (alpha content), part 1: enemy drones and the missile launch zone.

- **The Ronin has drones now: Shrikes.** One at Rookie, two at Veteran and Ace (none at Trainee). They screen the Ronin and come for you when you get close to it; they track you, share what they see, and shoot. You can shoot them down; the fight ends when one of the two jets goes down.
- **Your target is whichever enemy your sensors hold best**: the Ronin or a Shrike (the sensor line says SHRIKE when it is a drone). Your Wisps go for your target too. All enemy contacts show on the cockpit's tactical display.
- **Launch zone bar** (left of the altitude box): how far your radar missile reaches against the current target. Thin band = maximum range against a target that flies straight; thick band = no escape, even if he turns and runs; the caret is his range (red inside the no-escape zone). It is measured from the real missile: much longer head-on than against a fleeing jet. MRM RNG now follows that range; the VR helmet display shows MRM NEZ inside the no-escape zone.

## 0.9.0 — 2026-11-29

VR: the radar on the right hand too.

- **Hold B (half a second) to switch the radar on or off.** A short tap of B still launches a radar missile, now when you let go of the button. With grab-the-stick, the whole fight is flown with the right hand. Left X still switches the radar.

## 0.8.0 — 2026-11-29

VR: grab the stick (your idea, after the first Quest 2 test: smooth, readable, no motion sickness).

- **Hold the right grip to grab the stick** and fly by tilting the controller like a real stick: top back pulls, top forward pushes, top right rolls right. Wherever your hand is when you grab is centre; let go and the stick centres.
- **While you grab, the right thumbstick is free:** forward / back sets the throttle, a flick left / right picks the previous / next drone order. The whole fight can be flown with the right hand only. Without the grip, the thumbstick flies as before.
- Countermeasures on the right hand moved from the grip to the **thumbstick click** (the left trigger still works).
- The VR helmet display shows the drone order (and STICK while you grab).

## 0.7.0 — 2026-11-29

VR mode (early, FR-16): fly the Duel in a VR headset, from the headset's browser (Meta Quest Browser).

- **Duel in VR** on the menu (shown only when the browser has a headset), and a **VR** button in flight to move the current fight (including a friend's duel) into the headset.
- **You sit in the Warden's cockpit** and look around with your own head; the IR missile seeker follows where you look. Look down for the large display.
- **Controllers:** right hand flies (thumbstick), fires the gun (trigger), launches missiles (A: IR, B: radar) and drops countermeasures (grip); left hand sets the throttle (thumbstick), drops countermeasures (trigger), switches the radar (X), steps through drone orders (Y) and toggles drone weapons free/hold (thumbstick click). Short buzzes for a lock, a hit you score and a hit you take.
- **VR helmet display:** speed, altitude, G, angle of attack, throttle, radar and track, alerts, seeker, stores; a target symbol out in the sky (dashed ring when vague, box when tracked, red diamond when locked) and the gun pipper; grey-out and blackout darken the view.
- **Comfort:** seated, no head shake or G head-sag in VR; the fight against the AI pauses when the headset's menu is opened or VR ends. After a fight: A flies again, B leaves VR.
- Tested with Meta's WebXR emulator in Chrome; not yet tried on a real Quest.

## 0.6.0 — 2026-11-29

Stage 1c, part 4: the Warden's cockpit.

- **New cockpit** (a generic design, not a copy of any real jet): a low curved glare shield over one large display, side consoles, a closed cockpit tub, a thin canopy bow and rear hoop, and the seat headrest behind you (look over your shoulder).
- **Large display** (look down): three pages: the tactical situation, heading up, 40 km (enemy contact as a dashed ring when vague, a diamond when tracked, red at weapons quality; your drones; missiles in flight), stores and airframe status, and flight data with alerts (MISSILE, STALL, G-LOC RISK, SPIKE).
- **The stick and throttle move** with your inputs.

With this, every stage 1c feature is in; the stage gate (fun score from playtests, peer-to-peer on home networks, legal check of names and shapes) needs people and real networks.

## 0.5.0 — 2026-11-29

Stage 1c, part 3: duel a friend, peer to peer (FR-14).

- **Duel a friend** (menu): no server and no account. The host taps **Host** and sends the invite code (copy-paste, or the QR code); the friend taps **Join**, pastes or scans it, and sends back a reply code; the host pastes that and taps **Connect**. The host flies the Warden, the friend the Ronin.
- The two browsers talk directly (WebRTC). The host runs the fight; the friend's controls travel to the host and the fight comes back about 30 times a second. Both must run the same version (the game checks and asks you to reload if not).
- Scanning a QR code works where the browser can read them (for example Chrome on Android); elsewhere, paste the code.
- Leaving (pause → Leave the fight) ends the fight for both.

## 0.4.0 — 2026-11-29

Stage 1c, part 2: drone wingmen (FR-07).

- **Two Wisp drones** fly with your Warden. Orders: **4** attack (your target), **5** screen (stay between you and the threat; engage if it comes within 8 km), **6** scout (fly ahead with radar on), **7** decoy (fly at the enemy, loud and visible), **8** rejoin (formation), **9** weapons free / hold. Touch: the **ORD** button opens an order bar. Gamepad: D-pad up attack, down rejoin, left screen, right scout, Select weapons.
- **Datalink**: what a drone sees appears in your helmet. A scout with its radar on can give you a track while yours stays off (`RDR OFF · TRK`).
- **The Ronin picks its target** among you and your drones: a decoy can draw it away; drones can be shot down without ending the fight.
- HUD: wingmen line (`WISP ×2 · SCREEN · WPN FREE`) and a green diamond on each drone.

## 0.3.0 — 2026-11-29

Stage 1c, part 1: fighting beyond visual range.

- **Radar missile (MRM)**: T, the MRM touch button or gamepad RB. Needs the radar on and a weapons-quality track (`WPN`); the HUD shows the range and `MRM RNG` when you are in launch range (25 km head-on). It flies on your radar's datalink, then its own seeker takes over for the last 7 km: keep the radar on to guide it.
- **Chaff and notching**: C now releases chaff with each flare. Against a radar missile, turn 90° to it (notch) and release chaff: together they defeat about 4 in 10 shots; chaff alone rarely does.
- **The bot** fires radar missiles from beyond visual range and defends by notching with chaff.
- HUD: `MRM` and `CHF` counts, range to the contact; SPIKE warning moved to the top right; phone buttons rearranged (RDR beside FLR).

## 0.2.0 — 2026-11-29

Everything from stage 1b plus the start of stage 1c (pull requests #1–#13):

- **Flight**: full-attitude flight model (loops, angle of attack, stall), three assist levels, thrust vectoring for the Ronin, flight-path marker.
- **Cockpit view**: head separate from the airframe, padlock view (Space / LOCK / R3), free look, head sag and shake under G.
- **Duel**: an AI Ronin with four difficulty levels (Trainee, Rookie, Veteran, Ace); gun with lead pipper, helmet-cued IR missile, flares, hits, kills, result screen and record.
- **Pilot body**: grey-out, tunnel vision, G-LOC blackout, red-out, breathing and G-suit sound, fatigue.
- **Sensors and stealth**: radar (V to toggle), IRST, eyes, radar warning (SPIKE); the Duel starts 20 km apart and you have to find the enemy first.
- **Controls**: keyboard, gamepad, touch (left-handed layout, larger buttons), gyro tilt-to-fly, mouse-aim for PC.
- **Settings, pause and HUD modes**; graphics quality and automatic resolution; saves up to version 5 with migrations.
- **Names**: fictional aircraft names only (Warden, Ronin, Monolith, Harrow, Warden-N).
- **Under the hood**: tests on every pull request, PNG app icons, save and service-worker fixes.

## 0.1.0 — 2026-11-28

Stage 1a foundations: browser build, GitHub Pages deploy, auto-update, offline install, versioned saves with export/import, first flyable cockpit scene.
