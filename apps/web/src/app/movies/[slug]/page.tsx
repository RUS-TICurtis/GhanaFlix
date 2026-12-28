'use client';

import { use, useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  Download,
  Globe,
  Play,
  Plus,
  Share2,
  Star,
} from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { AccessBadge } from '@/components/AccessBadge';
import { MovieRail } from '@/components/MovieRail';
import { formatRuntime, MOVIES } from '@/lib/mock-data';

type DetailTab = 'cast' | 'trailers' | 'similar' | 'rights';

export default function MovieDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const movie = MOVIES.find((m) => m.slug === slug) ?? MOVIES[0];
  const similar = MOVIES.filter((m) => m.slug !== movie.slug).slice(0, 6);
  const [tab, setTab] = useState<DetailTab>('cast');

  return (
    <div className="min-h-screen bg-obsidian pb-20">
      <Navbar />

      {/* Cinematic Header */}
      <section className="relative min-h-[540px] w-full overflow-hidden pt-28 pb-14">
        <img
          src={movie.backdropUrl}
          alt={movie.title}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/88 to-obsidian/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-obsidian/60" />

        <div className="relative mx-auto max-w-[1440px] px-6 lg:px-10">
          <div className="max-w-2xl space-y-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald/15 border border-emerald/35 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-emerald">
                <Globe className="h-3 w-3" />
                Available in Ghana
              </span>
              <AccessBadge tier={movie.accessTier} />
            </div>

            <h1 className="font-display text-4xl font-extrabold tracking-tight text-text-primary sm:text-5xl">
              {movie.title}
            </h1>

            <div className="flex flex-wrap items-center gap-3 text-sm text-text-secondary tabular-nums">
              <span>{movie.year}</span>
              <span>·</span>
              <span>{formatRuntime(movie.runtimeMinutes)}</span>
              <span>·</span>
              <span className="rounded border border-white/15 px-1.5 py-0.5 text-xs text-text-primary">
                {movie.ratingAge}
              </span>
              <span>·</span>
              <span>{movie.availableQualities.at(-1)} HD</span>
              <span>·</span>
              <span>{movie.languages.join(' & ')}</span>
              <span className="flex items-center gap-1 font-semibold text-gold">
                <Star className="h-3.5 w-3.5 fill-gold" />
                TGMDB {movie.tgmdbRating.toFixed(1)}
              </span>
            </div>

            <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
              {movie.synopsis}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href={`/watch/${movie.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3 text-sm font-bold text-obsidian hover:bg-gold-hover transition-colors"
              >
                <Play className="h-4 w-4 fill-obsidian" />
                Watch Movie
              </Link>
              {movie.isDownloadable && (
                <Link
                  href="/downloads"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-surface/90 px-6 py-3 text-sm font-semibold text-text-primary hover:bg-surface-hover transition-colors"
                >
                  <Download className="h-4 w-4 text-emerald" />
                  Download (In-App · 720p)
                </Link>
              )}
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-5 py-3 text-sm font-semibold text-text-primary hover:bg-white/[0.12] transition-colors"
              >
                <Plus className="h-4 w-4" />
                My List
              </button>
              <button
                type="button"
                aria-label="Share movie"
                className="rounded-full border border-white/15 bg-white/[0.06] p-3 text-text-primary hover:bg-white/[0.12] transition-colors"
              >
                <Share2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Hulu-style Tabs */}
      <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
        <div className="flex items-center gap-8 border-b border-white/[0.08] overflow-x-auto no-scrollbar">
          {[
            { id: 'cast', label: 'Cast & Crew (TGMDB)' },
            { id: 'trailers', label: 'Trailers & BTS' },
            { id: 'similar', label: 'More Like This' },
            { id: 'rights', label: 'Rights & Info' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id as DetailTab)}
              className={`relative whitespace-nowrap pb-3.5 text-sm font-semibold transition-colors ${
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

        <div className="pt-8">
          {tab === 'cast' && (
            <div className="space-y-8">
              <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4">
                {movie.credits.map((credit) => (
                  <Link
                    key={`${credit.personId}-${credit.role}`}
                    href={`/tgmdb/people/${credit.personSlug}`}
                    className="group flex items-center gap-3.5 rounded-xl border border-white/[0.06] bg-surface p-3 hover:border-gold/40 transition-colors"
                  >
                    <img
                      src={credit.avatarUrl}
                      alt={credit.name}
                      className="h-14 w-14 rounded-lg object-cover"
                    />
                    <div className="min-w-0">
                      <p className="truncate font-display text-sm font-semibold text-text-primary group-hover:text-gold transition-colors">
                        {credit.name}
                      </p>
                      <p className="truncate text-xs text-text-secondary">
                        {credit.characterName ?? credit.role}
                      </p>
                      <p className="mt-1 text-[11px] font-medium text-gold/80">
                        View on TGMDB →
                      </p>
                    </div>
                  </Link>
                ))}
              </div>

              <div className="grid gap-4 rounded-xl border border-white/[0.08] bg-surface p-5 sm:grid-cols-4">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-text-muted">Studio</p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-text-primary">
                    {movie.studioName}
                    {movie.studioVerified && (
                      <CheckCircle2 className="h-4 w-4 text-emerald" />
                    )}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-text-muted">Source</p>
                  <p className="mt-1 text-sm font-medium capitalize text-text-primary">
                    {movie.acquisitionType.replace('_', ' ')}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-text-muted">Languages</p>
                  <p className="mt-1 text-sm font-medium text-text-primary">
                    {movie.languages.join(', ')}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-text-muted">Qualities</p>
                  <p className="mt-1 text-sm font-medium text-text-primary tabular-nums">
                    {movie.availableQualities.join(' · ')}
                  </p>
                </div>
              </div>
            </div>
          )}

          {tab === 'trailers' && (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {['Official Theatrical Trailer', 'Behind the Scenes: Accra Shoot', 'Director Commentary Clip'].map(
                (label, idx) => (
                  <Link
                    key={label}
                    href={`/watch/${movie.slug}`}
                    className="group overflow-hidden rounded-xl border border-white/[0.06] bg-surface hover:border-gold/40 transition-colors"
                  >
                    <div className="relative aspect-video">
                      <img
                        src={movie.backdropUrl}
                        alt={label}
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-obsidian/40 flex items-center justify-center">
                        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold text-obsidian">
                          <Play className="h-5 w-5 fill-obsidian ml-0.5" />
                        </span>
                      </div>
                    </div>
                    <div className="p-4">
                      <p className="font-display text-sm font-semibold text-text-primary">
                        {label}
                      </p>
                      <p className="mt-1 text-xs text-text-secondary tabular-nums">
                        {idx === 0 ? '2:18' : idx === 1 ? '4:42' : '1:35'} · Free
                      </p>
                    </div>
                  </Link>
                ),
              )}
            </div>
          )}

          {tab === 'similar' && (
            <div className="-mx-6 lg:-mx-10">
              <MovieRail title="More African Cinema" movies={similar} />
            </div>
          )}

          {tab === 'rights' && (
            <div className="max-w-2xl rounded-xl border border-white/[0.08] bg-surface p-6 space-y-4">
              <h3 className="font-display text-lg font-bold text-text-primary">
                Distribution Rights & Release Window
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                This production is licensed for streaming in{' '}
                <span className="font-semibold text-text-primary">
                  {movie.availableCountries.includes('*')
                    ? 'all regions globally'
                    : movie.availableCountries.join(', ')}
                </span>
                . Offline downloads are stored encrypted inside the GhanaFlix app and expire when the active licence or entitlement ends.
              </p>
              <div className="flex flex-wrap gap-2">
                {movie.availableCountries.map((c) => (
                  <span
                    key={c}
                    className="rounded-md border border-white/10 bg-obsidian px-3 py-1 text-xs font-semibold text-text-primary"
                  >
                    {c === '*' ? 'Global' : c}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
