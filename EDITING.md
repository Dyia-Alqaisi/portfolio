# How to update the portfolio

Live site: https://dyia-alqaisi.github.io/portfolio/ (Arabic: `?lang=ar`)

Every change follows the same path:

```
main ──► feature branch ──► edit ──► pull request ──► CI build ✅ ──► merge ──► auto-deploy (~1 min)
```

`main` is always the live site. Never edit it directly.

## Where things are

| To change… | Edit this file |
|---|---|
| Name, links, phone, email, menu | `src/content/profile.js` |
| Hero text, rotating phrases, stats | `src/content/hero.js` |
| About, education, volunteering | `src/content/about.js` |
| Jobs | `src/content/experience.js` (newest at the top; `caseId` links a job to its case study) |
| Cloud solutions section | `src/content/cloud.js` |
| Projects | `src/content/projects.js` — `cases` (full case studies with screenshots, demo, results, limits), `more` (3 cards), `archive` |
| Project screenshots | `public/projects/<name>/` |
| Skills and certificates | `src/content/skills.js` |
| Contact text | `src/content/contact.js` |
| CV file | replace `public/Dyia_Alqaisi_CV.pdf` (keep the name) |
| Colors and fonts | `src/styles/tokens.css` |

Every text is written as `{ en: '…', ar: '…' }`. If you leave out `ar`, the Arabic page shows the English text.
Don't use the `'` character inside a text; use `’` instead.

## Option 1 — ask an AI agent (easiest)

Open this folder (`E:\portfolio`) in Claude Code or Codex and say what you want, e.g.
"add my new certificate X", "add project Y with this repo link", "change my title".
`AGENTS.md` tells the agent to use a branch, a PR and a merge.

## Option 2 — on your computer

```powershell
cd E:\portfolio
git checkout main
git pull
git checkout -b feat/add-new-project      # one branch per change
npm run dev                               # preview at http://localhost:5173
# ...edit files in src/content/...
git add -A
git commit -m "feat: add new project"
git push -u origin feat/add-new-project
gh pr create --fill                       # opens the pull request
gh pr checks --watch                      # wait for the green build
gh pr merge --merge --delete-branch       # merge -> site deploys automatically
git checkout main
git pull
```

Branch names: `feat/…` new things, `fix/…` corrections, `content/…` text-only updates, `docs/…` this guide.

## Option 3 — from the GitHub website (no install, works on the phone)

1. Open the file on github.com/Dyia-Alqaisi/portfolio (e.g. `src/content/skills.js`) and click the pencil.
2. Make the change, click **Commit changes…**, choose **Create a new branch … and start a pull request**.
3. Wait for the green check on the pull request, then **Merge pull request**.

## Adding things

- **Small project card**: copy one block in `more` in `projects.js`. `visual` is the drawn icon: `signals | grid | graph | chip | face | curve | arm | scan`.
- **Case study**: add screenshots to `public/projects/<name>/` and copy the Mu’ayin block in `projects.js` (`cases`).
- **New section**: create `src/sections/name.js` and add it to `src/sections/index.js`.

## The 3D particle system (motion)

- `src/gl/shapes.js` — the shapes: `core`, `network`, `signals`, `cloud`, `embedding`, `ring` (+ size/orientation in `SHAPE_META`).
- A section picks its shape with `data-shape="network"` (`data-shape="none"` fades it out for reading) and contains one empty `<div data-stage>`; the particles fly to that box.
- `data-shape-scrub` on a section = the previous shape transforms into this one while you scroll (hero → about).
- `src/gl/shaders.js` — look of the particles (size, pulses, glow). `src/lib/motion.js` — text reveals and scroll triggers.
- Users with "reduce motion" turned on get a still version automatically.

## If something breaks

- The PR check is red → the site was not changed. Open the check's log, fix on the same branch, push again.
- A merged change looks wrong → `git revert <commit>` on a new branch, PR, merge.
