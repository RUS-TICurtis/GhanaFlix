'use client';

import { useState } from 'react';
import { INITIAL_CREATORS, type CreatorAccount } from '@/lib/admin-mock-data';

export default function CreatorsModerationPage() {
  const [accounts, setAccounts] = useState<CreatorAccount[]>(INITIAL_CREATORS);

  const toggleUploads = (id: string) => {
    setAccounts((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, uploadsEnabled: !a.uploadsEnabled } : a,
      ),
    );
  };

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <header>
        <h1 className="font-display text-3xl font-extrabold text-text-primary">
          Creator Moderation & Upload Access
        </h1>
        <p className="mt-1 text-sm text-text-secondary">
          Ordinary user uploads are disabled by default from day one and activated per account here.
        </p>
      </header>

      <div className="overflow-x-auto rounded-xl border border-white/[0.08] bg-surface">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-white/[0.08] text-[11px] uppercase tracking-wider text-text-muted">
            <tr>
              <th className="px-5 py-3.5">Account</th>
              <th className="px-5 py-3.5">Role</th>
              <th className="px-5 py-3.5">Published Clips</th>
              <th className="px-5 py-3.5 text-right">Creator Uploads</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.06]">
            {accounts.map((acc) => (
              <tr key={acc.id} className="hover:bg-white/[0.02]">
                <td className="px-5 py-4">
                  <p className="font-display font-bold text-text-primary">{acc.username}</p>
                  <p className="text-xs text-text-muted">{acc.handle}</p>
                </td>
                <td className="px-5 py-4">
                  <span className="rounded bg-obsidian border border-white/10 px-2 py-0.5 text-[11px] font-semibold text-text-secondary">
                    {acc.role}
                  </span>
                </td>
                <td className="px-5 py-4 tabular-nums text-text-secondary">
                  {acc.clipsCount}
                </td>
                <td className="px-5 py-4 text-right">
                  <button
                    type="button"
                    onClick={() => toggleUploads(acc.id)}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                      acc.uploadsEnabled
                        ? 'bg-emerald/15 border border-emerald/40 text-emerald'
                        : 'bg-obsidian border border-white/15 text-text-secondary hover:border-gold hover:text-gold'
                    }`}
                  >
                    {acc.uploadsEnabled ? 'Enabled' : 'Disabled — Activate'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
