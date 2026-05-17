'use client';

import { usePrefersReducedMotion } from '../hooks/use-prefers-reduced-motion';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Loader2 } from 'lucide-react';
import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface SubmitButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  isPending?: boolean;
  isSuccess?: boolean;
  loadingText?: string;
}

const baseClass =
  'inline-flex w-full items-center justify-center rounded-lg text-sm font-medium h-9 px-4 py-2 ' +
  'bg-blue-600 text-white hover:bg-blue-700 transition-colors ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 ' +
  'disabled:pointer-events-none disabled:opacity-60 select-none';

export const SubmitButton = forwardRef<HTMLButtonElement, SubmitButtonProps>(
  ({ children, isPending, isSuccess, loadingText = 'Please wait...', className, disabled, style, ...props }, ref) => {
    const reducedMotion = usePrefersReducedMotion();

    const isDisabled = isPending || isSuccess || disabled;

    const innerContent = isSuccess ? (
      <Check className="h-4 w-4" />
    ) : isPending ? (
      <span className="flex items-center gap-2">
        <Loader2 className="h-4 w-4 animate-spin" />
        <span>{loadingText}</span>
      </span>
    ) : (
      <>{children}</>
    );

    if (reducedMotion) {
      return (
        <button
          ref={ref}
          disabled={isDisabled}
          className={cn(baseClass, className)}
          style={style}
          {...props}
        >
          {innerContent}
        </button>
      );
    }

    return (
      <motion.div
        whileHover={!isDisabled ? { y: -1, boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' } : undefined}
        whileTap={!isDisabled ? { scale: 0.98 } : undefined}
        transition={{ duration: 0.15, ease: 'easeOut' }}
        style={style}
      >
        <button
          ref={ref}
          disabled={isDisabled}
          className={cn(baseClass, className)}
          {...props}
        >
          <AnimatePresence mode="wait">
            {isSuccess ? (
              <motion.span
                key="success"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-2"
              >
                <Check className="h-4 w-4" />
              </motion.span>
            ) : isPending ? (
              <motion.span
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="flex items-center gap-2"
              >
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>{loadingText}</span>
              </motion.span>
            ) : (
              <motion.span
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                {children}
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </motion.div>
    );
  }
);

SubmitButton.displayName = 'SubmitButton';
