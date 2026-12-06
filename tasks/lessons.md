# Lessons

Concise project-specific gotchas learned from sessions working in `noteware-dev`. Newest first.

## 2026-12-05 — Design polish, mobile 3D frustum, and scroll pacing
- **Mobile 3D HeroField (`src/app/components/HeroField.tsx`):** Keep `ROWS = 28` on mobile portrait viewports (`aspect ~ 0.46`). Dropping `ROWS` to `18` terminates the cube grid at `pz ≈ +5.1`, short of the bottom camera frustum (`z_hit ≈ +8.6`), causing a hard horizontal cutoff two-thirds down the screen. Scale down `COLS` (e.g., `18` vs `48`) to keep GPU instance count low without clipping the bottom edge.
- **Strict Tailwind v4 token reset (`src/app/globals.css`):** `@theme static` clears Tailwind's default `--color-*`, `--font-*`, `--text-*`, and `--shadow-*` scales (`initial`). Utilities that rely on those cleared scales (such as `text-red-500` or `shadow-md`) emit nothing, while explicit arbitrary values (such as `w-[37px]`) still emit. Always use semantic tokens (`--primary`, `--background`, `--card`, `--sidebar`, `--border`) or relative `oklch(from var(--...) ...)` for colors.
- **Logo mark hue drift (`src/app/globals.css`):** `.logo-mark` gradient should stay near `--primary`'s hue (`calc(h - 6)`); shifting hue by `+25` turns the cobalt mark indigo/periwinkle relative to buttons and headlines.
- **Sticky portfolio viewport fit (`src/app/components/Portfolio.tsx`):** Use `SCROLL_RATIO = 0.55` to prevent 7,000px+ scroll fatigue, and size `.portfolio-card` with `calc((100vh - 23.5rem) * 1.6)` so project titles, descriptions, and `Client` pills do not clip at the bottom of `1440×900` viewports.
- **Avoid count-up animations on SLA/latency metrics (`src/app/components/ProofOfCraft.tsx`):** Counting `99.9%` up from `0` briefly renders poor values (like `97.9% Uptime`) while scrolling past, and counting `< 200ms` upward makes latency appear to worsen. Use a static value with `ScrollReveal`.
