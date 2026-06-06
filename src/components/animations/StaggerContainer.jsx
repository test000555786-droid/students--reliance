'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { cn } from '@/lib/utils'

const containerVariants = (staggerDelay) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: staggerDelay,
      delayChildren: 0.1,
    },
  },
})

const itemVariants = (direction, distance) => {
  const directions = {
    up: { hidden: { y: distance, opacity: 0 }, visible: { y: 0, opacity: 1 } },
    left: { hidden: { x: -distance, opacity: 0 }, visible: { x: 0, opacity: 1 } },
    right: { hidden: { x: distance, opacity: 0 }, visible: { x: 0, opacity: 1 } },
    scale: { hidden: { scale: 0.85, opacity: 0 }, visible: { scale: 1, opacity: 1 } },
    none: { hidden: { opacity: 0 }, visible: { opacity: 1 } },
  }
  return directions[direction] || directions.up
}

export function StaggerContainer({
  children,
  className,
  staggerDelay = 0.1,
  once = true,
  margin = '-60px',
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once, margin })

  return (
    <motion.div
      ref={ref}
      className={cn(className)}
      variants={containerVariants(staggerDelay)}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({
  children,
  className,
  direction = 'up',
  distance = 30,
  duration = 0.55,
}) {
  return (
    <motion.div
      className={cn(className)}
      variants={itemVariants(direction, distance)}
      transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export default StaggerContainer
