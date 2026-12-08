# Surya Tasty Catering (STC) — Project Handoff

> **IF YOU ARE AN AI ASSISTANT STARTING A NEW THREAD: READ THIS FILE FIRST.**

## Where things are
- GitHub: https://github.com/zeuskevin6/surya-tasty-catering (branch `main`)
- **Live: the owner's Netlify site** (the real production host). `netlify.toml`
  pins the build (`npm run build` → `dist`). If Netlify is linked to this repo,
  each push to `main` rebuilds it; otherwise build and drop `dist/` (or a zip of
  its contents) into Netlify's deploys page.
- GitHub Pages mirror (kept as a backup): https://zeuskevin6.github.io/surya-tasty-catering/
  built by `.github/workflows/deploy.yml`. Enable only via Settings → Pages →
  Source = "GitHub Actions".
- Canonical/OG/JSON-LD/robots/sitemap URLs resolve at build time from `URL`
  (Netlify sets it), then `DEPLOY_PRIME_URL`, then `SITE_URL`, falling back to the
  Pages URL — see the `withSiteUrl` plugin in `vite.config.js`. No hard-coded host.
- Stack: Vite + React (JSX) + Tailwind CSS v4 + framer-motion + three / @react-three/fiber + lucide-react
- Run: `npm run dev` · Build: `npm run build` · Preview: `npm run preview`
- Deploy: push to `main` (Netlify Git link) or upload `dist/` in Netlify → Deploys

## Already built (do NOT rebuild from scratch)
- Single-page marketing site for a South Indian wedding/event caterer.
- 365-dish interactive menu: search, category tabs, quick filters, collapsible
  sub-categories (two-column at `lg`), add/remove, localStorage persistence,
  WhatsApp quote builder in a slide-over drawer.
- Sections: Header (scroll-spy nav), Hero, **ThaliSection**, DishMarquee, Specialties,
  MenuBuilder, EventGallery (lightbox), Founder, Contact, Footer, FloatingBottomBar,
  FloatingWhatsApp, QuoteDrawer, PageLoader, ScrollProgress.
- Premium dark-green/gold theme, alternating light/dark rhythm, `SectionHeading`,
  `OrnamentDivider`, `.btn-gold`/`.btn-ghost`.
- Mobile layer: fixed Call / WhatsApp / Menu dock (safe-area aware), sticky menu
  category bar, deferred search input, responsive WebP `srcset`, self-hosted
  variable fonts and 44px tap targets.
- Motion layer: framer-motion reveals, hero entrance, scroll-linked hero parallax,
  top scroll-progress bar, animated stat counters, dish-name marquee, pointer
  tilt (`TiltCard`, pointer-fine only), media parallax (`Parallax`),
  drawer/lightbox animations, full `prefers-reduced-motion` support.
- **3D layer**: `src/components/three/ThaliScene.jsx` — WebGL banana-leaf thali
  (three + @react-three/fiber, RoomEnvironment for brass reflections). Lazy chunk,
  desktop (`≥1024px`) + WebGL + motion-allowed only; scroll drives rotation.
  Mobile/reduced-motion gets the real food photo instead.
- Images: `public/assets/*.jpg` **plus** `*.webp` (1.98 MB → 1.04 MB). `FallbackImage`
  emits `<picture>` with a WebP source and the JPEG fallback. Regenerate with
  `npx sharp-cli` or any converter if a photo is replaced.
- SEO: OG/Twitter meta, canonical, JSON-LD `FoodEstablishment`, `robots.txt`,
  `sitemap.xml`, SVG favicon, `<noscript>` fallback.
- Asset URLs go through `import.meta.env.BASE_URL` in `siteConfig.js`, so the site
  works at a domain root *and* under `/surya-tasty-catering/`.

## Key files
- `src/config/siteConfig.js` — brand, phones, `whatsappNumber`, `whatsappMessage`, photo paths.
- `src/data/menuData.js` — 365 dishes (source of truth).
- `src/context/MenuSelectionContext.jsx` — selection state + localStorage.
- `src/lib/whatsapp.js` — WhatsApp message + link builders (every link pre-fills).
- `src/components/three/ThaliScene.jsx` — the 3D scene (primitives only, no model files).
- `src/index.css` — theme tokens, keyframes (marquee, shimmer, glow), utilities.

## Owner details (confirmed)
- Founder: **C.K. Buvaneshraj** · Kitchen & office: 25A, Kavetti Naidu Layout,
  1st Street, Udayampalayam Main Road, Sowripalayam, Coimbatore 641 028.
- Calls: **+91 81225 75551** · WhatsApp: **+91 99949 77825** (pre-filled message).
  Email: puvanesrajpuvanesvar@gmail.com.
- `yearsOfExperience` is still unset; the Founder section hides that badge until
  the owner supplies a number.
- Photos are the owner's real files in `public/assets/` — do not remove them.
- No prices, ratings, reviews or awards anywhere — keep it that way unless the
  owner supplies real ones.

## Hard constraints (do not violate)
- NO "100% Pure Veg" / "Pure Vegetarian" wording anywhere.
- Keep all 365 dishes verbatim; no truncation.
- No fake reviews / ratings / addresses / awards / prices.
- Founder + event photos are the owner's real files in `public/assets/`; replace by name.
- WhatsApp `919994977825`; every WhatsApp link pre-fills the message.
- Calls use `phoneNumber` (`918122575551`); never point `tel:` at the WhatsApp line.

## Verify before finishing
1. `npm run build` passes.
2. Every WhatsApp link opens `wa.me/919994977825?text=<message>`.
3. 375px and 320px: no horizontal scroll, clean tap targets, nothing overlapping.
4. Loader appears once, site renders after it.
5. 3D canvas renders on desktop and is absent under `prefers-reduced-motion`.
6. No "pure veg" text; 365 dishes intact.
