'use client';

import { useState } from 'react';
import { Check, FileText, X } from 'lucide-react';
import { INITIAL_STUDIOS, type StudioApplication } from '@/lib/admin-mock-data';

export default function StudiosAdminPage() {
  const [studios, setStudios] = useState<StudioApplication[]>(INITIAL_STUDIOS);

  const setStatus = (id: string, status: StudioApplication['status']) => {
    setStudios((prev) => prev.map((s) => (s.id === id ? { ...s, status } : s)));
  };

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <header>
        <h1 className="font-display text-3xl font-extrabold text-text-primary">
          Production Companies & Distributors
        </h1>
        <p className="mt-1 text-sm text-text-secondary">
          Verify studio ownership documents before enabling full-length movie uploads.
        </p>
      </header>

      <div className="grid gap-4">
        {studios.map((studio) => (
          <div
            key={studio.id}
            className="flex flex-col gap-4 rounded-xl border border-white/[0.08] bg-surface p-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2.5">
                <h2 className="font-display text-lg font-bold text-text-primary">
                  {studio.name}
                </h2>
                <span className="rounded bg-obsidian px-2 py-0.5 text-[11px] font-bold text-text-secondary">
                  {studio.country}
                </span>
                {studio.status === 'verified' && (
                  <span className="rounded-full bg-emerald/15 border border-emerald/30 px-2.5 py-0.5 text-[11px] font-semibold text-emerald">
                    Verified
                  </span>
                )}
                {studio.status === 'rejected' && (
                  <span className="rounded-full bg-crimson/15 border border-crimson/30 px-2.5 py-0.5 text-[11px] font-semibold text-crimson">
                    Rejected
                  </span>
                )}
              </div>
              <p className="text-xs text-text-secondary flex items-center gap-2">
                <span>{studio.type}</span>
                <span>·</span>
                <span className="inline-flex items-center gap-1">
                  <FileText className="h-3.5 w-3.5 text-gold" />
                  {studio.docsCount} verification docs
                </span>
                <span>·</span>
                <span>{studio.submittedAt}</span>
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setStatus(studio.id, 'verified')}
                className="inline-flex items-center gap-1.5 rounded-full bg-emerald/15 border border-emerald/35 px-4 py-2 text-xs font-semibold text-emerald hover:bg-emerald hover:text-obsidian transition-colors"
              >
                <Check className="h-3.5 w-3.5" />
                Verify Studio
              </button>
              <button
                type="button"
                onClick={() => setStatus(studio.id, 'rejected')}
                className="inline-flex items-center gap-1.5 rounded-full bg-crimson/15 border border-crimson/35 px-4 py-2 text-xs font-semibold text-crimson hover:bg-crimson hover:text-white transition-colors"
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
