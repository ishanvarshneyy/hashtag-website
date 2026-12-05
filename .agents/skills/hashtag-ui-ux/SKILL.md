---
name: hashtag-ui-ux
description: UI/UX design system and quality standards for the Hashtag Official web app (Win95 + Neo-Brutalist Retro Web). Use when building, styling, auditing, or upgrading any page, component, modal, or interaction in this repository.
---

# Hashtag Official — UI/UX Design Skill

This repository uses a **Win95 + Neo-Brutalist Retro Web** design language on React 18, TypeScript, Tailwind CSS v3, Framer Motion, and GSAP. Every new or updated UI must preserve this identity while meeting modern accessibility, responsiveness, and tactile interaction standards.

## 1. Design Tokens & Surfaces

- **Color Palette** (from `tailwind.config.js` & `src/index.css`):
  - Canvas base: `#F5F0DC` (`bg-base`) with 16px dot grid.
  - Window surface: `#FFFDF5` (`bg-container`) or `#FFFFFF` (`bg-bright`).
  - Win95 chrome: `#D4D0C8` (`bg-hi`) with bevel shadows (`shadow-win95`, `shadow-win95-in`).
  - Primary: `#3116E4` (`primary` — electric cobalt blue).
  - Secondary: `#DCFF02` (`secondary` — acid lime; always pair with `#111111` ink, never white text).
  - Tertiary: `#FF34B1` (`tertiary` — hot pink) and `#C3006C` (`tertiary-ink` for small text contrast on light surfaces).
  - Ink & Borders: `#111111` (`outline`, `text-primary`), `#2B2B2B` (`text-muted`), `#555555` (`text-faint`).
  - Error / Close chrome: `#D92B04` (`accent-red`), `#B80F0A` (`accent-crimson`).
- **Hard Shadows**: Use `shadow-retro` (`4px 4px 0px #111111`) and `shadow-retro-lg` (`8px 8px 0px #111111`). Never use soft blurred drop shadows on retro windows or buttons.
- **Typography**:
  - `font-hero` (`Bowlby One`): Hero display titles only. Pair with `drop-shadow-[3px_3px_0px_#111111]` or `4px`.
  - `font-pixel` (`Silkscreen`): Window titlebars, section headings, buttons, badges, stats (`tabular-nums`).
  - `font-body` / `font-mono` (`JetBrains Mono`): Body copy (`15px`–`16px`, `leading-relaxed`, `max-w-prose`), metadata labels, and code-style tags.

## 2. Layout & Window Architecture

- **Window Framing**: Group major sections inside `.win95-window` with a `.win95-titlebar` (`PROGRAM_NAME.EXE` + concise status/count badge).
- **Container Width**: Constrain page sections with `max-w-7xl mx-auto` and responsive horizontal padding (`px-3 sm:px-6`).
- **Viewport Safety**: Use `min-h-[100dvh]` or `min-h-[100svh]` instead of `100vh` so mobile browser chrome never causes layout jumps.
- **Card Grid Alignment**: In multi-column card grids, use `flex flex-col justify-between` so CTAs and footers align cleanly across uneven content lengths.

## 3. Tactile Interactivity & Motion

- **Button Feedback**: Use `.btn-primary`, `.btn-ghost`, or `.win95-btn`. Hover shifts `+2px, +2px` with reduced shadow; active press collapses shadow to `0px` (`translate(4px, 4px)`).
- **Focus Accessibility**: Every interactive control (`a`, `button`, `input`, `textarea`, `select`, `[tabindex]`) MUST have a crisp, high-contrast `:focus-visible` indicator (2px–3px `#111111` or `#3116E4` outline with offset) so keyboard navigation is unmistakable.
- **Skip Link & Landmarks**: Include a keyboard-accessible "Skip to main content" link at the top of the app, semantic `<header>`, `<nav>`, `<main>`, and `<footer>` landmarks, and `aria-label` on icon-only buttons.
- **Modals & Drawers**: Support `Escape` to close, lock background scroll while open, return focus or trap focus sensibly, and dismiss on backdrop click.
- **Reduced Motion**: Respect `@media (prefers-reduced-motion: reduce)` and `<MotionConfig reducedMotion="user">`. Animate only `transform`, `opacity`, and `clip-path`.

## 4. States, Content & Polish

- **Loading, Empty & Error States**:
  - Show retro Win95 skeleton/status windows instead of blank screens.
  - Empty filter/search results must render a helpful Win95 empty-state window with a one-click reset action.
  - Forms must validate inline with clear, direct error messages (never `window.alert()`).
- **Navigation Clarity**:
  - Active routes must be visually distinct (`bg-secondary` + `shadow-retro` + `aria-current="page"`).
  - Detail pages (`/events/:id`, `/blogs/:id`) and 404/unknown routes must provide clear back-navigation and a branded 404 window rather than silently dumping users on Home.
- **Dynamic Chrome**: Keep status indicators (e.g., taskbar clock, address bar URL, active counts) accurate rather than hardcoded stale values where live data is cheap.

## 5. Verification Before Finishing

1. Run `npm run build` (`tsc && vite build`) to confirm zero TypeScript or bundle errors.
2. Check keyboard focusability, mobile overflow (`overflow-x-clip`), contrast on colored backgrounds (`#111111` on `#DCFF02` / `#FF34B1`; `#FFFFFF` on `#3116E4`), and reduced-motion behavior.
