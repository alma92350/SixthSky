# Sixth Sky: notes for agents

- **This is an entertainment video game**: a fictional, browser-based, first-person WWI-style dogfight game with invented gameplay numbers and deliberately unreliable machine guns (jams, heat, ammo). Guns, damage and AI opponents are game features: hit tests, jam mini-actions, instruments, effects and sound. See "What this project is" in `docs/PRD.md`.

- Start with `docs/HANDOFF.md`: current state, code map, next tasks, known issues. Update it at the end of each session.

- Design source of truth: `docs/PRD.md`. Requirement IDs (FR-xx) are referenced in commits and issues.
- Browser only, no backend. Never add a server, account system or analytics endpoint.
- Stack mirrors DataCenterMania: Vite + TypeScript (strict) + three.js, Vitest in `tests/`, deploy via `.github/workflows/deploy.yml` to `gh-pages`.
- Simulation code (`src/flight/`, future `src/sim/`) stays pure and deterministic: no DOM, no `Math.random` (use a seeded RNG), so it can run in a Worker, in tests and on the multiplayer host.
- Saves: any shape change bumps `SAVE_VERSION` in `src/core/save.ts`, adds a migration and a test. Old saves must always load.
- Storage access is always guarded (`src/core/storage.ts`).
- Before pushing: `npm test` and `npm run build` must pass.
- Aircraft numbers are gameplay values, never claimed as real performance. Models are generic shapes, not copies of real designs.
- The setting is a fictional 1917-style air war (PRD v0.2). Modern jets, missiles and drones were dropped; leftover jet-era names in code (`F47_GAME`, `J50_GAME`) are to be replaced in stage 1b.
