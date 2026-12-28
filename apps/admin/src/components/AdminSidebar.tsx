'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Building2,
  Database,
  Film,
  Globe,
  KeyRound,
  LayoutDashboard,
  Sparkles,
} from 'lucide-react';

const NAV_ITEMS = [
  { href: '/', label: 'Movie Review Queue', count: 6, icon: Film },
  { href: '/studios', label: 'Production Companies', count: 3, icon: Building2 },
  { href: '/rights', label: 'Territory Rights', icon: Globe },
  { href: '/tgmdb', label: 'TGMDB Submissions', count: 14, icon: Database },
  { href: '/creators', label: 'Creator Moderation', icon: Sparkles },
  { href: '/api-keys', label: 'TGMDB API Keys', icon: KeyRound },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-white/[0.08] bg-surface px-4 py-6 lg:flex">
      <Link href="/" className="px-2 pb-6 border-b border-white/[0.08]">
        <span className="font-display text-lg font-extrabold tracking-tight text-gold">
          GHANAFLIX
        </span>
        <span className="ml-1.5 rounded bg-gold/15 border border-gold/30 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold">
          Admin
        </span>
        <p className="mt-1 text-[11px] text-text-muted">
          Moderation & Rights Portal
        </p>
      </Link>

      <nav className="mt-5 flex-1 space-y-1">
        {NAV_ITEMS.map((item) => {
          const active =
            item.href === '/'
              ? pathname === '/'
              : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? 'bg-gold/15 text-gold border border-gold/30'
                  : 'text-text-secondary hover:bg-white/[0.05] hover:text-text-primary border border-transparent'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Icon className="h-4 w-4 shrink-0" />
                {item.label}
              </span>
              {item.count !== undefined && (
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold tabular-nums ${
                    active
                      ? 'bg-gold text-obsidian'
                      : 'bg-obsidian text-text-secondary'
                  }`}
                >
                  {item.count}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/[0.08] pt-4 px-2">
        <a
          href="http://localhost:3000"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 text-xs font-medium text-text-secondary hover:text-gold transition-colors"
        >
          <LayoutDashboard className="h-3.5 w-3.5" />
          Open Consumer Web App ↗
        </a>
      </div>
    </aside>
  );
}
