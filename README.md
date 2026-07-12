# XARVEA Landing Page

Marketing landing page for **$XAVE** (XARVEA) — a community-driven Solana meme coin.
"Just a meme. Made to send."

🌐 https://xarvea.xyz

## Stack

- **Next.js 15** App Router + React 19 + TypeScript (strict)
- **Tailwind CSS v4**
- **React Three Fiber + drei** — interactive 3D token (`/token.glb`)
- **pnpm workspaces** (monorepo)
- No Docker, direct deploy

## Structure

```
apps/web/                    Marketing site (Next.js)
├── app/                     App Router pages + layout + SEO/JSON-LD
├── components/site/         Nav, Hero, TrustBar, About, Tokenomics, Roadmap,
│                            Community, FAQ, Footer, CopyButton
├── components/three/        R3F scene, GLTF loader decoders (DRACO + Meshopt)
├── lib/                     site-config, contract helpers
└── public/                  Hero bg, logo, token.glb (263KB), draco decoder, assets/

packages/shared/             Token constants (CA, socials, roadmap, FAQ)
docs/plans/                  LANDING_PAGE_PLAN.md
```

## Getting started

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # production build
pnpm lint
pnpm typecheck
```

## 3D token

- `apps/web/public/token.glb` (263 KB) — Draco-compressed, WebP textures, meshopt
- `apps/web/public/draco/` — WASM decoder runtime
- Behavior: drag to rotate (Y axis clamped), no pan, no zoom, slow auto-rotate
- Respects `prefers-reduced-motion`
- WebGL fallback when unavailable

## Asset pipeline

Source 3D model is kept locally at `./token.glb` (~94 MB, not in git).
To rebuild the optimized version:

```bash
gltf-transform optimize ./token.glb ./apps/web/public/token.glb \
  --texture-compress webp \
  --texture-size 512 \
  --simplify --simplify-error 0.005 \
  --compress draco
```

Hero background and logo: WebP variants live in `apps/web/public/`.
Original PNGs are in `.gitignore`.

## SEO

- Metadata + Open Graph + Twitter Card in `app/layout.tsx`
- JSON-LD: Organization, Product, FAQPage, BreadcrumbList
- `sitemap.xml` and `robots.txt` — TODO
