<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Key Files & Design System
- Design tokens (`nds-theme-flat`, Tailwind v4 with default color/font/shadow scales cleared): `src/app/globals.css`
- Homepage sections: `src/app/page.tsx`
- Audience landing pages (`/associations`, `/business-owners`): `src/app/components/AudiencePage.tsx`
- 3D hero grid: `src/app/components/HeroField.tsx`, `src/app/components/HeroSection.tsx`
- Portfolio data & horizontal scroll showcase: `src/app/work.ts`, `src/app/components/Portfolio.tsx`
- Repo gotchas & session lessons: `tasks/lessons.md`
