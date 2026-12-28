'use client';

import { use, useState } from 'react';
import Link from 'next/link';
import { Pencil, Play } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { MOVIES, TGMDB_PEOPLE } from '@/lib/mock-data';
import type { Department } from '@ghanaflix/shared';

export default function TgmdbPersonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const person = TGMDB_PEOPLE.find((p) => p.slug === slug) ?? TGMDB_PEOPLE[0];
  const [deptFilter, setDeptFilter] = useState<'all' | Department>('all');

  const knownForMovies = MOVIES.filter((m) =>
    person.knownForSlugs.includes(m.slug),
  );
  const filteredCredits =
    deptFilter === 'all'
      ? person.filmography
      : person.filmography.filter((c) => c.department === deptFilter);

  return (
    <div className="min-h-screen bg-obsidian pb-20">
      <Navbar solid />

      <main className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-6 pt-28 lg:grid-cols-[280px_1fr] lg:px-10">
        {/* Left Column */}
        <aside className="space-y-6">
          <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-surface">
            <img
              src={person.profileImageUrl}
              alt={person.fullName}
              className="aspect-[2/3] w-full object-cover"
            />
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-surface p-5 space-y-4">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-gold">
              Personal Info
            </h2>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-text-muted">Departments</p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {person.primaryDepartments.map((d) => (
                  <span
                    key={d}
                    className="rounded-md bg-obsidian border border-white/10 px-2.5 py-0.5 text-xs font-medium capitalize text-text-primary"
                  >
                    {d}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-text-muted">Born</p>
              <p className="mt-0.5 text-sm text-text-primary">{person.born}</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-text-muted">Nationality</p>
              <p className="mt-0.5 text-sm text-text-primary">{person.nationality}</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-text-muted">Total Credits</p>
              <p className="mt-0.5 text-sm font-semibold tabular-nums text-text-primary">
                {person.creditsCount}
              </p>
            </div>
          </div>

          <button
            type="button"
            className="flex w-full items-center justify-center gap-2 rounded-full border border-white/15 py-2.5 text-xs font-semibold text-text-primary hover:border-gold hover:text-gold transition-colors"
          >
            <Pencil className="h-3.5 w-3.5" />
            Suggest an Edit (Moderated)
          </button>
        </aside>

        {/* Right Column */}
        <section className="space-y-10">
          <div>
            <Link href="/tgmdb" className="text-xs font-medium text-gold hover:underline">
              ← Back to TGMDB
            </Link>
            <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-text-primary">
              {person.fullName}
            </h1>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-text-secondary sm:text-base">
              {person.biography}
            </p>
          </div>

          {/* Known For */}
          <div>
            <h2 className="mb-4 font-display text-xl font-bold text-text-primary">
              Known For
            </h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {knownForMovies.map((m) => (
                <Link key={m.id} href={`/movies/${m.slug}`} className="group block">
                  <div className="relative aspect-[2/3] overflow-hidden rounded-lg border border-white/[0.08] bg-surface group-hover:border-gold/50 transition-colors">
                    <img
                      src={m.posterUrl}
                      alt={m.title}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute bottom-2 left-2 rounded bg-gold/90 px-2 py-0.5 text-[10px] font-bold uppercase text-obsidian">
                      Stream
                    </span>
                  </div>
                  <p className="mt-2 truncate font-display text-sm font-semibold text-text-primary group-hover:text-gold">
                    {m.title}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          {/* Filmography Table */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-3">
              <h2 className="font-display text-xl font-bold text-text-primary">
                Filmography
              </h2>
              <div className="flex flex-wrap gap-2">
                {(['all', 'acting', 'directing', 'production'] as const).map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDeptFilter(d)}
                    className={`rounded-full px-3.5 py-1 text-xs font-semibold capitalize transition-colors ${
                      deptFilter === d
                        ? 'bg-gold text-obsidian'
                        : 'bg-surface text-text-secondary hover:text-text-primary'
                    }`}
                  >
                    {d === 'all' ? `All (${person.filmography.length})` : d}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 overflow-hidden rounded-xl border border-white/[0.08] bg-surface">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-white/[0.08] text-[11px] uppercase tracking-wider text-text-muted">
                  <tr>
                    <th className="px-5 py-3">Year</th>
                    <th className="px-5 py-3">Title</th>
                    <th className="px-5 py-3">Department</th>
                    <th className="px-5 py-3">Role / Character</th>
                    <th className="px-5 py-3 text-right">Watch</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {filteredCredits.map((credit, idx) => (
                    <tr key={`${credit.title}-${idx}`} className="hover:bg-white/[0.02]">
                      <td className="px-5 py-3.5 tabular-nums text-text-secondary">
                        {credit.year}
                      </td>
                      <td className="px-5 py-3.5 font-display font-semibold text-text-primary">
                        {credit.movieSlug ? (
                          <Link href={`/movies/${credit.movieSlug}`} className="hover:text-gold">
                            {credit.title}
                          </Link>
                        ) : (
                          credit.title
                        )}
                      </td>
                      <td className="px-5 py-3.5 capitalize text-text-secondary">
                        {credit.department}
                      </td>
                      <td className="px-5 py-3.5 text-text-secondary">{credit.role}</td>
                      <td className="px-5 py-3.5 text-right">
                        {credit.isStreamable && credit.movieSlug ? (
                          <Link
                            href={`/watch/${credit.movieSlug}`}
                            className="inline-flex items-center gap-1 rounded-full bg-gold/15 border border-gold/30 px-3 py-1 text-xs font-semibold text-gold hover:bg-gold hover:text-obsidian transition-colors"
                          >
                            <Play className="h-3 w-3 fill-current" />
                            Watch
                          </Link>
                        ) : (
                          <span className="text-xs text-text-muted">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
