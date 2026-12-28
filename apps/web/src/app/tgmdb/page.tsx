'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Code2, Search, Star } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { MOVIES, TGMDB_PEOPLE } from '@/lib/mock-data';

const FILTER_PILLS = [
  'All',
  'Actors',
  'Directors & Crew',
  'Movies',
  'Ghana (GH)',
  'Nigeria (NG)',
];

export default function TgmdbHomePage() {
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  const q = query.trim().toLowerCase();
  const filteredPeople = TGMDB_PEOPLE.filter((p) => {
    const matchesQuery =
      !q ||
      p.fullName.toLowerCase().includes(q) ||
      p.primaryDepartments.some((d) => d.includes(q));
    const matchesCountry =
      activeFilter === 'Ghana (GH)'
        ? p.nationality === 'GH'
        : activeFilter === 'Nigeria (NG)'
          ? p.nationality === 'NG'
          : true;
    return matchesQuery && matchesCountry;
  });

  const filteredMovies = MOVIES.filter((m) => {
    const matchesQuery =
      !q ||
      m.title.toLowerCase().includes(q) ||
      m.genres.some((g) => g.toLowerCase().includes(q));
    const matchesCountry =
      activeFilter === 'Ghana (GH)'
        ? m.originCountry === 'GH'
        : activeFilter === 'Nigeria (NG)'
          ? m.originCountry === 'NG'
          : true;
    return matchesQuery && matchesCountry;
  });

  return (
    <div className="min-h-screen bg-obsidian pb-20">
      <Navbar solid />

      <main className="mx-auto max-w-[1440px] px-6 pt-28 lg:px-10">
        {/* Hero Search */}
        <section className="rounded-2xl border border-white/[0.08] bg-gradient-to-br from-surface via-surface to-obsidian p-8 sm:p-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-gold">
                TGMDB · The African Entertainment Database
              </span>
              <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-text-primary sm:text-5xl">
                Explore African Cinema, Cast & Crew
              </h1>
              <p className="mt-3 text-sm text-text-secondary sm:text-base">
                Canonical filmographies, actors, directors, producers, and studios across Ghana, Nigeria, and beyond.
              </p>
            </div>

            <button
              type="button"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-5 py-2.5 text-xs font-semibold text-gold hover:bg-gold/20 transition-colors"
            >
              <Code2 className="h-4 w-4" />
              Public API Docs (v1)
            </button>
          </div>

          <div className="relative mt-8 max-w-3xl">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-text-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search actors, directors, producers, movies, studios..."
              className="w-full rounded-full border border-white/12 bg-obsidian/90 py-3.5 pl-12 pr-5 text-sm text-text-primary placeholder:text-text-muted focus:border-gold focus:outline-none"
            />
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {FILTER_PILLS.map((pill) => (
              <button
                key={pill}
                type="button"
                onClick={() => setActiveFilter(pill)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  activeFilter === pill
                    ? 'bg-gold text-obsidian'
                    : 'border border-white/10 bg-obsidian/60 text-text-secondary hover:text-text-primary'
                }`}
              >
                {pill}
              </button>
            ))}
          </div>
        </section>

        {/* Trending Talent */}
        <section className="mt-14">
          <div className="mb-5 flex items-baseline justify-between">
            <h2 className="font-display text-2xl font-bold text-text-primary">
              Trending Ghanaian & Nigerian Talent
            </h2>
            <span className="text-xs text-text-secondary tabular-nums">
              {filteredPeople.length} profiles
            </span>
          </div>
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
            {filteredPeople.map((person) => (
              <Link
                key={person.id}
                href={`/tgmdb/people/${person.slug}`}
                className="group overflow-hidden rounded-xl border border-white/[0.08] bg-surface hover:border-gold/50 transition-colors"
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={person.profileImageUrl}
                    alt={person.fullName}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="truncate font-display text-base font-bold text-text-primary group-hover:text-gold transition-colors">
                      {person.fullName}
                    </h3>
                    <span className="rounded bg-obsidian px-1.5 py-0.5 text-[10px] font-bold text-text-secondary">
                      {person.nationality}
                    </span>
                  </div>
                  <p className="mt-1 text-xs capitalize text-text-secondary">
                    {person.primaryDepartments.join(' · ')}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Top Rated Movies */}
        <section className="mt-14">
          <h2 className="mb-5 font-display text-2xl font-bold text-text-primary">
            Top Rated on TGMDB
          </h2>
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-4 lg:grid-cols-5">
            {filteredMovies.map((movie) => (
              <Link
                key={movie.id}
                href={`/movies/${movie.slug}`}
                className="group block"
              >
                <div className="relative aspect-[2/3] overflow-hidden rounded-lg border border-white/[0.08] bg-surface group-hover:border-gold/50 transition-colors">
                  <img
                    src={movie.posterUrl}
                    alt={movie.title}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded bg-obsidian/85 px-2 py-0.5 text-xs font-bold text-gold tabular-nums">
                    <Star className="h-3 w-3 fill-gold" />
                    {movie.tgmdbRating.toFixed(1)}
                  </span>
                </div>
                <h3 className="mt-2 truncate font-display text-sm font-semibold text-text-primary group-hover:text-gold">
                  {movie.title}
                </h3>
                <p className="text-xs text-text-secondary tabular-nums">
                  {movie.year} · {movie.originCountry}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Developer API Banner */}
        <section className="mt-16 flex flex-col gap-4 rounded-2xl border border-gold/30 bg-gold/[0.06] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-display text-lg font-bold text-text-primary">
              Build with the TGMDB Public API
            </h3>
            <p className="mt-1 text-sm text-text-secondary">
              Free scoped API keys for apps, journalists, and researchers exploring Ghanaian and African cinema.
            </p>
          </div>
          <button
            type="button"
            className="w-fit rounded-full border border-gold bg-transparent px-6 py-2.5 text-xs font-bold text-gold hover:bg-gold hover:text-obsidian transition-colors"
          >
            Get Free API Key
          </button>
        </section>
      </main>
    </div>
  );
}
