'use client';

import { useState } from 'react';
import { Check, CheckCircle2, Play, X } from 'lucide-react';
import { INITIAL_REVIEW_MOVIES, type ReviewMovieItem } from '@/lib/admin-mock-data';

type QueueFilter = 'all' | 'in_review' | 'youtube' | 'ready';

export default function AdminDashboardPage() {
  const [filter, setFilter] = useState<QueueFilter>('all');
  const [movies, setMovies] = useState<ReviewMovieItem[]>(INITIAL_REVIEW_MOVIES);

  const updateStatus = (id: string, status: ReviewMovieItem['status']) => {
    setMovies((prev) => prev.map((m) => (m.id === id ? { ...m, status } : m)));
  };

  const filtered = movies.filter((m) => {
    if (filter === 'in_review') return m.status === 'in_review';
    if (filter === 'ready') return m.status === 'ready';
    if (filter === 'youtube') return m.sourceType === 'YouTube Embed';
    return true;
  });

  const pendingCount = movies.filter(
    (m) => m.status === 'in_review' || m.status === 'ready',
  ).length;

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-text-primary">
            Movie Publishing & Territory Rights Queue
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            Review uploaded HLS streams, official YouTube embeds, and regional release windows before publishing.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'all', label: 'All' },
            { id: 'in_review', label: 'In Review' },
            { id: 'youtube', label: 'YouTube Embeds' },
            { id: 'ready', label: 'Ready to Publish' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id as QueueFilter)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                filter === tab.id
                  ? 'bg-gold text-obsidian'
                  : 'border border-white/10 bg-surface text-text-secondary hover:text-text-primary'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      {/* KPI Cards */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: 'Pending Movies', value: pendingCount, accent: 'text-gold' },
          { label: 'Verified Studios', value: 18, accent: 'text-emerald' },
          { label: 'TGMDB Pending Edits', value: 14, accent: 'text-text-primary' },
          { label: 'Active Creator Accounts', value: 42, accent: 'text-text-primary' },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl border border-white/[0.08] bg-surface p-5"
          >
            <p className="text-xs font-medium text-text-secondary">{kpi.label}</p>
            <p className={`mt-2 font-display text-3xl font-extrabold tabular-nums ${kpi.accent}`}>
              {kpi.value}
            </p>
          </div>
        ))}
      </section>

      {/* Queue Table */}
      <section className="overflow-x-auto rounded-xl border border-white/[0.08] bg-surface">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="border-b border-white/[0.08] text-[11px] uppercase tracking-wider text-text-muted">
            <tr>
              <th className="px-5 py-3.5">Movie</th>
              <th className="px-5 py-3.5">Studio</th>
              <th className="px-5 py-3.5">Source Type</th>
              <th className="px-5 py-3.5">Territory & Tier</th>
              <th className="px-5 py-3.5">Status</th>
              <th className="px-5 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.06]">
            {filtered.map((movie) => (
              <tr key={movie.id} className="hover:bg-white/[0.02]">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={movie.thumbnailUrl}
                      alt={movie.title}
                      className="h-12 w-20 rounded-md object-cover border border-white/10"
                    />
                    <div>
                      <p className="font-display font-bold text-text-primary">
                        {movie.title}
                      </p>
                      <p className="text-xs text-text-muted">{movie.submittedAt}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-4">
                  <span className="inline-flex items-center gap-1.5 text-text-primary">
                    {movie.studioName}
                    {movie.studioVerified && (
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald" />
                    )}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <span
                    className={`rounded-md border px-2 py-0.5 text-xs font-medium ${
                      movie.sourceType === 'YouTube Embed'
                        ? 'border-crimson/30 bg-crimson/10 text-crimson'
                        : 'border-white/10 bg-obsidian text-text-secondary'
                    }`}
                  >
                    {movie.sourceType}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <p className="text-xs font-semibold text-text-primary">{movie.territory}</p>
                  <p className="text-xs text-gold">{movie.accessTier}</p>
                </td>
                <td className="px-5 py-4">
                  {movie.status === 'approved' && (
                    <span className="rounded-full bg-emerald/15 border border-emerald/30 px-2.5 py-0.5 text-[11px] font-semibold text-emerald">
                      Published
                    </span>
                  )}
                  {movie.status === 'rejected' && (
                    <span className="rounded-full bg-crimson/15 border border-crimson/30 px-2.5 py-0.5 text-[11px] font-semibold text-crimson">
                      Rejected
                    </span>
                  )}
                  {movie.status === 'ready' && (
                    <span className="rounded-full bg-gold/15 border border-gold/30 px-2.5 py-0.5 text-[11px] font-semibold text-gold">
                      Ready
                    </span>
                  )}
                  {movie.status === 'in_review' && (
                    <span className="rounded-full bg-white/10 border border-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-text-secondary">
                      In Review
                    </span>
                  )}
                </td>
                <td className="px-5 py-4 text-right">
                  <div className="inline-flex items-center gap-2">
                    <button
                      type="button"
                      className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-obsidian px-2.5 py-1.5 text-xs font-medium text-text-secondary hover:text-text-primary"
                    >
                      <Play className="h-3 w-3" />
                      Preview
                    </button>
                    <button
                      type="button"
                      onClick={() => updateStatus(movie.id, 'approved')}
                      className="inline-flex items-center gap-1 rounded-md bg-emerald/15 border border-emerald/35 px-2.5 py-1.5 text-xs font-semibold text-emerald hover:bg-emerald hover:text-obsidian transition-colors"
                    >
                      <Check className="h-3.5 w-3.5" />
                      Approve
                    </button>
                    <button
                      type="button"
                      onClick={() => updateStatus(movie.id, 'rejected')}
                      className="inline-flex items-center gap-1 rounded-md bg-crimson/15 border border-crimson/35 px-2.5 py-1.5 text-xs font-semibold text-crimson hover:bg-crimson hover:text-white transition-colors"
                    >
                      <X className="h-3.5 w-3.5" />
                      Reject
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
