# GhanaFlix & TGMDB — System Architecture Blueprint

> **Status:** Baseline Approved (Phase 0)  
> **Working Name:** GhanaFlix (Streaming + Creators) & TGMDB (African Entertainment Database)  
> **Operating Constraint:** Zero-budget development & MVP, portable to paid infrastructure without rewrites.

---

## 1. Architectural Principles

1. **Modular Monolith First:** One deployable NestJS backend with strict domain boundaries (`auth`, `tgmdb`, `streaming`, `creators`, `entitlements`, `admin`). Avoid premature microservices while keeping modules cleanly extractable.
2. **Hybrid TGMDB Independence:** TGMDB owns its own PostgreSQL schema (`tgmdb`), NestJS module, OpenAPI spec, and versioned public REST API (`/api/v1/tgmdb/*`). GhanaFlix consumes TGMDB via an internal service interface that can later be swapped to HTTP without rewriting business logic.
3. **Separation of Control Plane & Media Plane:** The NestJS API handles metadata, auth, rights, entitlements, and moderation. Video bytes never flow through the application server in production; they are uploaded directly to object storage (presigned URLs) and delivered via CDN/HLS or official embeds.
4. **Provider Independence:** Storage, video transcoding/delivery, and future payment gateways sit behind TypeScript interfaces so providers can be swapped as traffic or budget changes.
5. **Solo + AI-Assisted Maintainability:** Single language (TypeScript) across Web, Admin, Backend, and shared packages to eliminate context switching and share validation/API contracts end-to-end.

---

## 2. Monorepo Layout (`pnpm` + Turborepo)

```text
GhanaFlix/
├── apps/
│   ├── web/                # Next.js (App Router) — Consumer Streaming, Creator Feed, TGMDB Web, PWA
│   ├── admin/              # Next.js (App Router) — Moderation, Production Co. Verification, Rights & TGMDB Queues
│   ├── api/                # NestJS — Modular Monolith REST API + OpenAPI + Background Workers
│   ├── mobile/             # (Phase 4+) React Native (Expo) — Android & iOS with encrypted offline downloads
│   └── desktop/            # (Future) Installable PWA first; Tauri wrapper if native desktop DRM/storage is needed
├── packages/
│   ├── shared/             # Shared TypeScript types, Zod schemas, enums, error codes
│   ├── db/                 # Drizzle ORM schemas (auth, ghanaflix, tgmdb), migrations, seed scripts
│   ├── api-client/         # Typed REST client generated from NestJS OpenAPI spec
│   ├── ui/                 # Shared React UI primitives (used by apps/web and apps/admin)
│   └── config/             # Shared ESLint, Prettier, TypeScript configs
├── docker/
│   └── docker-compose.yml  # Local PostgreSQL 16 (+ optional Redis/MinIO for local dev)
├── docs/                   # Architecture, DB schema, video/rights, roadmap
├── package.json
├── pnpm-workspace.yaml
└── turbo.json
```

---

## 3. High-Level System Diagram

```mermaid
flowchart TB
    subgraph Clients["Client Applications"]
        Web["Web App + PWA<br/>(Next.js)"]
        Admin["Admin Portal<br/>(Next.js)"]
        Mobile["Mobile Apps<br/>(Future: Expo / RN)"]
        External["External Developers<br/>(TGMDB Public API)"]
    end

    subgraph Backend["NestJS Modular Monolith (apps/api)"]
        GW["API Gateway / Guards<br/>(JWT, RBAC, API Keys, Rate Limit)"]
        AuthMod["auth module<br/>(Argon2id, JWT, Refresh, Devices)"]
        TGMDBMod["tgmdb module<br/>(People, Titles, Credits, Moderation)"]
        StreamMod["streaming module<br/>(Catalog, Playback, Offline Licenses)"]
        CreatorMod["creators module<br/>(Vertical Feed, Clips, Engagement)"]
        RightsMod["rights & entitlements<br/>(Geo-Licensing, Release Windows, Access)"]
        MediaMod["media abstraction<br/>(FFmpeg Worker, R2, YouTube, Bunny/CF)"]
    end

    subgraph Data["Data & Media Infrastructure"]
        PG[("PostgreSQL 16<br/>Schemas: auth | ghanaflix | tgmdb")]
        R2[("Cloudflare R2 / Local FS<br/>Originals, HLS Segments, Images")]
        YT["Official YouTube Embeds<br/>(Eligible Free Catalogue)"]
    end

    Web & Admin & Mobile --> GW
    External --> GW
    GW --> AuthMod & TGMDBMod & StreamMod & CreatorMod & RightsMod
    StreamMod & CreatorMod --> MediaMod
    AuthMod & TGMDBMod & StreamMod & CreatorMod & RightsMod --> PG
    MediaMod --> R2
    MediaMod -.-> YT
```

