import { Globe } from 'lucide-react';

const WINDOWS = [
  { movie: 'The Gold Coast Heir', window: 'Window 1 (Days 1–30)', countries: 'GH, NG', tier: 'Early Access Rental', downloads: 'Streaming Only' },
  { movie: 'The Gold Coast Heir', window: 'Window 2 (Days 31–180)', countries: 'GH, NG, GB, US', tier: 'Subscription', downloads: 'Stream + Offline' },
  { movie: 'Accra Nights', window: 'Active', countries: 'GH, NG', tier: 'Subscription', downloads: 'Stream + Offline' },
  { movie: 'Lagos Express (YouTube)', window: 'Active', countries: 'Global (*)', tier: 'Free', downloads: 'Embed Only' },
];

export default function TerritoryRightsPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <header>
        <h1 className="font-display text-3xl font-extrabold text-text-primary">
          Territory Rights & Release Windows
        </h1>
        <p className="mt-1 text-sm text-text-secondary">
          Configure country availability, offline permissions, and automated early-access → free/subscription transitions.
        </p>
      </header>

      <div className="overflow-x-auto rounded-xl border border-white/[0.08] bg-surface">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-white/[0.08] text-[11px] uppercase tracking-wider text-text-muted">
            <tr>
              <th className="px-5 py-3.5">Title</th>
              <th className="px-5 py-3.5">Release Window</th>
              <th className="px-5 py-3.5">Territories</th>
              <th className="px-5 py-3.5">Access Tier</th>
              <th className="px-5 py-3.5">Offline Policy</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.06]">
            {WINDOWS.map((row, idx) => (
              <tr key={`${row.movie}-${idx}`} className="hover:bg-white/[0.02]">
                <td className="px-5 py-4 font-display font-bold text-text-primary">{row.movie}</td>
                <td className="px-5 py-4 text-text-secondary">{row.window}</td>
                <td className="px-5 py-4">
                  <span className="inline-flex items-center gap-1.5 rounded bg-obsidian border border-white/10 px-2 py-0.5 text-xs font-semibold text-text-primary">
                    <Globe className="h-3 w-3 text-gold" />
                    {row.countries}
                  </span>
                </td>
                <td className="px-5 py-4 text-gold font-medium">{row.tier}</td>
                <td className="px-5 py-4 text-text-secondary">{row.downloads}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
