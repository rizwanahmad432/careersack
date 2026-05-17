'use client';

import { useReducedMotion } from 'framer-motion';

export function usePrefersReducedMotion() {
  const prefersReducedMotion = useReducedMotion();
  return prefersReducedMotion;
}