---

## 4. Core Technology Stack

| Layer | Technology | Rationale |
|---|---|---|
| **Language** | TypeScript (strict) | Single language across frontend, backend, admin, and shared packages |
| **Web & PWA** | Next.js (App Router) + React + Tailwind CSS | SSR/SEO for TGMDB & movie pages, PWA support for web offline downloads |
| **Admin Portal** | Next.js (App Router) | Custom workflows for video review, HLS preview, geo-rights timelines, TGMDB moderation |
| **Backend API** | NestJS + Fastify adapter | Enforced modular boundaries, RBAC guards, OpenAPI/Swagger generation |
| **Database** | PostgreSQL 16 (Neon free tier / Docker local) | Relational integrity for cast/crew graphs, territory rights, and entitlements |
| **ORM** | Drizzle ORM | Lightweight, SQL-first, native PostgreSQL multi-schema support, zero runtime bloat |
| **Auth & Security** | Self-hosted NestJS (`argon2`, JWT + rotating DB refresh tokens, scoped API keys) | Zero per-MAU cost, full control over device limits & roles |
| **Video Processing** | Local FFmpeg worker (Phase 1–3) behind `MediaProvider` interface | Zero-budget dev; swappable to Bunny Stream or Cloudflare Stream |
| **Object Storage** | Cloudflare R2 (10 GB free, \$0 egress) + local FS adapter for offline dev | Eliminates bandwidth bills during MVP |
| **Search** | PostgreSQL Full-Text Search + `pg_trgm` | Zero extra infra cost; migrate to Meilisearch/OpenSearch only at scale |
| **Caching / Queues** | PostgreSQL-backed job queue (`pg-boss`) initially | Defers Redis until proven load requires it |

---

## 5. Multi-Platform Strategy

- **Web First (Phase 1–3):** Responsive Next.js app with installable PWA, adaptive HLS player (`hls.js`), and browser-managed offline storage (IndexedDB / Cache API) where supported.
- **Mobile Second (Phase 4+):** React Native (Expo) inside `apps/mobile`, consuming `packages/api-client` and `packages/shared`. Native encrypted offline downloads managed inside app sandbox.
- **Desktop & Smart TV (Future):** Desktop users start with the installable Web PWA; if native OS-level offline DRM or hardware acceleration is needed later, wrap with Tauri. Smart TVs consume the same versioned REST API.

---

## 6. Security & RBAC Model

| Role | Capabilities |
|---|---|
| `USER` | Browse TGMDB, stream free/entitled content, in-app offline downloads, submit TGMDB edits (moderated). Creator uploads disabled by default until admin-activated. |
| `CREATOR` | All `USER` permissions + upload short-form skits/reviews/clips to Creator Feed (subject to moderation). |
| `PRODUCTION_COMPANY` | Verified organization account. Upload full-length movies, trailers, BTS; propose territory rights & release windows; view analytics. |
| `MODERATOR` | Review TGMDB community submissions, moderate Creator Feed content, verify metadata. |
| `ADMIN` | Full platform control: verify production companies, approve/publish movies, manage territory rights, grant entitlements, activate user creator uploads, manage TGMDB API keys. |
