'use client';

import { motion } from 'framer-motion';

export function ResumeIllustration() {
  return (
    <svg viewBox="0 0 400 300" className="w-full h-full text-primary" fill="none" xmlns="http://www.w3.org/2000/svg">
      <motion.rect
        initial={{ opacity: 0, pathLength: 0 }}
        animate={{ opacity: 1, pathLength: 1 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        x="100" y="40" width="200" height="220" rx="8"
        stroke="currentColor" strokeWidth="4"
        className="stroke-muted-foreground/30"
      />
      
      <motion.path
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        d="M130 80h140M130 110h140M130 140h100M130 190h140M130 220h80"
        stroke="currentColor" strokeWidth="4" strokeLinecap="round"
      />
      
      {/* Decorative floating elements */}
      <motion.circle
        initial={{ scale: 0 }}
        animate={{ scale: 1, y: [0, -10, 0] }}
        transition={{ 
          scale: { delay: 0.5, type: 'spring' },
          y: { duration: 3, repeat: Infinity, ease: 'easeInOut' }
        }}
        cx="320" cy="80" r="16"
        fill="currentColor" className="fill-primary/20"
      />
      
      <motion.rect
        initial={{ scale: 0 }}
        animate={{ scale: 1, y: [0, 10, 0] }}
        transition={{ 
          scale: { delay: 0.7, type: 'spring' },
          y: { duration: 4, repeat: Infinity, ease: 'easeInOut' }
        }}
        x="60" y="160" width="32" height="32" rx="4"
        fill="currentColor" className="fill-blue-500/20"
      />
    </svg>
  );
}

export function PortfolioIllustration() {
  return (
    <svg viewBox="0 0 400 300" className="w-full h-full text-primary" fill="none" xmlns="http://www.w3.org/2000/svg">
      <motion.rect
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        x="80" y="60" width="240" height="180" rx="12"
        stroke="currentColor" strokeWidth="4"
        className="stroke-muted-foreground/30"
      />
      
      <motion.path
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        d="M80 120h240"
        stroke="currentColor" strokeWidth="4"
      />
      
      <motion.rect
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        x="120" y="150" width="70" height="60" rx="4"
        fill="currentColor" className="fill-primary/20"
      />
      
      <motion.rect
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        x="210" y="150" width="70" height="60" rx="4"
        fill="currentColor" className="fill-blue-500/20"
      />
      
      {/* Floating browser dots */}
      <motion.circle initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.4 }} cx="100" cy="90" r="4" fill="currentColor" />
      <motion.circle initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.5 }} cx="116" cy="90" r="4" fill="currentColor" />
      <motion.circle initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.6 }} cx="132" cy="90" r="4" fill="currentColor" />
    </svg>
  );
}

export function OutreachIllustration() {
  return (
    <svg viewBox="0 0 400 300" className="w-full h-full text-primary" fill="none" xmlns="http://www.w3.org/2000/svg">
      <motion.path
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1 }}
        d="M80 100l120 80 120-80v100a8 8 0 01-8 8H88a8 8 0 01-8-8V100z"
        stroke="currentColor" strokeWidth="4" strokeLinejoin="round"
        className="stroke-muted-foreground/30"
      />
      
      <motion.path
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        d="M80 100a8 8 0 018-8h224a8 8 0 018 8"
        stroke="currentColor" strokeWidth="4" strokeLinejoin="round"
        className="stroke-muted-foreground/30"
      />
      
      <motion.path
        initial={{ pathLength: 0, x: -20, y: 20 }}
        animate={{ pathLength: 1, x: 0, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        d="M160 50l40-30 40 30"
        stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"
      />
      <motion.path
        initial={{ pathLength: 0, y: 20 }}
        animate={{ pathLength: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        d="M200 20v80"
        stroke="currentColor" strokeWidth="4" strokeLinecap="round"
      />
      
      {/* Sending animation particles */}
      <motion.circle
        initial={{ scale: 0, y: 0, opacity: 1 }}
        animate={{ scale: 1, y: -60, opacity: 0 }}
        transition={{ duration: 2, repeat: Infinity, delay: 1 }}
        cx="200" cy="140" r="4" fill="currentColor"
      />
    </svg>
  );
}
