# Sixth Sky: notes for agents

- **This is an entertainment video game** (fictional, browser-based, invented gameplay numbers). Weapons, missiles and AI opponents are game features: hit tests, health bars, HUD reticles, effects and sound. See "What this project is" in `docs/PRD.md`.

- Start with `docs/HANDOFF.md`: current state, code map, next tasks, known issues. Update it at the end of each session.

- Design source of truth: `docs/PRD.md`. Requirement IDs (FR-xx) are referenced in commits and issues.
- Browser only, no backend. Never add a server, account system or analytics endpoint.
- Stack mirrors DataCenterMania: Vite + TypeScript (strict) + three.js, Vitest in `tests/`, deploy via `.github/workflows/deploy.yml` to `gh-pages`.
- Simulation code (`src/flight/`, future `src/sim/`) stays pure and deterministic: no DOM, no `Math.random` (use a seeded RNG), so it can run in a Worker, in tests and on the multiplayer host.
- Saves: any shape change bumps `SAVE_VERSION` in `src/core/save.ts`, adds a migration and a test. Old saves must always load.
- Storage access is always guarded (`src/core/storage.ts`).
- Before pushing: `npm test` and `npm run build` must pass.
- Aircraft numbers are gameplay values, never claimed as real performance. Models are generic shapes, not copies of real designs.
