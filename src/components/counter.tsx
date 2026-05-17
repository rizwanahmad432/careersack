"use client"

import * as React from "react"
import { motion, useSpring, useTransform, useInView } from "framer-motion"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"

interface CounterProps {
  from?: number
  to: number
  duration?: number
  delay?: number
  once?: boolean
  className?: string
}

export function Counter({
  from = 0,
  to,
  duration = 2,
  delay = 0,
  once = true,
  className,
}: CounterProps) {
  const ref = React.useRef(null)
  const isInView = useInView(ref, { once, margin: "-10% 0px" })
  const prefersReducedMotion = usePrefersReducedMotion()

  const spring = useSpring(from, {
    damping: 30,
    stiffness: 100,
    mass: 1,
  })

  React.useEffect(() => {
    if (prefersReducedMotion) {
      spring.set(to)
    } else if (isInView) {
      const timeout = setTimeout(() => {
        spring.set(to)
      }, delay * 1000)
      return () => clearTimeout(timeout)
    } else {
      spring.set(from)
    }
  }, [spring, isInView, to, from, prefersReducedMotion, delay])

  const display = useTransform(spring, (current) =>
    Math.round(current).toLocaleString()
  )

  return (
    <motion.span ref={ref} className={className}>
      {display}
    </motion.span>
  )
}
