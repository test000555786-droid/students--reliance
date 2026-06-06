'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { cn } from '@/lib/utils'

export default function FadeIn({
  children,
  className,
  direction = 'up',
  delay = 0,
  duration = 0.6,
  once = true,
  margin = '-60px',
  distance = 40,
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once, margin })

  const directions = {
    up: { initial: { y: distance, opacity: 0 }, animate: { y: 0, opacity: 1 } },
    down: { initial: { y: -distance, opacity: 0 }, animate: { y: 0, opacity: 1 } },
    left: { initial: { x: -distance, opacity: 0 }, animate: { x: 0, opacity: 1 } },
    right: { initial: { x: distance, opacity: 0 }, animate: { x: 0, opacity: 1 } },
    none: { initial: { opacity: 0 }, animate: { opacity: 1 } },
    scale: { initial: { scale: 0.9, opacity: 0 }, animate: { scale: 1, opacity: 1 } },
  }

  const variant = directions[direction] || directions.up

  return (
    <motion.div
      ref={ref}
      className={cn(className)}
      initial={variant.initial}
      animate={isInView ? variant.animate : variant.initial}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  )
}
