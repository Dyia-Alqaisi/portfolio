# Instructions for AI agents (Claude Code, Codex, Copilot, Gemini)

Portfolio of Dyia Alqaisi. Vite + vanilla JS + GSAP/Lenis. Deployed to GitHub Pages from `main`.

## Workflow — always
1. `git checkout main && git pull`, then `git checkout -b feat/<short-name>` (or `fix/`, `content/`, `docs/`). One branch per change.
2. Make the change. Run `npm run build` — it must pass.
3. Commit, push, `gh pr create`. Wait for CI (`gh pr checks --watch`), then `gh pr merge --merge --delete-branch`.
4. Never commit to `main` directly.

## Rules
- Text lives in `src/content/*.js` as `{ en, ar }`. Add both languages for new text. No `'` inside strings.
- Arabic copy stays gender-neutral (first-person verbs, role names as fields), unless Dyia says otherwise.
- Real facts and numbers only (CV, repos). Real assets only — never fake screenshots or invented metrics.
- Keep the design system in `src/styles/tokens.css`; both dark and light themes must work.
- Videos: compress to ~540px wide before adding to `public/media/`.

See `EDITING.md` for the file map.
