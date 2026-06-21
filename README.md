# Meghana Davuluri — Portfolio

An interactive portfolio for **Meghana Davuluri**, Full Stack & AI Engineer.

A title screen leads to a section hub, with dedicated pages for Projects, Skills, Experience, Credentials, and About. Includes an interactive FaceFind face-search demo, animated "how it works" diagrams, and an interactive terminal.

## Stack

- **Next.js 16** (App Router) · **React 19** · **TypeScript**
- **Tailwind CSS 4**
- **Motion** for animation
- Deployed on **Vercel**

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Structure

- `src/components/Game.tsx` — the shell (title / hub / sections, top bar)
- `src/components/levels/Sections.tsx` — the content of each section
- `src/components/sims/` — the FaceFind interactive demo + pipeline diagrams
- `src/lib/content.ts` — all portfolio content (projects, experience, skills…)
