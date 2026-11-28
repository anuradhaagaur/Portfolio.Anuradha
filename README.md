# The Impossible Space — Anuradha Gaur

Immersive surreal-architectural developer portfolio for **Anuradha Gaur** (B.Tech CSE, Newton School of Technology, ADYPU), featuring a 3D WebGL architectural environment, verified open-source engineering log (`S-AI-Projects/exercism-javascript`), evidence-backed technical arsenal, and automatic GitHub repository synchronization.

## Architecture Overview

- **Layer 1 — Curated Featured Projects (`src/data/curatedProjects.ts`)**: Editorial documentation and custom interactive visuals for **SURAAG AI**, **AAVRAN AI (`packwise-ai`)**, **PITSTOP.EV**, **KWIKO**, and **TravelMind.AI**.
- **Layer 2 — Automatic GitHub Repository Sync (`src/services/githubSync.ts`)**:
  - Dynamically queries `https://api.github.com/users/anuradhaagaur/repos?per_page=100&sort=updated`.
  - Inspects `README.md` via `raw.githubusercontent.com` (zero REST rate-limit impact) and classifies repositories conservatively.
  - Caches results in `localStorage` (15-minute TTL) and falls back gracefully to `public/data/github-sync.json` if rate-limited or offline—never wiping valid data.
  - Excludes forks, archived, empty, and practice repos by default via configurable filters.
- **Automated GitHub Actions Sync (`.github/workflows/sync-github.yml`)**:
  - Runs `scripts/sync-github.mjs` every 6 hours (`cron: '0 */6 * * *'`) and via manual `workflow_dispatch`, refreshing `public/data/github-sync.json`.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Optional Certificate & Resume Assets

Place original image/PDF files at the paths below to render them automatically:
- `public/assets/certificates/nst-vanguards.png`
- `public/assets/certificates/serpapi-feature.png`
- `public/assets/certificates/vestra-certificate.png`
- `public/assets/certificates/worldquant-gold.png`
- `public/assets/certificates/worldquant-silver.png`
- `public/assets/certificates/worldquant-bronze.png`
- `public/resume.pdf` (and set `resumeAvailable: true` in `src/data/profile.ts`)
