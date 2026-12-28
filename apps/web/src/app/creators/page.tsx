'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clapperboard,
  Heart,
  MessageCircle,
  Share2,
  Sparkles,
} from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { CREATOR_POSTS, MOVIES } from '@/lib/mock-data';

const FEED_FILTERS = [
  { id: 'all', label: 'For You' },
  { id: 'trailer', label: 'Trailers & Teasers' },
  { id: 'bts', label: 'Behind the Scenes' },
  { id: 'skit', label: 'Skits & Parodies' },
  { id: 'review', label: 'Movie Reviews' },
];

export default function CreatorsFeedPage() {
  const [filter, setFilter] = useState('all');
  const [index, setIndex] = useState(0);
  const [liked, setLiked] = useState<Record<string, boolean>>({});

  const visiblePosts =
    filter === 'all'
      ? CREATOR_POSTS
      : CREATOR_POSTS.filter((p) => p.postType === filter);
  const activePost = visiblePosts[index % visiblePosts.length] ?? CREATOR_POSTS[0];
  const relatedMovie =
    MOVIES.find((m) => m.slug === activePost.relatedMovieSlug) ?? MOVIES[0];

  return (
    <div className="min-h-screen bg-obsidian">
      <Navbar solid />

      <main className="mx-auto grid max-w-[1440px] grid-cols-1 gap-6 px-6 pt-24 pb-10 lg:grid-cols-[240px_1fr_320px] lg:px-10">
        {/* Left Sidebar */}
        <aside className="space-y-6">
          <div className="space-y-1">
            <p className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-text-muted">
              Creator Feed
            </p>
            {FEED_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setFilter(f.id);
                  setIndex(0);
                }}
                className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  filter === f.id
                    ? 'bg-gold/15 text-gold border border-gold/30'
                    : 'text-text-secondary hover:bg-white/[0.05] hover:text-text-primary'
                }`}
              >
                {f.id === 'all' && <Sparkles className="h-4 w-4" />}
                {f.label}
              </button>
            ))}
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-surface p-4">
            <p className="font-display text-sm font-bold text-text-primary">
              Creator Studio
            </p>
            <p className="mt-1 text-xs text-text-secondary leading-relaxed">
              Verified studios can publish BTS clips and trailers immediately. Community uploads unlock upon admin activation.
            </p>
            <Link
              href="/auth?studio=true"
              className="mt-3 inline-flex w-full items-center justify-center rounded-full border border-gold/40 bg-gold/10 py-2 text-xs font-semibold text-gold hover:bg-gold/20 transition-colors"
            >
              Request Creator Access
            </Link>
          </div>
        </aside>

        {/* Center 9:16 Vertical Stage */}
        <section className="flex items-center justify-center gap-4">
          <div className="relative aspect-[9/16] w-full max-w-[390px] overflow-hidden rounded-2xl border border-white/10 bg-surface shadow-2xl">
            <img
              src={activePost.videoPosterUrl}
              alt={activePost.caption}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-obsidian/30" />

            <span className="absolute right-3.5 top-3.5 rounded-full bg-obsidian/70 px-2.5 py-1 text-[11px] font-semibold tabular-nums text-text-primary backdrop-blur-md">
              {activePost.durationLabel}
            </span>

            {/* Bottom-Left Overlay */}
            <div className="absolute inset-x-4 bottom-5 space-y-3 pr-12">
              <div className="flex items-center gap-1.5">
                <span className="font-display text-sm font-bold text-text-primary">
                  {activePost.handle}
                </span>
                {activePost.verified && (
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald" />
                )}
              </div>
              <p className="text-xs leading-relaxed text-text-primary/90">
                {activePost.caption}
              </p>
              <Link
                href={`/movies/${activePost.relatedMovieSlug}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-obsidian/80 px-3 py-1.5 text-[11px] font-semibold text-gold backdrop-blur-md hover:bg-gold hover:text-obsidian transition-colors"
              >
                <Clapperboard className="h-3.5 w-3.5" />
                From: {activePost.relatedMovieTitle} · Watch →
              </Link>
            </div>

            {/* Right Edge Action Column */}
            <div className="absolute bottom-6 right-3 flex flex-col items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  setLiked((prev) => ({ ...prev, [activePost.id]: !prev[activePost.id] }))
                }
                className="flex flex-col items-center gap-1 text-text-primary"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-obsidian/60 backdrop-blur-md hover:bg-obsidian/90">
                  <Heart
                    className={`h-5 w-5 ${
                      liked[activePost.id] ? 'fill-crimson text-crimson' : ''
                    }`}
                  />
                </span>
                <span className="text-[11px] font-semibold tabular-nums">{activePost.likes}</span>
              </button>
              <button type="button" className="flex flex-col items-center gap-1 text-text-primary">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-obsidian/60 backdrop-blur-md hover:bg-obsidian/90">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <span className="text-[11px] font-semibold tabular-nums">{activePost.comments}</span>
              </button>
              <button type="button" className="flex h-10 w-10 items-center justify-center rounded-full bg-obsidian/60 backdrop-blur-md hover:bg-obsidian/90">
                <Bookmark className="h-5 w-5" />
              </button>
              <button type="button" className="flex h-10 w-10 items-center justify-center rounded-full bg-obsidian/60 backdrop-blur-md hover:bg-obsidian/90">
                <Share2 className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Up / Down Feed Stepper */}
          <div className="hidden sm:flex flex-col gap-3">
            <button
              type="button"
              onClick={() =>
                setIndex((i) => (i - 1 + visiblePosts.length) % visiblePosts.length)
              }
              aria-label="Previous clip"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-surface hover:border-gold/50 transition-colors"
            >
              <ChevronUp className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setIndex((i) => (i + 1) % visiblePosts.length)}
              aria-label="Next clip"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-surface hover:border-gold/50 transition-colors"
            >
              <ChevronDown className="h-5 w-5" />
            </button>
          </div>
        </section>

        {/* Right Related Panel */}
        <aside className="space-y-6">
          <div className="rounded-xl border border-white/[0.08] bg-surface p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-gold">
              Linked Full Movie
            </p>
            <Link
              href={`/movies/${relatedMovie.slug}`}
              className="mt-3 flex gap-3.5 group"
            >
              <img
                src={relatedMovie.posterUrl}
                alt={relatedMovie.title}
                className="h-24 w-16 rounded-lg object-cover border border-white/10"
              />
              <div className="min-w-0">
                <p className="font-display text-sm font-bold text-text-primary group-hover:text-gold transition-colors">
                  {relatedMovie.title}
                </p>
                <p className="mt-0.5 text-xs text-text-secondary tabular-nums">
                  {relatedMovie.year} · TGMDB {relatedMovie.tgmdbRating.toFixed(1)}
                </p>
                <p className="mt-2 text-xs font-semibold text-gold">
                  Watch Full Movie →
                </p>
              </div>
            </Link>
          </div>

          <div className="space-y-3">
            <p className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
              Up Next in Feed
            </p>
            {CREATOR_POSTS.map((post, i) => (
              <button
                key={post.id}
                type="button"
                onClick={() => {
                  setFilter('all');
                  setIndex(i);
                }}
                className={`flex w-full items-center gap-3 rounded-xl border p-2.5 text-left transition-colors ${
                  post.id === activePost.id
                    ? 'border-gold/50 bg-gold/10'
                    : 'border-white/[0.06] bg-surface hover:border-white/15'
                }`}
              >
                <img
                  src={post.videoPosterUrl}
                  alt={post.caption}
                  className="h-16 w-12 rounded-md object-cover shrink-0"
                />
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-text-primary">
                    {post.handle}
                  </p>
                  <p className="line-clamp-2 text-[11px] text-text-secondary">
                    {post.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </aside>
      </main>
    </div>
  );
}
