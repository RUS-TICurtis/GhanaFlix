'use client';

import { use, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Check,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Settings,
  Subtitles,
  Users,
  Volume2,
} from 'lucide-react';
import { formatRuntime, MOVIES } from '@/lib/mock-data';
import type { QualityLabel } from '@ghanaflix/shared';

const QUALITY_OPTIONS: Array<{ value: 'auto' | QualityLabel; label: string }> = [
  { value: 'auto', label: 'Auto (720p)' },
  { value: '1080p', label: '1080p HD' },
  { value: '720p', label: '720p HD' },
  { value: '480p', label: '480p SD' },
  { value: '360p', label: '360p' },
  { value: '240p', label: '240p' },
  { value: '144p', label: '144p Data Saver' },
];

export default function WatchPlayerPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const movie = MOVIES.find((m) => m.slug === slug) ?? MOVIES[0];

  const [isPlaying, setIsPlaying] = useState(true);
  const [showXray, setShowXray] = useState(true);
  const [showQuality, setShowQuality] = useState(true);
  const [selectedQuality, setSelectedQuality] = useState<'auto' | QualityLabel>('auto');
  const [subtitlesOn, setSubtitlesOn] = useState(true);

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-black text-text-primary select-none">
      {/* Full-bleed Cinema Frame */}
      <img
        src={movie.backdropUrl}
        alt={movie.title}
        className="h-full w-full object-cover opacity-85"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black/85" />

      {/* Top Overlay */}
      <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6 py-5">
        <div className="flex items-center gap-4">
          <Link
            href={`/movies/${movie.slug}`}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-black/50 backdrop-blur-md border border-white/10 hover:border-gold/50 transition-colors"
            aria-label="Back to movie details"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <p className="font-display text-lg font-bold leading-tight">{movie.title}</p>
            <p className="text-xs text-text-secondary">
              {movie.studioName} · {selectedQuality === 'auto' ? 'Adaptive HLS' : selectedQuality}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowXray((v) => !v)}
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold backdrop-blur-md transition-colors ${
            showXray
              ? 'border-gold/50 bg-gold/15 text-gold'
              : 'border-white/15 bg-black/50 text-text-primary hover:bg-black/70'
          }`}
        >
          <Users className="h-3.5 w-3.5" />
          Cast in Scene (TGMDB)
        </button>
      </header>

      {/* Prime-style Collapsible X-Ray Cast Drawer */}
      {showXray && (
        <aside className="absolute left-6 top-24 z-20 w-72 rounded-xl border border-white/10 bg-obsidian/80 p-4 backdrop-blur-xl">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-wider text-gold">
              Cast in this scene
            </p>
            <span className="text-[10px] text-text-muted">Powered by TGMDB</span>
          </div>
          <div className="space-y-3">
            {movie.credits.slice(0, 3).map((person) => (
              <Link
                key={person.personId}
                href={`/tgmdb/people/${person.personSlug}`}
                className="flex items-center gap-3 rounded-lg p-1.5 hover:bg-white/[0.06] transition-colors"
              >
                <img
                  src={person.avatarUrl}
                  alt={person.name}
                  className="h-10 w-10 rounded-full object-cover"
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-text-primary">
                    {person.name}
                  </p>
                  <p className="truncate text-xs text-text-secondary">
                    {person.characterName ?? person.role}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </aside>
      )}

      {/* Quality Selector Popover */}
      {showQuality && (
        <div className="absolute bottom-24 right-6 z-30 w-52 rounded-xl border border-white/10 bg-obsidian/95 p-2 backdrop-blur-xl shadow-2xl">
          <p className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-text-muted">
            Stream Quality (HLS)
          </p>
          {QUALITY_OPTIONS.map((opt) => {
            const active = selectedQuality === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  setSelectedQuality(opt.value);
                  setShowQuality(false);
                }}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-gold/15 text-gold'
                    : 'text-text-secondary hover:bg-white/[0.06] hover:text-text-primary'
                }`}
              >
                <span>{opt.label}</span>
                {active && <Check className="h-3.5 w-3.5" />}
              </button>
            );
          })}
        </div>
      )}

      {/* Bottom Playback HUD */}
      <footer className="absolute inset-x-0 bottom-0 z-20 px-6 pb-6 pt-12">
        {/* Scrubber */}
        <div className="mb-3 flex items-center gap-3 text-xs tabular-nums text-text-secondary">
          <span>48:12</span>
          <div className="relative h-1.5 flex-1 rounded-full bg-white/20">
            <div className="h-full w-[58%] rounded-full bg-white/25" />
            <div className="absolute inset-y-0 left-0 w-[36%] rounded-full bg-gradient-to-r from-crimson to-gold" />
            <div className="absolute left-[36%] top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold shadow" />
          </div>
          <span>{formatRuntime(movie.runtimeMinutes)}</span>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setIsPlaying((v) => !v)}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-gold text-obsidian hover:bg-gold-hover transition-colors"
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? (
                <Pause className="h-5 w-5 fill-obsidian" />
              ) : (
                <Play className="h-5 w-5 fill-obsidian ml-0.5" />
              )}
            </button>
            <button type="button" aria-label="Rewind 10 seconds" className="text-text-secondary hover:text-text-primary">
              <RotateCcw className="h-5 w-5" />
            </button>
            <button type="button" aria-label="Forward 10 seconds" className="text-text-secondary hover:text-text-primary">
              <RotateCw className="h-5 w-5" />
            </button>
            <button type="button" aria-label="Volume" className="text-text-secondary hover:text-text-primary">
              <Volume2 className="h-5 w-5" />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSubtitlesOn((v) => !v)}
              className={`rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors ${
                subtitlesOn
                  ? 'border-gold/50 bg-gold/15 text-gold'
                  : 'border-white/15 text-text-secondary hover:text-text-primary'
              }`}
            >
              <Subtitles className="inline h-3.5 w-3.5 mr-1" />
              CC
            </button>
            <button
              type="button"
              className="rounded-md border border-white/15 px-2.5 py-1 text-xs font-semibold text-text-primary tabular-nums"
            >
              1x
            </button>
            <button
              type="button"
              onClick={() => setShowQuality((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-md border border-white/15 px-2.5 py-1 text-xs font-semibold text-text-primary hover:border-gold/50"
            >
              <Settings className="h-3.5 w-3.5" />
              {selectedQuality === 'auto' ? 'Auto' : selectedQuality}
            </button>
            <button type="button" aria-label="Fullscreen" className="p-1 text-text-secondary hover:text-text-primary">
              <Maximize2 className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
