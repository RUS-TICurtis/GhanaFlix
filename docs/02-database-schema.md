# GhanaFlix & TGMDB — PostgreSQL Database Schema Blueprint

> **Engine:** PostgreSQL 16  
> **ORM:** Drizzle ORM (`packages/db`)  
> **Isolation Strategy:** Single PostgreSQL instance with three logical schemas: `auth`, `tgmdb`, and `ghanaflix`.

---

## 1. Schema Boundaries & Cross-Schema Rules

1. **`auth` schema:** Single source of truth for users, sessions, roles, organizations (production companies), devices, and TGMDB API keys.
2. **`tgmdb` schema:** Completely self-contained entertainment knowledge graph. **Must never** reference tables in `ghanaflix`. Only references `auth.users(id)` for audit/submission attribution.
3. **`ghanaflix` schema:** Streaming catalog, video assets, creator feed, territory rights, entitlements, and offline download leases. Links to `tgmdb.titles(id)` so every streamable movie, short film, or clip ties back to canonical TGMDB metadata.

---

## 2. `auth` Schema (Identity, Organizations & API Keys)

| Table | Key Columns | Purpose |
|---|---|---|
| `auth.users` | `id (uuid PK)`, `email (unique)`, `username (unique)`, `password_hash (argon2id)`, `role (enum)`, `creator_uploads_enabled (bool, default false)`, `country_code (char 2)`, `status (active/suspended)`, `created_at` | Unified user identity. `creator_uploads_enabled` supports day-1 readiness gated by admin activation. |
| `auth.refresh_tokens` | `id (uuid PK)`, `user_id (FK)`, `token_hash`, `device_id (FK)`, `expires_at`, `revoked_at` | Rotating refresh tokens with reuse detection. |
| `auth.devices` | `id (uuid PK)`, `user_id (FK)`, `device_fingerprint`, `platform (web/android/ios/desktop)`, `name`, `last_active_at` | Tracks active devices for offline download limits and session management. |
| `auth.organizations` | `id (uuid PK)`, `name`, `type (production_company/distributor)`, `country_code`, `verification_status (pending/verified/rejected)`, `verification_docs_json`, `verified_by (FK)`, `created_at` | Production companies & distributors. Must be `verified` before publishing movies. |
| `auth.organization_members` | `org_id (FK)`, `user_id (FK)`, `org_role (owner/manager/uploader)` | Allows multiple team members to manage a production company's catalog. |
| `auth.api_keys` | `id (uuid PK)`, `user_id (FK)`, `name`, `key_prefix`, `key_hash`, `scopes (text[])`, `rate_limit_rpm (int)`, `is_active`, `last_used_at` | Scoped API keys for external apps consuming the TGMDB Public API. |

---

## 3. `tgmdb` Schema (African Entertainment Database)

Designed for **pan-African scope** from day one, initially populated with Ghanaian and Nigerian entertainment.

```mermaid
erDiagram
    PEOPLE ||--o{ CREDITS : "has"
    TITLES ||--o{ CREDITS : "features"
    TITLES ||--o{ TITLE_COMPANIES : "produced_by"
    COMPANIES ||--o{ TITLE_COMPANIES : "produces"
    TITLES ||--o{ TITLE_GENRES : "tagged_with"
    GENRES ||--o{ TITLE_GENRES : "categorizes"
    SUBMISSIONS }o--|| TITLES : "proposes_changes_for"
    SUBMISSIONS }o--|| PEOPLE : "proposes_changes_for"
```

| Table | Key Columns | Purpose |
|---|---|---|
| `tgmdb.titles` | `id (uuid PK)`, `slug (unique)`, `title`, `original_title`, `title_type (movie/short_film/series/skit/documentary)`, `release_date`, `runtime_minutes`, `origin_country (char 2)`, `languages (text[])`, `synopsis`, `poster_url`, `backdrop_url`, `status (released/upcoming/in_production)`, `external_ids (jsonb: imdb, tmdb, youtube)` | Canonical record for any African film, series, or short. |
| `tgmdb.people` | `id (uuid PK)`, `slug (unique)`, `full_name`, `known_as (text[])`, `biography`, `birth_date`, `death_date`, `nationality (char 2)`, `profile_image_url`, `primary_departments (text[])` | Actors, directors, producers, writers, cinematographers, editors, composers — not locked to one profession. |
| `tgmdb.credits` | `id (uuid PK)`, `title_id (FK)`, `person_id (FK)`, `department (acting/directing/production/writing/camera/sound/editing)`, `role_name`, `character_name`, `billing_order (int)` | Many-to-many filmography graph supporting multiple roles per person on the same film. |
| `tgmdb.companies` | `id (uuid PK)`, `slug (unique)`, `name`, `country_code`, `logo_url`, `description`, `linked_org_id (uuid, nullable)` | Production houses & studios in the database (optionally linked to a verified `auth.organizations` account). |
| `tgmdb.title_companies` | `title_id (FK)`, `company_id (FK)`, `role (production/distribution/co_production)` | Links titles to studios/distributors. |
| `tgmdb.genres` | `id (serial PK)`, `slug (unique)`, `name` | Standardized genre taxonomy (Kumawood, Drama, Comedy, Action, etc.). |
| `tgmdb.title_genres` | `title_id (FK)`, `genre_id (FK)` | Many-to-many title genres. |
| `tgmdb.submissions` | `id (uuid PK)`, `submitted_by (FK auth.users)`, `entity_type (title/person/credit/company)`, `entity_id (uuid, nullable)`, `action (create/update/merge)`, `payload (jsonb)`, `status (pending/approved/rejected)`, `reviewed_by (FK)`, `review_notes`, `created_at` | Community contribution & moderation queue for TGMDB. |

