'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { INSTITUTE } from '@/constants'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.3 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Gradient Mesh */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-800 to-teal-900" />

      {/* Geometric shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-teal-600/10 blur-3xl" />
        <div className="absolute -bottom-48 -left-32 w-[500px] h-[500px] rounded-full bg-navy-600/20 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-teal-500/5 blur-3xl" />

        {/* Floating dots grid */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(148,163,184,0.3) 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }}
        />

        {/* Diagonal accent line */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1440 900" fill="none" xmlns="http://www.w3.org/2000/svg">
          <line x1="0" y1="600" x2="800" y2="0" stroke="rgba(255,255,255,0.04)" strokeWidth="2" />
          <line x1="400" y1="900" x2="1440" y2="100" stroke="rgba(20,184,166,0.08)" strokeWidth="2" />
          <circle cx="900" cy="200" r="300" stroke="rgba(255,255,255,0.03)" strokeWidth="1" fill="none" />
        </svg>
      </div>

      {/* Main Content and Floating Cards Container */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-28 pb-20 flex flex-col xl:flex-row items-center justify-between gap-10 xl:gap-8 min-h-screen">
        
        {/* Left Content Area */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-2xl xl:max-w-[650px] w-full z-10"
        >
          {/* Trust Badge */}
          <motion.div variants={itemVariants}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-white/20 mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
              <span className="text-white/90 text-xs font-medium">
                🎓 Puri&apos;s Most Trusted Coaching Since 2001
              </span>
            </div>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] font-display font-bold text-white leading-[1.15] mb-5"
          >
            Build a Strong{' '}
            <span className="relative inline-block">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-gold-300">
                Academic
              </span>
            </span>
            <br />
            Foundation
          </motion.h1>

          {/* Subtext */}
          <motion.p
            variants={itemVariants}
            className="text-base md:text-lg text-white/70 leading-relaxed mb-8 max-w-xl"
          >
            Trusted coaching institute in Puri for{' '}
            <span className="text-teal-300 font-semibold">CBSE & ICSE students</span>{' '}
            from Class IV to X. Expert teachers, proven results, and a nurturing environment.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-3 mb-10">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-gold-500 hover:bg-gold-400 text-white font-bold text-sm rounded-xl shadow-xl shadow-gold-500/30 transition-all hover:scale-[1.03] active:scale-[0.98] cta-pulse"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.069A1 1 0 0121 8.82V15a1 1 0 01-.553.894L16 18M15 10l-5 2.5-4.553-2.069A1 1 0 005 9.82V16a1 1 0 00.553.894L10 19.5l5-2.5V10z" />
              </svg>
              Book Free Demo Class
            </Link>
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold text-sm rounded-xl border border-white/25 backdrop-blur-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              Explore Courses
            </Link>
          </motion.div>

          {/* Trust Badges Row */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-3"
          >
            {[
              { icon: '🗓️', number: '23+', label: 'Years Experience' },
              { icon: '👨‍🎓', number: '500+', label: 'Students Taught' },
              { icon: '⭐', number: '4.4★', label: 'Google Rating' },
              { icon: '📈', number: '95%', label: 'Board Pass Rate' },
            ].map((badge) => (
              <div
                key={badge.label}
                className="flex items-center gap-2 px-3 py-2 glass rounded-xl border border-white/15"
              >
                <span className="text-xl">{badge.icon}</span>
                <div>
                  <p className="text-white font-bold font-display text-sm leading-tight">{badge.number}</p>
                  <p className="text-white/55 text-[11px]">{badge.label}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Side - Floating Cards Layout */}
        <div className="hidden xl:block w-full max-w-[340px] shrink-0 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="flex flex-col gap-4"
          >
            <motion.div
              className="animate-float glass rounded-xl p-4 shadow-2xl bg-white/5 border border-white/10 ml-auto w-[90%]"
              style={{ animationDelay: '0s' }}
            >
              <div className="flex items-center gap-3 mb-2.5">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-500 to-teal-600 flex items-center justify-center text-lg">🏆</div>
                <div>
                  <p className="text-white font-bold text-xs">Board Results 2024</p>
                  <p className="text-white/60 text-[10px]">CBSE & ICSE</p>
                </div>
              </div>
              <div className="flex gap-1.5">
                {['91%', '89%', '88%', '92%'].map((score) => (
                  <span key={score} className="px-1.5 py-0.5 bg-white/15 rounded text-white text-[10px] font-bold">{score}</span>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="animate-float-delayed glass rounded-xl p-4 shadow-2xl bg-white/5 border border-white/10 mr-auto w-[85%]"
              style={{ animationDelay: '1.5s' }}
            >
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-gold-400 text-lg">⭐</span>
                <span className="text-white font-bold text-base">4.4 / 5.0</span>
              </div>
              <p className="text-white/60 text-[10px]">50+ Parent Reviews on Google</p>
              <div className="flex mt-1.5 text-gold-400 text-xs tracking-widest">★★★★☆</div>
            </motion.div>

            <motion.div
              className="animate-float glass rounded-xl p-4 shadow-2xl bg-white/5 border border-white/10 ml-6 w-[85%]"
              style={{ animationDelay: '0.8s' }}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gold-500 to-gold-600 flex items-center justify-center text-white font-bold text-base shadow-lg">23+</div>
                <div>
                  <p className="text-white font-bold text-sm">Years of Trust</p>
                  <p className="text-white/60 text-[10px]">Since 2001 in Puri</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-white/40 text-[10px] font-bold uppercase tracking-[0.2em]">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-white/40 to-transparent" />
        </div>
      </motion.div>
    </section>
  )
}
