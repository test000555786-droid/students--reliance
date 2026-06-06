'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import SectionHeader from '@/components/ui/SectionHeader'

const FEATURES = [
  {
    icon: '👨‍🏫',
    title: 'Expert & Caring Faculty',
    description:
      'Our teachers are not just qualified — they genuinely care. Known for being friendly and talented, they create a warm environment where students thrive.',
    color: 'from-navy-700 to-navy-600',
    lightBg: 'bg-blue-50',
    border: 'border-blue-100',
    highlight: 'text-navy-700',
  },
  {
    icon: '🎯',
    title: 'Personalized Attention',
    description:
      'Small batch sizes ensure every student gets individual focus. We track each child\'s progress and address weak areas before they become problems.',
    color: 'from-teal-600 to-teal-500',
    lightBg: 'bg-teal-50',
    border: 'border-teal-100',
    highlight: 'text-teal-700',
  },
  {
    icon: '📊',
    title: 'Result-Driven Teaching',
    description:
      'Regular tests, mock exams, and detailed feedback sessions ensure students are always improving. Our 95% board pass rate speaks for itself.',
    color: 'from-gold-600 to-gold-500',
    lightBg: 'bg-amber-50',
    border: 'border-amber-100',
    highlight: 'text-amber-700',
  },
  {
    icon: '🌱',
    title: 'Holistic Development',
    description:
      'Beyond academics, we develop confidence, discipline, and a love for learning — skills that help students succeed in school and beyond.',
    color: 'from-emerald-600 to-emerald-500',
    lightBg: 'bg-emerald-50',
    border: 'border-emerald-100',
    highlight: 'text-emerald-700',
  },
  {
    icon: '📚',
    title: 'CBSE & ICSE Expertise',
    description:
      'Specialized coaching for both major boards. Our curriculum is aligned with the latest syllabus and exam patterns for Classes IV–X.',
    color: 'from-purple-600 to-purple-500',
    lightBg: 'bg-purple-50',
    border: 'border-purple-100',
    highlight: 'text-purple-700',
  },
  {
    icon: '💬',
    title: 'Regular Parent Updates',
    description:
      'We believe parents are partners. Regular PTMs, progress reports, and open communication ensure you always know how your child is doing.',
    color: 'from-rose-600 to-rose-500',
    lightBg: 'bg-rose-50',
    border: 'border-rose-100',
    highlight: 'text-rose-700',
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
}

function FeatureCard({ feature, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      className={`group relative p-6 rounded-2xl border ${feature.border} ${feature.lightBg} cursor-default shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden`}
    >
      {/* Decorative corner */}
      <div className={`absolute top-0 right-0 w-20 h-20 rounded-bl-[60px] bg-gradient-to-br ${feature.color} opacity-[0.07] group-hover:opacity-[0.12] transition-opacity`} />

      <div className="relative">
        <div
          className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} text-2xl mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}
        >
          {feature.icon}
        </div>
        <h3 className={`font-display font-bold text-lg mb-2.5 ${feature.highlight} group-hover:text-opacity-100`}>
          {feature.title}
        </h3>
        <p className="text-slate-600 text-sm leading-relaxed">{feature.description}</p>
      </div>
    </motion.div>
  )
}

export default function WhyChooseUs() {
  const headerRef = useRef(null)
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-80px' })

  return (
    <section className="py-20 md:py-28 bg-white relative overflow-hidden">
      {/* Subtle background */}
      <div className="absolute inset-0 grid-pattern pointer-events-none opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <SectionHeader
            badge="Why Parents Choose Us"
            title="Everything Your Child"
            highlight="Needs to Excel"
            subtitle="For over two decades, we've been the go-to coaching institute for families in Puri — not just for results, but for the way we teach and care."
            badgeColor="teal"
          />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>

        {/* Bottom trust statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-6 p-6 bg-gradient-to-r from-navy-950 to-navy-800 rounded-2xl text-white"
        >
          <div className="flex -space-x-3">
            {['MP', 'SD', 'AM', 'BS', 'RN'].map((initials, i) => (
              <div
                key={i}
                className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center text-xs font-bold"
                style={{ background: `hsl(${i * 50 + 180}, 60%, 45%)` }}
              >
                {initials}
              </div>
            ))}
          </div>
          <div className="text-center sm:text-left">
            <p className="font-bold text-white">Trusted by 500+ families in Puri</p>
            <p className="text-white/60 text-sm">
              &ldquo;Teachers are very talented and friendly. Never needed extra guidance outside this institute.&rdquo;
            </p>
          </div>
          <div className="ml-auto hidden sm:flex items-center gap-2 px-5 py-2.5 bg-gold-500 rounded-xl font-bold text-sm cursor-pointer hover:bg-gold-400 transition-colors whitespace-nowrap">
            <span>Read Reviews</span>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
