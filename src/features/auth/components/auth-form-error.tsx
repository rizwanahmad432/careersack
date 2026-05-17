'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { usePrefersReducedMotion } from '../hooks/use-prefers-reduced-motion';
import { AlertCircle } from 'lucide-react';
import { ReactNode } from 'react';

export function AuthFormError({ error, children }: { error: string | null; children?: ReactNode }) {
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion) {
    if (!error) return null;
    return (
      <div aria-live="polite">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription className="ml-2">
            {error}
            {children && <span className="ml-1">{children}</span>}
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div aria-live="polite">
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -10, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="overflow-hidden"
          >
            <Alert variant="destructive" className="mb-4">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription className="ml-2">
                {error}
                {children && <span className="ml-1">{children}</span>}
              </AlertDescription>
            </Alert>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function InlineFieldError({ error }: { error?: string }) {
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion) {
    if (!error) return null;
    return <p className="text-sm font-medium text-destructive mt-1">{error}</p>;
  }

  return (
    <AnimatePresence>
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2 }}
          className="text-sm font-medium text-destructive mt-1"
        >
          {error}
        </motion.p>
      )}
    </AnimatePresence>
  );
}
