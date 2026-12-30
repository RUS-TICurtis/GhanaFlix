# GhanaFlix Changelog

## 2026-12-28 — Phase 1 Web Frontend (`apps/web`)
- Scaffolded npm workspaces monorepo (`package.json`, `packages/shared`, `apps/web`).
- Added shared domain TypeScript contracts in `packages/shared/src/index.ts`.
- Implemented **GhanaFlix Cinema Dark** design system tokens (`globals.css`, Outfit + Inter Google Fonts in `layout.tsx`).
- Built all 9 core web routes matching the Stitch designs:
  - `/` — Home Streaming Hub (Hero Billboard + poster rails)
  - `/auth` — Sign In / Create Account + Studio Partner link
  - `/profiles` — Netflix-style Profile Selector
  - `/movies/[slug]` — Movie Detail with Cast (TGMDB), Trailers, Similar, and Rights tabs
  - `/watch/[slug]` — Adaptive Video Player with TGMDB X-Ray drawer & HLS Quality Selector (`Auto`–`144p`)
  - `/downloads` — Web PWA Offline Downloads, storage meter, Watchlist & History
  - `/creators` — TikTok-style 9:16 Vertical Creator Feed with linked movies
  - `/tgmdb` — TGMDB African Entertainment Database Home & Search
  - `/tgmdb/people/[slug]` — TGMDB Person/Actor Profile with filterable filmography
- Verified clean `npm run typecheck` and `npm run build` (zero errors).

## 2026-12-28 — Admin & Studio Moderation Portal (`apps/admin`)
- Added `@ghanaflix/admin` workspace (Next.js 15 App Router, port `3001`) using the **GhanaFlix Cinema Dark** design system.
- Built persistent sidebar navigation (`AdminSidebar.tsx`) and 6 admin routes:
  - `/` — Movie Publishing & Territory Rights Queue (KPI cards, filters, interactive Approve/Reject/Preview actions)
  - `/studios` — Production Companies & Distributors verification queue
  - `/rights` — Territory Rights & Release Windows overview
  - `/tgmdb` — TGMDB Community Submissions moderation queue
  - `/creators` — Creator Moderation & per-account `creator_uploads_enabled` toggles
  - `/api-keys` — TGMDB Public API Keys management (scoped keys, rate limits, revoke/restore)
- Added `dev:admin`, `build:admin`, `build:all`, and `typecheck:admin` scripts to root `package.json`.
- Verified clean `npm run typecheck:admin` and `npm run build:admin` (zero errors).

## 2026-12-30 — Backend API & Database Layer (`apps/api` + `packages/db`)
- Added `docker/docker-compose.yml` (PostgreSQL 16 Alpine with healthcheck and persistent volume) and `.env.example`.
- Created `@ghanaflix/db` with Drizzle ORM multi-schema PostgreSQL definitions:
  - `auth`: `users`, `devices`, `refresh_tokens`, `organizations`, `organization_members`, `api_keys`
  - `tgmdb`: `titles`, `people`, `credits`, `companies`, `title_companies`, `genres`, `title_genres`, `submissions`
  - `ghanaflix`: `catalog_items`, `media_assets`, `territory_rights`, `entitlements`, `offline_leases`, `creator_posts`, `creator_engagements`, `watch_history`
- Created `@ghanaflix/api` NestJS modular monolith (`api/v1` global prefix, Swagger/OpenAPI at `/api/v1/docs`):
  - `HealthModule` (`GET /api/v1/health`)
  - `AuthModule` (Node built-in `scrypt` password hashing, HMAC-SHA256 JWT + rotating refresh tokens, `JwtAuthGuard`, `TgmdbApiKeyGuard`)
  - `TgmdbModule` (hybrid-isolated public API for titles, people, and search)
  - `MediaModule` (provider-agnostic `MediaProvider` interface with `LocalFfmpegR2Provider` and `YouTubeEmbedProvider`)
  - `StreamingModule` (catalog + territory-aware playback authorization)
- Added `dev:api`, `build:api`, `typecheck:api`, `typecheck:db`, `db:generate`, and `db:push` scripts to root `package.json`.
- Verified clean `typecheck:db`, `typecheck:api`, and `build:api` (zero errors).
