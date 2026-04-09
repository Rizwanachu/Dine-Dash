# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Artifacts

### Kochikar Restaurant Website (`artifacts/kochikar`)
- **Type**: react-vite (frontend-only, no backend)
- **Preview Path**: `/` (root)
- **Purpose**: Premium restaurant website for Kochikar — a Kerala-Arabian fusion restaurant in Warsaw, Poland
- **Features**:
  - Full-page single-page application with 9 sections
  - Hero with cinematic AI-generated background, gold KOCHIKAR logo, taglines
  - About section with brand story
  - Signature menu section with 5 featured dish cards + AI-generated food photos
  - Full menu with tabbed categories (Starters, Main Course, Breads, Curries, Drinks) with prices in zł
  - Online ordering section with Bolt Food & Uber Eats links
  - Gallery section with 6 AI-generated images and hover zoom effects
  - Reviews section with star ratings
  - Contact section with Google Maps embed (Warsaw), phone, email, hours
  - Sticky navbar with smooth scroll navigation and mobile hamburger menu
  - Floating "Order Now" button and WhatsApp contact button
  - Instagram link in navbar and footer
  - SEO meta tags (title, description, Open Graph)
  - Color scheme: Deep Brown (#3A1F14), Gold (#D4A55A), Cream (#F5E6C8)
  - Fonts: Playfair Display (serif headings), Lato (sans-serif body)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
