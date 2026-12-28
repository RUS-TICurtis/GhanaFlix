'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Eye, EyeOff, Film } from 'lucide-react';
import { MOVIES } from '@/lib/mock-data';

export default function AuthPage() {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-obsidian px-4 py-16">
      {/* Blurred Poster Collage Backdrop */}
      <div className="pointer-events-none absolute inset-0 grid grid-cols-4 gap-3 opacity-25 blur-[6px] scale-105">
        {MOVIES.concat(MOVIES).slice(0, 12).map((movie, idx) => (
          <div key={`${movie.id}-${idx}`} className="relative overflow-hidden rounded-lg">
            <img
              src={movie.posterUrl}
              alt=""
              className="h-full w-full object-cover"
            />
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-obsidian/90 via-obsidian/85 to-obsidian/95" />

      {/* Wordmark */}
      <Link
        href="/"
        className="absolute left-6 top-6 z-20 lg:left-10"
      >
        <span className="font-display text-2xl font-extrabold tracking-tight text-gold">
          GHANAFLIX
        </span>
        <span className="block text-[11px] font-medium tracking-wider uppercase text-text-secondary">
          Home of African Cinema
        </span>
      </Link>

      {/* Auth Card */}
      <div className="relative z-10 w-full max-w-[440px] rounded-xl border border-white/[0.08] bg-surface/95 p-8 backdrop-blur-xl shadow-2xl">
        {/* Segmented Tab Toggle */}
        <div className="mb-7 grid grid-cols-2 rounded-lg bg-obsidian/80 p-1 border border-white/[0.06]">
          <button
            type="button"
            onClick={() => setMode('signin')}
            className={`rounded-md py-2 text-sm font-semibold transition-colors ${
              mode === 'signin'
                ? 'bg-surface-hover text-text-primary shadow-sm'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => setMode('signup')}
            className={`rounded-md py-2 text-sm font-semibold transition-colors ${
              mode === 'signup'
                ? 'bg-surface-hover text-text-primary shadow-sm'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            Create Account
          </button>
        </div>

        <h1 className="font-display text-2xl font-bold text-text-primary">
          {mode === 'signin' ? 'Welcome back' : 'Join GhanaFlix'}
        </h1>
        <p className="mt-1 text-sm text-text-secondary">
          {mode === 'signin'
            ? 'Stream African films, creator reels, and explore TGMDB.'
            : 'Create your free account to watch and save your watchlist.'}
        </p>

        <form className="mt-6 space-y-4">
          {mode === 'signup' && (
            <div>
              <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                Full name
              </label>
              <input
                type="text"
                placeholder="Kwame Mensah"
                className="w-full rounded-lg border border-white/10 bg-obsidian/70 px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-gold focus:outline-none"
              />
            </div>
          )}

          <div>
            <label className="mb-1.5 block text-xs font-medium text-text-secondary">
              Email address
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full rounded-lg border border-white/10 bg-obsidian/70 px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-gold focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-text-secondary">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                className="w-full rounded-lg border border-white/10 bg-obsidian/70 px-3.5 py-2.5 pr-10 text-sm text-text-primary placeholder:text-text-muted focus:border-gold focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label="Toggle password visibility"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {mode === 'signin' && (
            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-text-secondary cursor-pointer">
                <input
                  type="checkbox"
                  defaultChecked
                  className="h-3.5 w-3.5 rounded border-white/20 bg-obsidian accent-gold"
                />
                Remember this device
              </label>
              <button type="button" className="font-medium text-gold hover:underline">
                Forgot password?
              </button>
            </div>
          )}

          <Link
            href="/profiles"
            className="mt-2 flex w-full items-center justify-center rounded-full bg-gold py-3 text-sm font-bold text-obsidian hover:bg-gold-hover transition-colors"
          >
            {mode === 'signin' ? 'Sign In' : 'Create Free Account'}
          </Link>
        </form>

        <div className="my-6 flex items-center gap-3 text-[11px] uppercase tracking-wider text-text-muted">
          <div className="h-px flex-1 bg-white/[0.08]" />
          <span>Industry Partner</span>
          <div className="h-px flex-1 bg-white/[0.08]" />
        </div>

        <Link
          href="/auth?studio=true"
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/12 bg-white/[0.03] px-4 py-2.5 text-xs font-semibold text-text-primary hover:border-gold/40 hover:bg-white/[0.06] transition-colors"
        >
          <Film className="h-4 w-4 text-gold" />
          Register as a Production Studio / Distributor
        </Link>
      </div>
    </div>
  );
}
