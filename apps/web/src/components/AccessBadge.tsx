import type { AccessTier } from '@ghanaflix/shared';

interface AccessBadgeProps {
  tier: AccessTier;
  compact?: boolean;
}

export function AccessBadge({ tier, compact = false }: AccessBadgeProps) {
  const base = compact
    ? 'px-2 py-0.5 text-[10px] font-semibold tracking-wider uppercase rounded'
    : 'px-2.5 py-1 text-[11px] font-semibold tracking-wider uppercase rounded-full';

  if (tier === 'free') {
    return (
      <span className={`${base} bg-emerald/20 text-emerald border border-emerald/30`}>
        Free
      </span>
    );
  }
  if (tier === 'early_access_rental') {
    return (
      <span className={`${base} bg-gold/20 text-gold border border-gold/40`}>
        Early Access
      </span>
    );
  }
  return (
    <span className={`${base} bg-white/10 text-text-primary border border-white/15`}>
      Included
    </span>
  );
}
