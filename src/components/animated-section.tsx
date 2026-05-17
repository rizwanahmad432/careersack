"use client"

import * as React from "react"
import { motion, useInView, Variants, HTMLMotionProps } from "framer-motion"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"

interface AnimatedSectionProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  delay?: number
  direction?: "up" | "down" | "left" | "right" | "none"
  once?: boolean
}

export function AnimatedSection({
  children,
  delay = 0,
  direction = "up",
  once = true,
  className,
  ...props
}: AnimatedSectionProps) {
  const ref = React.useRef(null)
  const isInView = useInView(ref, { once, margin: "-10% 0px" })
  const prefersReducedMotion = usePrefersReducedMotion()

  const variants: Variants = {
    hidden: {
      opacity: 0,
      y: direction === "up" ? 40 : direction === "down" ? -40 : 0,
      x: direction === "left" ? 40 : direction === "right" ? -40 : 0,
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: {
        duration: 0.7,
        delay: delay,
        ease: [0.21, 0.47, 0.32, 0.98], // easeOutCubic
      },
    },
  }

  if (prefersReducedMotion) {
    return (
      <div ref={ref} className={className} {...props}>
        {children}
      </div>
    )
  }

  const baseVariants = direction === "none" ? { 
    hidden: { opacity: 0 }, 
    visible: { opacity: 1, transition: { duration: 0.7, delay } } 
  } : variants

  return (
    <motion.div
      ref={ref}
      variants={baseVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className={className}
      {...(props as HTMLMotionProps<"div">)}
    >
      {children}
    </motion.div>
  )
}
