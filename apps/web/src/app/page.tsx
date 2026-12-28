import Link from 'next/link';
import { Info, Play, Plus, Star } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { MovieRail } from '@/components/MovieRail';
import { formatRuntime, MOVIES } from '@/lib/mock-data';

export default function HomePage() {
  const hero = MOVIES[0];
  const continueWatching = MOVIES.filter((m) => m.progressPercent);
  const trending = MOVIES.slice(0, 6);
  const freeClassics = MOVIES.filter((m) => m.accessTier === 'free');
  const originalsAndSubs = MOVIES.filter((m) => m.accessTier !== 'free');

  return (
    <div className="min-h-screen bg-obsidian pb-20">
      <Navbar />

      {/* Full-bleed Hero Billboard */}
      <section className="relative h-[78vh] min-h-[560px] w-full overflow-hidden">
        <img
          src={hero.backdropUrl}
          alt={hero.title}
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />

        <div className="relative mx-auto flex h-full max-w-[1440px] flex-col justify-end px-6 pb-16 lg:px-10">
          <div className="max-w-2xl space-y-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded bg-crimson px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
                New Early Access
              </span>
              <span className="rounded border border-gold/40 bg-gold/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-gold">
                GhanaFlix Original
              </span>
            </div>

            <h1 className="font-display text-4xl font-extrabold tracking-tight text-text-primary sm:text-5xl lg:text-6xl">
              {hero.title}
            </h1>

            <div className="flex flex-wrap items-center gap-3 text-sm text-text-secondary tabular-nums">
              <span>{hero.year}</span>
              <span>·</span>
              <span>{formatRuntime(hero.runtimeMinutes)}</span>
              <span>·</span>
              <span>{hero.genres.join(' / ')}</span>
              <span>·</span>
              <span className="rounded border border-white/15 px-1.5 py-0.5 text-xs text-text-primary">
                1080p HD
              </span>
              <span className="flex items-center gap-1 font-semibold text-gold">
                <Star className="h-3.5 w-3.5 fill-gold" />
                TGMDB {hero.tgmdbRating.toFixed(1)}
              </span>
            </div>

            <p className="max-w-xl text-sm leading-relaxed text-text-secondary sm:text-base">
              {hero.synopsis}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href={`/watch/${hero.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3 text-sm font-bold text-obsidian hover:bg-gold-hover transition-colors"
              >
                <Play className="h-4 w-4 fill-obsidian" />
                Play Now
              </Link>
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-6 py-3 text-sm font-semibold text-text-primary backdrop-blur-md hover:bg-white/[0.14] transition-colors"
              >
                <Plus className="h-4 w-4" />
                My List
              </button>
              <Link
                href={`/movies/${hero.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-surface/70 px-6 py-3 text-sm font-semibold text-text-primary hover:bg-surface-hover transition-colors"
              >
                <Info className="h-4 w-4" />
                Details
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Poster Rails */}
      <div className="mx-auto -mt-6 max-w-[1440px] space-y-12 relative z-10">
        <MovieRail
          title="Continue Watching"
          movies={continueWatching}
          variant="continue"
        />
        <MovieRail
          title="Trending in Ghana & Nigeria"
          subtitle="Popular films across West Africa this week"
          movies={trending}
        />
        <MovieRail
          title="Classic Kumawood & Free Nollywood"
          subtitle="Stream free with verified partner and official YouTube releases"
          movies={freeClassics}
        />
        <MovieRail
          title="Originals & Early Access"
          subtitle="Fresh theatrical releases and subscriber exclusives"
          movies={originalsAndSubs}
        />
      </div>
    </div>
  );
}
