'use client';

import { useState } from 'react';
import { Check, X } from 'lucide-react';
import {
  INITIAL_TGMDB_SUBMISSIONS,
  type TgmdbSubmissionItem,
} from '@/lib/admin-mock-data';

export default function TgmdbModerationPage() {
  const [items, setItems] = useState<TgmdbSubmissionItem[]>(INITIAL_TGMDB_SUBMISSIONS);

  const setStatus = (id: string, status: TgmdbSubmissionItem['status']) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, status } : it)));
  };

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <header>
        <h1 className="font-display text-3xl font-extrabold text-text-primary">
          TGMDB Community Submissions
        </h1>
        <p className="mt-1 text-sm text-text-secondary">
          Approve or reject community edits to titles, actors, crew credits, and studios.
        </p>
      </header>

      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-col gap-4 rounded-xl border border-white/[0.08] bg-surface p-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded bg-gold/15 border border-gold/30 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold">
                  {item.entityType} · {item.action}
                </span>
                <span className="font-display text-base font-bold text-text-primary">
                  {item.targetName}
                </span>
                {item.status !== 'pending' && (
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize ${
                      item.status === 'approved'
                        ? 'bg-emerald/15 text-emerald'
                        : 'bg-crimson/15 text-crimson'
                    }`}
                  >
                    {item.status}
                  </span>
                )}
              </div>
              <p className="text-sm text-text-secondary">{item.summary}</p>
              <p className="text-xs text-text-muted">
                Submitted by {item.submittedBy} · {item.submittedAt}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setStatus(item.id, 'approved')}
                className="inline-flex items-center gap-1 rounded-md bg-emerald/15 border border-emerald/35 px-3 py-1.5 text-xs font-semibold text-emerald hover:bg-emerald hover:text-obsidian transition-colors"
              >
                <Check className="h-3.5 w-3.5" />
                Approve
              </button>
              <button
                type="button"
                onClick={() => setStatus(item.id, 'rejected')}
                className="inline-flex items-center gap-1 rounded-md bg-crimson/15 border border-crimson/35 px-3 py-1.5 text-xs font-semibold text-crimson hover:bg-crimson hover:text-white transition-colors"
              >
                <X className="h-3.5 w-3.5" />
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
