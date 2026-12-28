# GhanaFlix — Video Infrastructure, Offline Downloads & Rights Engine

> **Design Goal:** Deliver smooth adaptive streaming across variable African mobile/broadband networks at **\$0 during development/MVP**, while remaining cleanly upgradeable to paid video CDNs without rewriting the app.

---

## 1. Provider-Agnostic `MediaProvider` Interface

All video ingestion, transcoding, and playback URL generation in `apps/api` sits behind a single TypeScript interface:

```ts
export interface MediaProvider {
  createUploadTarget(input: { assetId: string; filename: string; maxBytes: number }): Promise<UploadTarget>;
  triggerProcessing(assetId: string): Promise<void>;
  getPlaybackManifest(input: { assetId: string; userId: string; countryCode: string; expiresInSec: number }): Promise<PlaybackManifest>;
  getDownloadPackage(input: { assetId: string; quality: number; leaseId: string }): Promise<DownloadPackage>;
  deleteAsset(assetId: string): Promise<void>;
}
```

### Provider Rollout Path
| Stage | Provider Implementation | Cost | Use Case |
|---|---|---|---|
| **MVP / Dev (Phase 1–3)** | `LocalFfmpegR2Provider` | **\$0** (R2: 10 GB free, \$0 egress) | Demo movies, short films, skits, trailers transcoded via local/worker FFmpeg into HLS segments on R2 |
| **MVP Free Catalogue** | `YouTubeEmbedProvider` | **\$0** | Official YouTube embeds for eligible free Ghanaian/Nigerian movies (strictly respecting YouTube ToS & rights holders — never scraped/re-hosted) |
| **Growth (Paid)** | `BunnyStreamProvider` or `CloudflareStreamProvider` | Pay-as-you-go | Managed global transcoding + African CDN PoPs once traffic/revenue justifies it |

---

## 2. Adaptive Bitrate (ABR) HLS Ladder

To support users on slow 3G mobile networks as well as broadband, every hosted video is transcoded into an HLS master playlist (`master.m3u8`) with both automatic adaptation and manual quality selection:

| Label | Resolution | Target Video Bitrate | Audio Bitrate | Target Network |
|---|---|---|---|---|
| Very Low | `144p` | 150 kbps | 48 kbps | Congested 2G/3G |
| Low | `240p` | 300 kbps | 64 kbps | Poor 3G |
| Standard | `360p` | 600 kbps | 96 kbps | Standard 3G / Data Saver |
| SD | `480p` | 1,100 kbps | 128 kbps | Stable 3G/4G |
| HD | `720p` | 2,400 kbps | 128 kbps | 4G / Broadband |
| Full HD | `1080p` | 4,500 kbps | 192 kbps | Fast Broadband |

- **Segment duration:** 4–6 seconds (HLS `.ts` or fMP4 `.m4s`) for fast startup and quick quality switching.
- **Web Player:** `hls.js` (with native HLS fallback on Safari/iOS).

---

## 3. In-App Offline Downloads (Web PWA + Mobile)

Downloads are **in-app only** (never raw unrestricted `.mp4` exports) and governed by `ghanaflix.offline_leases`.

### Web (Installable PWA)
- Uses **Service Worker + IndexedDB / Cache Storage** to store selected-quality HLS segments encrypted with a per-lease key fetched on lease creation.
- Checks `offline_leases.expires_at` and entitlement status whenever online; expired or revoked leases are purged and blocked from playback.
- Displays storage usage and lets users pick download quality (e.g., 360p vs 720p) and delete downloads.
- *Browser constraint:* Storage quotas and eviction vary by browser (Chrome/Edge desktop & Android are strongest; Safari has stricter eviction), so the UI surfaces clear compatibility guidance.

### Mobile (Phase 4+ React Native / Expo)
- Downloads HLS segments into app-private sandboxed storage encrypted with device-bound keys.
- Enforces max active offline devices per user via `auth.devices` and `ghanaflix.offline_leases`.

---

## 4. Territory Rights & Entitlement Authorization Flow

Every playback or download request passes through a single **Playback Authorization Service**:

```mermaid
flowchart LR
    Req["Playback / Download Request"] --> Geo["Resolve User Country<br/>(CF-IPCountry / GeoIP)"]
    Geo --> Rights["Check ghanaflix.territory_rights<br/>(Country + Active Window)"]
    Rights -->|Restricted| DenyGeo["403: Not available in your region"]
    Rights -->|Allowed| Tier{"Access Tier?"}
    Tier -->|Free| Issue["Issue Short-Lived Signed URL / Lease"]
    Tier -->|Subscription / Early Access| Ent["Check ghanaflix.entitlements<br/>(Active & Unexpired)"]
    Ent -->|No Entitlement| DenyPay["402: Entitlement Required"]
    Ent -->|Valid| Issue
```

### Release Window Example
A single movie can have multiple rows in `ghanaflix.territory_rights`:
1. **Window 1 (Days 1–30, GH & NG):** `early_access_rental`, streaming only.
2. **Window 2 (Days 31–180, GH & NG):** `subscription`, streaming + offline download.
3. **Window 3 (Day 181+, `*` Global):** `free`, streaming + offline download.

---

## 5. Content Publishing & Moderation Workflow

1. **Production Companies:** Register → submit verification docs → Admin verifies (`auth.organizations.verification_status = 'verified'`) → upload movie/trailer/BTS + propose territory rights → Admin reviews & approves → `publish_status = 'published'`.
2. **Ordinary Users (Creator Feed):** Account created with `creator_uploads_enabled = false` → Admin activates creator access → user uploads skit/review/clip (subject to minimum duration rule, TBD) → Moderation queue → Published to Creator Feed.
3. **Free YouTube Movies:** Admin or verified partner links official YouTube video ID under `acquisition_type = 'youtube_embed'` → stored with explicit rights-holder attribution → rendered via official YouTube Player API without downloading/re-hosting.
