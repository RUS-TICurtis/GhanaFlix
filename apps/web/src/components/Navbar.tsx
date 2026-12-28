'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bell, Search } from 'lucide-react';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/movies/the-gold-coast-heir', label: 'Movies' },
  { href: '/creators', label: 'Creators' },
  { href: '/tgmdb', label: 'TGMDB' },
  { href: '/downloads', label: 'Downloads' },
];

export function Navbar({ solid = false }: { solid?: boolean }) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    const root = '/' + href.split('/')[1];
    return pathname.startsWith(root);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 h-16 transition-colors duration-300 ${
        solid
          ? 'bg-obsidian/95 backdrop-blur-md border-b border-white/[0.08]'
          : 'bg-gradient-to-b from-obsidian/95 via-obsidian/65 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-6 lg:px-10">
        <div className="flex items-center gap-8 lg:gap-10">
          <Link
            href="/"
            className="font-display text-xl font-extrabold tracking-tight text-gold hover:opacity-90 transition-opacity"
          >
            GHANAFLIX
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-1 text-sm font-medium transition-colors ${
                    active
                      ? 'text-text-primary'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-[2px] h-[2px] rounded-full bg-gold" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <Link
            href="/tgmdb"
            aria-label="Search movies and TGMDB"
            className="rounded-full p-2 text-text-secondary hover:bg-white/[0.06] hover:text-text-primary transition-colors"
          >
            <Search className="h-4.5 w-4.5" />
          </Link>
          <button
            type="button"
            aria-label="Notifications"
            className="rounded-full p-2 text-text-secondary hover:bg-white/[0.06] hover:text-text-primary transition-colors"
          >
            <Bell className="h-4.5 w-4.5" />
          </button>
          <Link
            href="/profiles"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-gold/20 border border-gold/40 text-xs font-bold text-gold hover:bg-gold/30 transition-colors"
            title="Switch profile"
          >
            KW
          </Link>
        </div>
      </div>
    </header>
  );
}
