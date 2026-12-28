import Link from 'next/link';
import { Globe, Plus } from 'lucide-react';
import { USER_PROFILES } from '@/lib/mock-data';

export default function ProfilesPage() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-obsidian px-6">
      <header className="absolute inset-x-0 top-0 flex h-16 items-center justify-between px-6 lg:px-10">
        <Link href="/" className="font-display text-xl font-extrabold tracking-tight text-gold">
          GHANAFLIX
        </Link>
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-surface px-3.5 py-1.5 text-xs font-medium text-text-secondary">
          <Globe className="h-3.5 w-3.5 text-gold" />
          Ghana (GH) · English
        </div>
      </header>

      <div className="w-full max-w-3xl text-center">
        <h1 className="font-display text-4xl font-bold tracking-tight text-text-primary sm:text-5xl">
          Who&apos;s watching?
        </h1>

        <div className="mt-12 flex flex-wrap items-start justify-center gap-7">
          {USER_PROFILES.map((profile, idx) => (
            <Link key={profile.id} href="/" className="group flex flex-col items-center gap-3">
              <div
                className={`relative flex h-36 w-36 items-center justify-center rounded-xl bg-surface text-3xl font-display font-extrabold tracking-tight transition-all duration-300 group-hover:scale-105 ${
                  idx === 0
                    ? 'border-2 border-gold shadow-[0_0_24px_rgba(229,169,59,0.2)]'
                    : 'border border-white/10 group-hover:border-gold/60'
                }`}
                style={{ color: profile.accentColor }}
              >
                {profile.avatarInitials}
                {profile.isKids && (
                  <span className="absolute bottom-2.5 rounded bg-emerald/20 border border-emerald/40 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald">
                    Kids
                  </span>
                )}
              </div>
              <span className="text-sm font-medium text-text-secondary group-hover:text-text-primary transition-colors">
                {profile.name}
              </span>
            </Link>
          ))}

          <button
            type="button"
            className="group flex flex-col items-center gap-3"
          >
            <div className="flex h-36 w-36 items-center justify-center rounded-xl border border-dashed border-white/20 bg-surface/50 text-text-secondary transition-all duration-300 group-hover:border-gold/60 group-hover:text-gold">
              <Plus className="h-10 w-10" />
            </div>
            <span className="text-sm font-medium text-text-secondary group-hover:text-text-primary transition-colors">
              Add Profile
            </span>
          </button>
        </div>

        <button
          type="button"
          className="mt-12 rounded-full border border-white/15 px-7 py-2.5 text-sm font-semibold text-text-secondary hover:border-gold hover:text-gold transition-colors"
        >
          Manage Profiles
        </button>
      </div>
    </div>
  );
}
