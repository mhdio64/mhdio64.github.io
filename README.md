# Mahdi Mohammadi — Portfolio

Bilingual (EN LTR / FA RTL) personal portfolio modeled as an interactive terminal workspace with **`PCB`** (default matte-slate & brushed-copper) and **`Crimson`** (`#d00202` obsidian) themes.

Live site: [https://mhdio64.github.io](https://mhdio64.github.io)

## Routes
- `/` — Overview (`mahdi@ops: ~` interactive hero, real metrics, featured projects including `Zap`, direct contact)
- `/projects` & `/projects/[slug]` — 7 Flagship Projects (`zeno`, `Zap`, `marko`, `ubuntu-debian-bootstrap`, `socialize`, `antigravity-manager`, `bigblue-downloader`) with bespoke SVG diagrams, real icons/screenshots, and Decision Logs sourced from each repo's `docs/adr/`
- `/systems` — Interactive Ops pipeline and stack matrix
- `/about` — Engineering philosophy (`KISS`, `Zero Trust`, atomic safety, BiDi), experience, education
- `/log` — GitHub activity feed (`mhdio64`) refreshed daily via GitHub Actions with static fallback snapshot
- `/resume` — Print/PDF-ready bilingual resume

## Deployment
Deployed automatically to **GitHub Pages** via [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) using Next.js static export (`output: 'export'`).

## Docs
- Domain vocabulary: [`GLOSSARY.md`](./GLOSSARY.md)
- Decisions: [`docs/adr/`](./docs/adr/)

## Commands
```bash
npm run dev
npm run typecheck
npm run build   # outputs static bundle to ./out
```
