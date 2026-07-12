# XARVEA Landing Page Plan

## Objective
Build production-ready marketing landing page for $XAVE (XARVEA) meme coin.
Faithful to reference visual: dark green cosmic theme, sticky nav, hero with 3D token,
trust bar (5 metrics), tokenomics, roadmap, community, FAQ, footer.

## Scope
- apps/web: Next.js 15 App Router + TypeScript strict + Tailwind v4
- packages/shared: token constants (CA, supply, links)
- 3D token via @react-three/fiber + drei, OrbitControls (rotate only, no pan/zoom, autoRotate slow)
- Hero bg: nav-hero.png as full-width
- SEO: metadata, OG, JSON-LD organization/product/FAQ
- A11y: semantic landmarks, keyboard nav, focus states, prefers-reduced-motion
- Perf: dynamic import for 3D, lazy hero bg, font-display swap

## Sections (per landing-page.md order, condensed)
1. Sticky Nav (XAVE logo + HOME/ABOUT/TOKENOMICS/ROADMAP/COMMUNITY/FAQ + social + BUY TOKEN)
2. Hero (full-width bg image + 3D token overlay + headline + CTAs + CA copy)
3. Trust Bar (5 metrics from reference)
4. About (Xave mascot, lore)
5. Tokenomics (1B supply, 0% tax, LP locked, fair launch)
6. Roadmap (launch → graduate → listings → utility)
7. Community (socials, how to join)
8. FAQ (5-6 questions)
9. Footer

## Files
- apps/web/package.json
- apps/web/next.config.ts
- apps/web/tsconfig.json
- apps/web/postcss.config.mjs
- apps/web/app/layout.tsx
- apps/web/app/page.tsx
- apps/web/app/globals.css
- apps/web/components/site/Nav.tsx
- apps/web/components/site/Hero.tsx
- apps/web/components/site/TrustBar.tsx
- apps/web/components/site/About.tsx
- apps/web/components/site/Tokenomics.tsx
- apps/web/components/site/Roadmap.tsx
- apps/web/components/site/Community.tsx
- apps/web/components/site/FAQ.tsx
- apps/web/components/site/Footer.tsx
- apps/web/components/site/CopyButton.tsx
- apps/web/components/three/Token3D.tsx
- apps/web/components/three/TokenScene.tsx
- apps/web/components/three/SceneLoader.tsx
- apps/web/lib/site-config.ts
- apps/web/lib/contract.ts
- packages/shared/src/token.ts

## Dependencies
runtime: next@15 react@18 react-dom@18 three @react-three/fiber @react-three/drei zustand
dev: typescript @types/react @types/node @types/three tailwindcss@4 postcss autoprefixer eslint prettier

## Risks
- token.glb is 93MB — heavy for hero. Mitigate: dynamic import + Suspense + loading skeleton + low DPR.
- WebGL on mobile: graceful fallback image.
- pnpm install time on large project.

## Acceptance
- pnpm dev → / loads with hero
- 3D token visible, cursor drag rotates, auto-rotate slow, cannot pan/zoom
- Build passes (next build)
- LCP < 2.5s on local build
- Keyboard nav works on all interactive elements
