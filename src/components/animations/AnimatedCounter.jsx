'use client'
import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

export default function AnimatedCounter({
  from = 0,
  to,
  duration = 2,
  delay = 0,
  suffix = '',
  isDecimal = false,
  className = '',
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const [displayValue, setDisplayValue] = useState(from)

  useEffect(() => {
    if (!isInView) return

    const startTime = performance.now()
    const totalDuration = duration * 1000

    const timer = setTimeout(() => {
      const frame = (currentTime) => {
        const elapsed = currentTime - startTime
        const progress = Math.min(elapsed / totalDuration, 1)

        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3)
        const current = from + (to - from) * eased

        setDisplayValue(isDecimal ? parseFloat(current.toFixed(1)) : Math.round(current))

        if (progress < 1) {
          requestAnimationFrame(frame)
        }
      }
      requestAnimationFrame(frame)
    }, delay * 1000)

    return () => clearTimeout(timer)
  }, [isInView, from, to, duration, delay, isDecimal])

  return (
    <span ref={ref} className={`counter-text ${className}`}>
      {isDecimal ? displayValue.toFixed(1) : displayValue}
      {suffix}
    </span>
  )
}
