# Sixth Sky: notes for agents

- Start with `docs/HANDOFF.md`: current state, code map, next tasks, known issues. Update it at the end of each session.

- Design source of truth: `docs/PRD.md`. Requirement IDs (FR-xx) are referenced in commits and issues.
- Browser only, no backend. Never add a server, account system or analytics endpoint.
- Stack mirrors DataCenterMania: Vite + TypeScript (strict) + three.js, Vitest in `tests/`, deploy via `.github/workflows/deploy.yml` to `gh-pages`.
- Simulation code (`src/flight/`, future `src/sim/`) stays pure and deterministic: no DOM, no `Math.random` (use a seeded RNG), so it can run in a Worker, in tests and on the multiplayer host.
- Saves: any shape change bumps `SAVE_VERSION` in `src/core/save.ts`, adds a migration and a test. Old saves must always load.
- Storage access is always guarded (`src/core/storage.ts`).
- Before pushing: `npm test` and `npm run build` must pass.
- **Every pull request that reaches `main` bumps the minor version** (`npm version minor --no-git-tag-version`, which updates `package.json` and `package-lock.json`) and adds an entry at the top of `CHANGELOG.md` (owner request, 2026-11-29): the menu shows the version, so the owner can tell which features are deployed. CI fails a pull request whose version is not higher than `main`'s.
- Aircraft numbers are gameplay values, never claimed as real performance. Models are generic shapes, not copies of real designs.
- **No real names, ever** (owner decision, 2026-11-29, to avoid legal issues): no real aircraft names, designations (F-47, J-50…), program or manufacturer names in the game, its code identifiers, UI, saves or marketing. Use the invented names in `src/content/aircraft.ts` (Warden, Monolith, Ronin, Harrow, Warden-N). Real programs may appear only as background research in `docs/PRD.md`.
