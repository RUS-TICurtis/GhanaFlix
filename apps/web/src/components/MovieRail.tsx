import type { MovieItem } from '@ghanaflix/shared';
import { MovieCard } from './MovieCard';

interface MovieRailProps {
  title: string;
  subtitle?: string;
  movies: MovieItem[];
  variant?: 'poster' | 'continue';
}

export function MovieRail({
  title,
  subtitle,
  movies,
  variant = 'poster',
}: MovieRailProps) {
  return (
    <section className="space-y-4">
      <div className="flex items-baseline justify-between px-6 lg:px-10">
        <div>
          <h2 className="font-display text-xl font-bold tracking-tight text-text-primary">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-0.5 text-xs text-text-secondary">{subtitle}</p>
          )}
        </div>
      </div>
      <div className="no-scrollbar flex gap-4 overflow-x-auto px-6 pb-2 lg:px-10">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} variant={variant} />
        ))}
      </div>
    </section>
  );
}
