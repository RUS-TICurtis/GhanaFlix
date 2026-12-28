'use client';

import { useState } from 'react';
import Link from 'next/link';
import { HardDrive, Lock, Play, Trash2 } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { MOVIES, OFFLINE_DOWNLOADS } from '@/lib/mock-data';
import type { QualityLabel } from '@ghanaflix/shared';

export default function DownloadsPage() {
  const [tab, setTab] = useState<'downloads' | 'watchlist' | 'history'>('downloads');
  const [defaultQuality, setDefaultQuality] = useState<QualityLabel>('720p');
  const [downloads, setDownloads] = useState(OFFLINE_DOWNLOADS);

  const removeDownload = (id: string) => {
    setDownloads((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-obsidian pb-20">
      <Navbar solid />

      <main className="mx-auto max-w-[1440px] px-6 pt-28 lg:px-10">
        {/* Header + Storage Card */}
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-text-primary">
              My Library & Downloads
            </h1>
            <p className="mt-1 text-sm text-text-secondary">
              In-app offline playback, saved watchlist, and viewing history.
            </p>
          </div>

          <div className="w-full max-w-sm rounded-xl border border-white/[0.08] bg-surface p-4">
            <div className="flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-text-primary">
                <HardDrive className="h-3.5 w-3.5 text-gold" />
                Browser PWA Storage
              </span>
              <span className="tabular-nums text-text-secondary">3.4 GB / 10 GB</span>
            </div>
            <div className="mt-2.5 h-1.5 w-full rounded-full bg-white/10">
              <div className="h-full w-[34%] rounded-full bg-gold" />
            </div>
            <div className="mt-3 flex items-center justify-between text-xs">
              <span className="text-text-secondary">Default download quality</span>
              <select
                value={defaultQuality}
                onChange={(e) => setDefaultQuality(e.target.value as QualityLabel)}
                className="rounded-md border border-white/10 bg-obsidian px-2 py-1 text-xs font-semibold text-text-primary focus:border-gold focus:outline-none"
              >
                <option value="1080p">1080p HD</option>
                <option value="720p">720p HD</option>
                <option value="480p">480p SD</option>
                <option value="360p">360p Data Saver</option>
              </select>
            </div>
          </div>
        </div>

        {/* Segmented Tabs */}
        <div className="mt-8 flex items-center gap-6 border-b border-white/[0.08]">
          {[
            { id: 'downloads', label: `Offline Downloads (${downloads.length})` },
            { id: 'watchlist', label: 'My Watchlist' },
            { id: 'history', label: 'Watch History' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id as typeof tab)}
              className={`relative pb-3 text-sm font-semibold transition-colors ${
                tab === item.id
                  ? 'text-gold'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              {item.label}
              {tab === item.id && (
                <span className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-gold" />
              )}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="mt-8">
          {tab === 'downloads' && (
            <div className="grid gap-5 md:grid-cols-2">
              {downloads.map((dl) => (
                <div
                  key={dl.id}
                  className="flex flex-col sm:flex-row overflow-hidden rounded-xl border border-white/[0.08] bg-surface hover:border-gold/40 transition-colors"
                >
                  <div className="relative aspect-video sm:w-52 shrink-0">
                    <img
                      src={dl.backdropUrl}
                      alt={dl.title}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute left-2.5 top-2.5 rounded bg-emerald/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-obsidian">
                      Ready Offline
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <h3 className="font-display text-base font-bold text-text-primary">
                        {dl.title}
                      </h3>
                      <p className="mt-1 text-xs text-text-secondary tabular-nums">
                        {dl.quality} · {dl.sizeLabel} · Expires in {dl.expiresInDays} days
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between gap-2">
                      <Link
                        href={`/watch/${dl.movieSlug}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-gold px-4 py-2 text-xs font-bold text-obsidian hover:bg-gold-hover transition-colors"
                      >
                        <Play className="h-3.5 w-3.5 fill-obsidian" />
                        Watch Offline
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeDownload(dl.id)}
                        aria-label={`Delete ${dl.title}`}
                        className="rounded-full p-2 text-text-muted hover:bg-crimson/15 hover:text-crimson transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab !== 'downloads' && (
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
              {MOVIES.slice(0, 5).map((m) => (
                <Link key={m.id} href={`/movies/${m.slug}`} className="group block">
                  <div className="aspect-[2/3] overflow-hidden rounded-lg border border-white/[0.06] bg-surface">
                    <img
                      src={m.posterUrl}
                      alt={m.title}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <p className="mt-2 truncate font-display text-sm font-semibold text-text-primary group-hover:text-gold">
                    {m.title}
                  </p>
                  <p className="text-xs text-text-secondary tabular-nums">{m.year}</p>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Encryption Notice */}
        <div className="mt-10 flex items-center gap-3 rounded-xl border border-white/[0.08] bg-surface/60 p-4 text-xs text-text-secondary">
          <Lock className="h-4 w-4 shrink-0 text-gold" />
          <span>
            Offline downloads are encrypted inside your browser for in-app GhanaFlix playback and automatically respect active distribution licences and entitlement periods.
          </span>
        </div>
      </main>
    </div>
  );
}
