# GhanaFlix & TGMDB — Phased Implementation Roadmap & Roles

> **Execution Model:** Solo founder + AI-assisted development, structured so future contributors can plug into cleanly separated modules and apps.

---

## 1. Phased Delivery Plan

### Phase 1 — Foundation & Monorepo Setup
**Goal:** Working local/zero-budget dev environment with auth, database schemas, and admin shell.
- Initialize `pnpm` + Turborepo monorepo (`apps/api`, `apps/web`, `apps/admin`, `packages/db`, `packages/shared`, `packages/api-client`).
- Set up Docker PostgreSQL 16 + Drizzle ORM migrations for `auth`, `tgmdb`, and `ghanaflix` schemas.
- Implement NestJS `auth` module (Argon2id, JWT, rotating refresh tokens, RBAC guards, device tracking, organization verification).
- Scaffold Next.js `apps/web` and `apps/admin` with shared UI primitives and authenticated layouts.
- **Exit Gate:** Users and production companies can register, log in, and admins can verify organizations.

### Phase 2 — TGMDB (Database, Web & Public API)
**Goal:** Launch the African entertainment database and versioned public API as a standalone value pillar.
- Build NestJS `tgmdb` module: CRUD + search (`pg_trgm`) for titles, people, credits, companies, and genres.
- Build TGMDB community submission & admin moderation workflow (`tgmdb.submissions`).
- Implement scoped API keys (`auth.api_keys`), rate limiting, and interactive OpenAPI/Swagger docs at `/api/v1/tgmdb/docs`.
- Build TGMDB browse/search/detail pages in `apps/web` and moderation queues in `apps/admin`.
- **Exit Gate:** External apps can query Ghanaian/Nigerian actors, crew, and filmographies via API key, and community edits flow through moderation.

### Phase 3 — GhanaFlix Streaming MVP & Offline PWA
**Goal:** End-to-end movie publishing, territory-aware playback, and web offline downloads at \$0 infra cost.
- Implement `MediaProvider` interface with `LocalFfmpegR2Provider` (HLS 144p–1080p) and `YouTubeEmbedProvider`.
- Build `rights & entitlements` engine (territory checks, release windows, admin-granted entitlements, mock checkout).
- Build production company upload + admin approval pipeline.
- Build adaptive HLS video player (`hls.js`) with manual quality selector, continue-watching, and PWA in-app offline download manager.
- **Exit Gate:** Verified production companies can upload movies, admins can set territory rights and publish, and users can stream adaptively or download in-app on Web PWA.

### Phase 4 — Creator Ecosystem & Mobile Apps
**Goal:** TikTok-style movie feed and native Android/iOS apps.
- Finalize minimum duration rules for skits, parodies, and feed clips.
- Build `creators` module (vertical feed, likes/saves/shares, TGMDB title linking, moderation queue, admin toggle for `creator_uploads_enabled`).
- Scaffold `apps/mobile` (React Native / Expo) reusing `packages/shared` and `packages/api-client`, with native encrypted offline downloads.
- **Exit Gate:** Vertical creator feed live on web & mobile; mobile offline downloads respect entitlement expiry.

### Phase 5 — Monetization, Paid Media CDN & Scale
**Goal:** Real revenue and production-grade video delivery.
- Integrate **Paystack** (Ghana Mobile Money — MTN MoMo, Telecel, AT + cards) and **Stripe** (diaspora) behind the existing entitlement engine.
- Plug in `BunnyStreamProvider` or `CloudflareStreamProvider` for global/African CDN delivery.
- Add Redis caching/queues if PostgreSQL metrics show contention, plus analytics & creator payout dashboards.

---

## 2. Skills & Roles Map (Solo Now → Team Later)

| Role | Primary Ownership | Relevant Tech |
|---|---|---|
| **Full-Stack / Platform Engineer** *(You + AI initially)* | Monorepo, NestJS modules, Drizzle/PostgreSQL, Next.js Web & Admin | TypeScript, NestJS, Next.js, PostgreSQL, Docker |
| **Media & Streaming Engineer** *(Phase 3+)* | FFmpeg HLS ladder, R2/Bunny/CF Stream adapters, `hls.js`, PWA offline storage | FFmpeg, HLS, Cloudflare R2, Service Workers |
| **Mobile Engineer** *(Phase 4+)* | `apps/mobile` (Android & iOS), native player & encrypted offline downloads | React Native (Expo), TypeScript |
| **Content & Rights Operations** *(Business/Admin)* | Production company partnerships, YouTube rights clearance, TGMDB data curation & moderation | GhanaFlix Admin Portal |
