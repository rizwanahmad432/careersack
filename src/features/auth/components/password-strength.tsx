'use client';

import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/use-prefers-reduced-motion';

export function PasswordStrength({ password }: { password?: string }) {
  const reducedMotion = usePrefersReducedMotion();
  const value = password || '';

  // Very simple strength calculation
  let score = 0;
  if (value.length > 0) score += 1;
  if (value.length >= 8) score += 1;
  if (/[A-Z]/.test(value)) score += 1;
  if (/[0-9]/.test(value)) score += 1;
  if (/[^A-Za-z0-9]/.test(value)) score += 1;

  // Max score is 5. We map to 0, 33, 66, 100 widths
  let percentage = 0;
  let color = 'bg-gray-200 dark:bg-gray-800';

  if (score === 1 || score === 2) {
    percentage = 33;
    color = 'bg-red-500';
  } else if (score === 3 || score === 4) {
    percentage = 66;
    color = 'bg-amber-500';
  } else if (score >= 5) {
    percentage = 100;
    color = 'bg-green-500';
  }

  if (value.length === 0) {
    percentage = 0;
    color = 'bg-gray-200 dark:bg-gray-800';
  }

  return (
    <div className="w-full mt-2">
      <div className="h-1.5 w-full bg-gray-200 dark:bg-zinc-800 rounded-full overflow-hidden">
        {reducedMotion ? (
          <div
            className={`h-full ${color}`}
            style={{ width: `${percentage}%` }}
          />
        ) : (
          <motion.div
            className={`h-full ${color}`}
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          />
        )}
      </div>
      <p className="text-[10px] text-muted-foreground mt-1 text-right">
        {score < 3 ? 'Weak' : score < 5 ? 'Good' : 'Strong'}
      </p>
    </div>
  );
}
