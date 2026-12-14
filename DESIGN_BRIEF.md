# BOMÉ Dermatologic Clinic (English Flagship) — Design & Engineering Brief

## 1. Visual Thesis & Reference Synthesis
- **Client**: BOMÉ Dermatologic Clinic (`보메피부과`, Apgujeong Station Exit 4, Seoul), led by **Dr. Hyun-jung Kwon, M.D., Board-Certified Dermatologist**.
- **Reference Inspiration**: `https://reorbskin.com/` (REORB Dermatology) — serene architectural pacing, unhurried gallery whitespace, authoritative Board-Certified Specialist emphasis ("Top ~2% Board-Certified Dermatologists in Korea"), deep multi-section device & treatment detail pages, and medical journal/column architecture.
- **Original Identity**: We honor BOMÉ's real architectural palette and photography (limestone & plaster walls, sculptural winged relief around the BO/ME emblem, warm bronze signage, porcelain surfaces) without copying REORB's copy, brand marks, or templates.
- **Design Skills Enforced**:
  - `design-taste-frontend` (`uneven-photographs` gallery composition + strict house rules: <=2-line headlines, no decorative eyebrows, no 01/02/03 slop numbers, no thin decorative rules or 1px box grids, no purple/pink or Claude-terracotta slop, no glassmorphism pills, max 2 typefaces, crisp figure-ground contrast, >=4 real clinic photographs, real interactive live tool, `inspect.mjs` / `lint.mjs` zero-FAIL bar)
  - `editorial-service-booking` (lookbook pacing, interactive treatment/layer selector, practitioner evidence, location/hours visibility, calm appointment concierge)
  - `frontend-design` & `no-ai-design-slop` & `build-awwwards-quality-sites` (restrained single motion system — GSAP + Lenis with full `prefers-reduced-motion` fallback and zero-JS static readability).

## 2. Locked Palette & Typography Tokens
### Palette (Derived from BOMÉ's real Apgujeong clinic stone, travertine & bronze plaque)
- `--bg`: `#F5F2EE` (Warm Limestone Ivory — main ground)
- `--surface`: `#EAE3DA` (Architectural Plaster Sand — alternating surface steps)
- `--surface-white`: `#FFFFFF` (Crisp Studio Porcelain — essential for the 12 transparent device PNGs which carry dark brand headers)
- `--ink`: `#1B1816` (Deep Obsidian Espresso — primary readable text & decisive buttons)
- `--muted`: `#59504A` (Warm Taupe Umber — high-contrast secondary text, >= 4.5:1 on `#F5F2EE`)
- `--accent`: `#8C7261` (BOMÉ Architectural Bronze — active selection & subtle status markers)
- `--field-dark`: `#1A1816` / `--field-dark-ink`: `#F5F2EE` (Dark Specialist / Protocol contrast chapter)

### Typography (2 Families Max)
- Display / Editorial Serif: `Cormorant Garamond` (weights 400, 500, 600; tight editorial tracking `-0.025em`, line-height `0.95–1.08`)
- Body & UI Sans: `Plus Jakarta Sans` (weights 400, 500, 600; readable 16px–19px body, tabular figures for clinic hours & depths)

## 3. Core Architecture & Pages
1. `/` — Editorial Home:
   - Full-bleed architectural hero (clinic sculpture/reception & clear H1: *"Precision Dermatology, Designed for Natural Longevity"* + concise lead + single primary CTA).
   - BOMÉ Philosophy (`Balance · Optimize · Mindful · Elegance`) + **Live Anatomical Depth & Device Calibration Explorer** (the signature interactive live tool: switch Skin Depth / Concern Layer from Epidermis -> Dermis -> SMAS -> Muscle -> Diagnostics and see the exact BOMÉ devices & specialist protocol).
   - **Board-Certified Dermatologist Spotlight** (Dr. Hyun-jung Kwon portrait + signature SVG + Top ~2% Specialist authority + 7 Korean Dermatological Society memberships + KC Skin Clinical Research Center PI role).
   - **12 Medical Lasers & Systems Catalogue** (studio specimen presentation linking to 12 full detail pages + 4 Signature Protocols).
   - **Apgujeong Architectural Gallery** (uneven gallery composition of real Bome clinic interiors).
   - **Synced Korean Dermatology Journal Preview** (latest columns synced from domestic Korean posts).
   - **Practical Visit & FAQ** + **Appointment Concierge** + **Full-Bleed Footer**.
2. `/treatments` & `/treatments/[slug]` — Complete Medical Device Directory + 12 REORB-caliber Clinical Detail Pages (Overview, Indications, Depth/Tip Specs, Protocol Steps, Specialist Precision Note, Synergy Pairings, Post-Care, FAQ).
3. `/specialist` & `/about` — Deep Board-Certified Dermatologist profile, clinical research philosophy, B.O.M.E methodology, and clinic environment.
4. `/journal` & `/journal/[slug]` — Medical Journal & Column Category Hub (`All`, `Medical Columns`, `Device Science`, `Skin Barrier & Recovery`, `Clinic Updates`) connected to `scripts/sync_journal.py` (Naver Blog + WordPress `bomeskin.co.kr` + Korean Inbox ingestion).
5. `/visit` — Apgujeong Station Exit 4 guide, bilingual hours table, valet parking, KakaoTalk / Naver Reservation / Call concierges.

## 4. Disjoint Collaboration Split
- **Antigravity (Lead Architect)**: Asset extraction & visual QA, contract & design brief, integration, Playwright + `design-taste-frontend` visual inspection, static build & public external deployment.
- **Codex (`gpt-6.2-sol`)**: Rich clinical data (`src/data/clinic.ts`, `src/data/treatments.ts`), initial bilingual journal archive (`src/data/journal.json`), domestic-to-English journal sync pipeline (`scripts/sync_journal.py`), SEO/GEO/JSON-LD & `llms.txt` (`src/lib/seo.ts`, `public/llms.txt`, `public/robots.txt`).
- **Claude Code (`claude-opus-5-5`)**: Applied design-skill UI & motion craft (`src/app/globals.css`, `tailwind.config.ts`, `src/app/layout.tsx`, `src/components/*`, `src/app/**/page.tsx`).
