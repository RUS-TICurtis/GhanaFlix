'use client';

import { useState } from 'react';
import { KeyRound } from 'lucide-react';
import { INITIAL_API_KEYS, type ApiKeyItem } from '@/lib/admin-mock-data';

export default function ApiKeysAdminPage() {
  const [keys, setKeys] = useState<ApiKeyItem[]>(INITIAL_API_KEYS);

  const toggleKey = (id: string) => {
    setKeys((prev) =>
      prev.map((k) => (k.id === id ? { ...k, isActive: !k.isActive } : k)),
    );
  };

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <header>
        <h1 className="font-display text-3xl font-extrabold text-text-primary">
          TGMDB Public API Keys
        </h1>
        <p className="mt-1 text-sm text-text-secondary">
          Manage scoped developer keys and rate limits for external apps querying `/api/v1/tgmdb/*`.
        </p>
      </header>

      <div className="space-y-4">
        {keys.map((key) => (
          <div
            key={key.id}
            className="flex flex-col gap-4 rounded-xl border border-white/[0.08] bg-surface p-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="space-y-1.5">
              <div className="flex items-center gap-2.5">
                <KeyRound className="h-4 w-4 text-gold" />
                <h2 className="font-display text-base font-bold text-text-primary">
                  {key.name}
                </h2>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                    key.isActive
                      ? 'bg-emerald/15 text-emerald'
                      : 'bg-crimson/15 text-crimson'
                  }`}
                >
                  {key.isActive ? 'Active' : 'Revoked'}
                </span>
              </div>
              <p className="font-mono text-xs text-text-secondary">
                {key.prefix}_•••••••••••• · {key.rateLimitRpm} req/min · Last used {key.lastUsed}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {key.scopes.map((scope) => (
                  <span
                    key={scope}
                    className="rounded bg-obsidian border border-white/10 px-2 py-0.5 text-[10px] font-medium text-text-secondary"
                  >
                    {scope}
                  </span>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => toggleKey(key.id)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                key.isActive
                  ? 'border border-crimson/40 bg-crimson/10 text-crimson hover:bg-crimson hover:text-white'
                  : 'border border-emerald/40 bg-emerald/10 text-emerald hover:bg-emerald hover:text-obsidian'
              }`}
            >
              {key.isActive ? 'Revoke Key' : 'Restore Key'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
