'use client';

import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/use-prefers-reduced-motion';

export function BrandingPanel() {
  const reducedMotion = usePrefersReducedMotion();

  const content = (
    <div className="relative z-10 text-center max-w-lg">
      <h2 className="text-4xl lg:text-5xl font-bold text-white tracking-tight mb-6 leading-tight">
        Build a portfolio that <span className="text-blue-500">stands out</span>.
      </h2>
      <p className="text-zinc-400 text-lg">
        Create, manage, and share your professional journey with beautiful, customizable templates designed for modern tech careers.
      </p>
    </div>
  );

  if (reducedMotion) {
    return (
      <div className="hidden lg:flex flex-1 bg-zinc-900 relative overflow-hidden flex-col items-center justify-center p-12">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)] opacity-50"></div>
        {content}
      </div>
    );
  }

  return (
    <div className="hidden lg:flex flex-1 bg-zinc-900 relative overflow-hidden flex-col items-center justify-center p-12">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)] opacity-50"></div>
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
        className="relative z-10"
      >
        {content}
      </motion.div>
    </div>
  );
}
