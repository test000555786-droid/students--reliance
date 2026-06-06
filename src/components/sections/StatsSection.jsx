'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import AnimatedCounter from '@/components/animations/AnimatedCounter'
import { STATS } from '@/data/stats'

export default function StatsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="relative py-20 md:py-24 overflow-hidden">
      {/* Deep navy gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-900 to-teal-900" />
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)', backgroundSize: '32px 32px' }} />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-teal-400/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-teal-400/20 to-transparent" />

      {/* Glow orbs */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-teal-500/10 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-navy-400/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-5">
            <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
            <span className="text-white/85 text-sm font-semibold">Our Track Record</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">
            Numbers That Tell{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-gold-300">
              Our Story
            </span>
          </h2>
          <p className="text-white/60 text-lg max-w-xl mx-auto">
            Over two decades of academic excellence, measured in student success.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className="relative group"
            >
              <div className="glass rounded-2xl p-6 text-center border border-white/10 hover:border-white/25 transition-all hover:bg-white/10">
                <div className="text-3xl mb-3">{stat.icon}</div>
                <div className={`text-4xl md:text-5xl font-display font-bold mb-1.5 ${stat.color}`}>
                  <AnimatedCounter
                    from={0}
                    to={stat.number}
                    duration={2}
                    delay={i * 0.2 + 0.5}
                    suffix={stat.suffix}
                    isDecimal={stat.isDecimal}
                  />
                </div>
                <p className="text-white font-semibold text-base mb-1">{stat.label}</p>
                <p className="text-white/45 text-xs">{stat.sublabel}</p>

                {/* Decorative glow */}
                <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity blur-xl -z-10 ${stat.bg}`} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Since 2001 Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-12 p-6 md:p-8 glass rounded-2xl border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gold-500 to-gold-600 flex items-center justify-center text-3xl shadow-xl shadow-gold-500/30 shrink-0">
              🏛️
            </div>
            <div>
              <p className="text-white font-display font-bold text-xl">Established Since 2001</p>
              <p className="text-white/60 text-sm mt-1">
                Building academic excellence in Puri for over two decades. Trusted by generation after generation of Puri families.
              </p>
            </div>
          </div>
          <div className="flex gap-3 shrink-0">
            <a
              href="/about"
              className="inline-flex items-center gap-2 px-5 py-3 bg-white/10 border border-white/20 text-white rounded-xl text-sm font-bold hover:bg-white/20 transition-all"
            >
              Our Story
            </a>
            <a
              href="/results"
              className="inline-flex items-center gap-2 px-5 py-3 bg-gold-500 hover:bg-gold-400 text-white rounded-xl text-sm font-bold shadow-lg shadow-gold-500/25 transition-all"
            >
              See Results
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