---

## 4. `ghanaflix` Schema (Streaming, Creators, Rights & Entitlements)

| Table | Key Columns | Purpose |
|---|---|---|
| `ghanaflix.catalog_items` | `id (uuid PK)`, `tgmdb_title_id (FK tgmdb.titles, nullable)`, `organization_id (FK auth.organizations, nullable)`, `uploaded_by (FK auth.users)`, `category (movie/short_film/skit/parody/trailer/bts)`, `acquisition_type (licensed/partner/independent/youtube_embed)`, `publish_status (draft/in_review/approved/published/archived/takedown)`, `is_downloadable (bool)`, `created_at` | Central GhanaFlix publishable item linking streaming assets, rights, and TGMDB metadata. |
| `ghanaflix.media_assets` | `id (uuid PK)`, `catalog_item_id (FK)`, `provider (local_r2/youtube_embed/bunny_stream/cloudflare_stream)`, `source_key_or_url`, `hls_manifest_url`, `available_qualities (int[]: 144,240,360,480,720,1080)`, `duration_seconds`, `processing_status (pending/encoding/ready/failed)`, `metadata_json` | Provider-agnostic video asset record. Supports both hosted HLS and official YouTube embeds. |
| `ghanaflix.territory_rights` | `id (uuid PK)`, `catalog_item_id (FK)`, `country_codes (text[]: e.g. ['GH','NG'] or ['*'])`, `allow_streaming (bool)`, `allow_download (bool)`, `access_tier (free/subscription/early_access_rental)`, `is_exclusive (bool)`, `starts_at`, `ends_at` | Territory-aware licensing & release-window engine (e.g., paid early access → free/subscription transition). |
| `ghanaflix.entitlements` | `id (uuid PK)`, `user_id (FK auth.users)`, `entitlement_type (subscription/rental/early_access/admin_grant)`, `catalog_item_id (FK, nullable for subscriptions)`, `granted_by (FK, nullable)`, `starts_at`, `expires_at`, `status (active/expired/revoked)` | Unified access-control ledger. Works with admin grants & mock checkout in Phases 1–4, and Paystack/Stripe in Phase 5. |
| `ghanaflix.offline_leases` | `id (uuid PK)`, `user_id (FK)`, `device_id (FK auth.devices)`, `catalog_item_id (FK)`, `quality (int)`, `encryption_key_ref`, `expires_at`, `revoked_at` | Tracks in-app offline downloads per device, enforcing entitlement expiry and license revocation. |
| `ghanaflix.creator_posts` | `id (uuid PK)`, `creator_id (FK auth.users)`, `catalog_item_id (FK, nullable)`, `related_tgmdb_title_id (FK tgmdb.titles, nullable)`, `caption`, `post_type (skit/review/reaction/trailer/bts/clip)`, `duration_seconds`, `moderation_status (pending/approved/rejected)`, `created_at` | TikTok-style vertical movie feed posts, optionally linked to a full movie or TGMDB title. |
| `ghanaflix.creator_engagements` | `id (uuid PK)`, `post_id (FK)`, `user_id (FK)`, `type (like/save/share)`, `created_at` | Engagement tracking for the Creator Feed. |
| `ghanaflix.watch_history` | `user_id (FK)`, `catalog_item_id (FK)`, `progress_seconds`, `completed (bool)`, `updated_at` | Continue-watching state across web and mobile. |

---

## 5. Indexing & Search Strategy (Zero-Budget)

- Enable `pg_trgm` and `unaccent` extensions in PostgreSQL.
- GIN trigram indexes on `tgmdb.titles(title, original_title)` and `tgmdb.people(full_name)` for fast typo-tolerant search.
- Composite B-tree indexes on `ghanaflix.territory_rights(catalog_item_id, starts_at, ends_at)` and `ghanaflix.entitlements(user_id, status, expires_at)` for sub-10ms playback authorization checks.
