# Sri Dhanvanth — Player Profile

A gaming-style character-profile portfolio, built with Next.js (App Router), TypeScript, Tailwind CSS, and GSAP.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> **Note:** the first build/run downloads the Google Fonts used for the HUD type system (Chakra Petch, Rajdhani, JetBrains Mono), so an internet connection is required at build time.

## Editing your content

All resume content lives in **`data/profile.json`** — nothing is hardcoded in the components. Update your player info, skills, quests (projects), achievements, mission checklist, roadmap, and contact links there and the whole site updates automatically. Shapes are typed in `lib/types.ts`.

To wire up real project links, replace the `"#"` placeholders in `data/profile.json` under each quest's `links.github` / `links.demo`, and under `contact`.

## Structure

```
app/
  layout.tsx       — fonts + global shell
  page.tsx          — boot sequence + section assembly
  globals.css        — HUD visual system (scanlines, grid, glass, glow)
components/
  BootScreen.tsx      — cinematic system-initialization overlay
  HUDFrame.tsx        — persistent corner brackets, clock, section nav
  PlayerCard.tsx      — hero / player identity
  SkillTree.tsx       — categorized skill branches
  QuestLog.tsx        — projects as mission cards + briefing modal
  Achievements.tsx    — unlocked achievements + current mission checklist
  Roadmap.tsx         — scroll-drawn progression timeline
  PartyUp.tsx         — contact section
  SectionShell.tsx    — shared section heading wrapper
data/profile.json    — single source of truth for all content
lib/types.ts          — TypeScript interfaces for profile.json
lib/gsap.ts            — GSAP + ScrollTrigger plugin registration
```

## Build

```bash
npm run build
npm start
```
