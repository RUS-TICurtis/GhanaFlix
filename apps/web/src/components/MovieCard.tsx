import Link from 'next/link';
import type { MovieItem } from '@ghanaflix/shared';
import { Star } from 'lucide-react';
import { AccessBadge } from './AccessBadge';

interface MovieCardProps {
  movie: MovieItem;
  variant?: 'poster' | 'continue';
}

export function MovieCard({ movie, variant = 'poster' }: MovieCardProps) {
  if (variant === 'continue') {
    return (
      <Link
        href={`/watch/${movie.slug}`}
        className="group relative block w-[300px] shrink-0 overflow-hidden rounded-lg bg-surface border border-white/[0.06] transition-transform duration-300 hover:-translate-y-0.5 hover:border-gold/40"
      >
        <div className="relative aspect-video w-full overflow-hidden">
          <img
            src={movie.backdropUrl}
            alt={movie.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />
          <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
            <div>
              <p className="font-display text-sm font-semibold text-text-primary leading-tight">
                {movie.title}
              </p>
              <p className="mt-0.5 text-xs text-text-secondary tabular-nums">
                {movie.remainingLabel ?? 'In progress'}
              </p>
            </div>
            <span className="rounded-full bg-gold/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-obsidian">
              Resume
            </span>
          </div>
        </div>
        <div className="h-1 w-full bg-white/10">
          <div
            className="h-full bg-crimson"
            style={{ width: `${movie.progressPercent ?? 25}%` }}
          />
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/movies/${movie.slug}`}
      className="group block w-[196px] shrink-0 transition-transform duration-300 hover:-translate-y-1"
    >
      <div className="relative aspect-[2/3] w-full overflow-hidden rounded-lg bg-surface border border-white/[0.06] group-hover:border-gold/50 transition-colors">
        <img
          src={movie.posterUrl}
          alt={movie.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-obsidian/30 opacity-80 group-hover:opacity-100 transition-opacity" />
        <div className="absolute left-2.5 top-2.5">
          <AccessBadge tier={movie.accessTier} compact />
        </div>
        <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between text-[11px] text-text-primary tabular-nums">
          <span className="flex items-center gap-1 font-semibold text-gold">
            <Star className="h-3 w-3 fill-gold" />
            {movie.tgmdbRating.toFixed(1)}
          </span>
          <span className="rounded bg-obsidian/70 px-1.5 py-0.5 text-[10px] font-medium text-text-secondary">
            {movie.originCountry}
          </span>
        </div>
      </div>
      <div className="mt-2.5 px-0.5">
        <h3 className="truncate font-display text-sm font-semibold text-text-primary group-hover:text-gold transition-colors">
          {movie.title}
        </h3>
        <p className="mt-0.5 text-xs text-text-secondary tabular-nums">
          {movie.year} · {movie.genres[0]}
        </p>
      </div>
    </Link>
  );
}
