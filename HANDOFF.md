# Surya Tasty Catering (STC) — Project Handoff

> **IF YOU ARE AN AI ASSISTANT STARTING A NEW THREAD: READ THIS FILE FIRST, then activate the skills in "Skills to activate" BEFORE writing any code.**

## Where things are
- Project folder: `D:\Vibe Codded  Projects\Suriya SIR`
- GitHub: https://github.com/zeuskevin6/surya-tasty-catering (private, account `zeuskevin6`, branch `main`, pushed & up to date)
- Stack: Vite + React (JSX) + Tailwind CSS v4 + framer-motion + lucide-react
- Run: `npm run dev`  ·  Build: `npm run build`  ·  Deploy: drag `dist/` onto Netlify

## Already built (do NOT rebuild from scratch)
- Single-page marketing site for a South Indian wedding/event caterer.
- 365-dish interactive menu: search, category tabs, quick filters, collapsible sub-categories, add/remove, localStorage persistence, WhatsApp quote builder in a slide-over drawer.
- Sections: Header, Hero, Specialties, MenuBuilder, EventGallery (lightbox), Founder, Contact, Footer, FloatingBottomBar, FloatingWhatsApp.
- Real photos bundled locally in `public/assets/` (founder.jpg, event-1..6.jpg, food-*.jpg, hero.jpg). Founder original = `assets-source/founderreal.png` (kept out of the build).
- Premium redesign (2026): dark-green/gold cinematic theme, dark header, centered hero with gold shimmer + ornament, alternating light/dark section rhythm, shared `SectionHeading`/`OrnamentDivider`, `.btn-gold`/`.btn-ghost`, labelled WhatsApp pill.
- Mobile-first pass: floating WhatsApp hides over the hero on phones, safe-area padding, 44px targets, no horizontal scroll at 320/375.
- Images optimized for web (3.2MB → ~2.0MB); unused 2.4MB original moved out of `public/`.
- Motion layer exists (framer-motion): hero entrance + Ken Burns, scroll reveals, card hovers, drawer/lightbox/floating-bar animations, reduced-motion support.
- Owner details + WhatsApp number/message centralized in `src/config/siteConfig.js`.

## Key files
- `src/config/siteConfig.js` — brand, phones, `whatsappNumber`, `whatsappMessage`, `founderPhoto`, `eventPhotos`, `heroImage`, `foodPhotos`.
- `src/data/menuData.js` — 365 dishes (source of truth).
- `src/context/MenuSelectionContext.jsx` — selection state + localStorage.
- `src/lib/whatsapp.js` — WhatsApp message + link builders.
- `src/components/…` — all UI. `src/index.css` — theme tokens + keyframes.

## Skills to activate FIRST (in this order, before coding)
1. `design` — motion, interaction, responsive, hero, surface refinement (primary).
2. `design-taste-frontend` — anti-slop bar, motion layer rules, hero/photo principles.
3. `web-design-guidelines` — accessibility & mobile-compliance review.

## PENDING WORK (do all, then build + commit + push) — ✅ COMPLETED
1. **Pre-filled WhatsApp message EVERYWHERE. — DONE** `src/lib/whatsapp.js` now exports `whatsappLink(message?)`; Hero, Header (desktop + mobile nav), Contact card, FloatingWhatsApp and the drawer all use it. `buildWhatsAppLink()` routes through it. Every `wa.me` link carries `?text=`.
2. **Better hero. — DONE** three-line headline with gold shimmer accent word, gold draw-in rule, radial gold glow, value-point row (365-dish menu / Live counters / Custom menus), richer stagger + reduced-motion aware.
3. **Motion + loading. — DONE** `src/components/PageLoader.jsx` branded STC monogram loader (once per session via sessionStorage, scroll lock, reduced-motion aware). Menu hint crossfade added.
4. **Mobile. — DONE** 44px tap targets across header, filters, drawer controls; safe-area insets on bottom bar + floating WhatsApp; drawer full-width; 320/375 layout audited.
5. **Interactive menu flow. — DONE** `MenuProgress` stepper in `MenuBuilder.jsx` (Browse → Add → Review → Send) with an animated "Review & Send" hint after the first dish is added; opens the drawer directly.

## Hard constraints (do not violate)
- NO "100% Pure Veg" / "Pure Vegetarian" wording anywhere.
- Keep all 365 dishes verbatim; no truncation.
- No fake reviews / ratings / addresses / awards / prices.
- Founder + event photos are the owner's real files in `public/assets/`; replace-by-name to update.
- WhatsApp `919994977825`; every WhatsApp link pre-fills the message.

## Verify before finishing
1. `npm run build` passes.
2. Every WhatsApp link (floating, hero, header, drawer) opens `wa.me/919994977825?text=<message>`.
3. Mobile 375px: no horizontal scroll, clean tap targets, nothing overlapping.
4. Loader appears once, site renders correctly after.
5. No "pure veg" text; 365 dishes intact.
