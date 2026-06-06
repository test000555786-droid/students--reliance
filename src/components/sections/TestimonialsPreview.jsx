'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Link from 'next/link'
import SectionHeader from '@/components/ui/SectionHeader'
import StarRating from '@/components/ui/StarRating'
import { TESTIMONIALS } from '@/data/testimonials'

function TestimonialCard({ testimonial, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 35 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -5, transition: { duration: 0.25 } }}
      className="group bg-white rounded-2xl p-6 shadow-card hover:shadow-card-hover border border-slate-100 hover:border-slate-200 transition-all duration-300 flex flex-col h-full"
    >
      {/* Quote Icon */}
      <div className="text-4xl text-navy-100 font-serif leading-none mb-3 select-none">&ldquo;</div>

      {/* Rating */}
      <StarRating rating={testimonial.rating} size="sm" className="mb-3" />

      {/* Text */}
      <p className="text-slate-600 text-sm leading-relaxed flex-1 mb-5 italic">
        &ldquo;{testimonial.text}&rdquo;
      </p>

      {/* Highlight badge */}
      <div className="mb-4">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-50 text-teal-700 rounded-full text-xs font-bold border border-teal-100">
          ✨ {testimonial.highlight}
        </span>
      </div>

      {/* Author */}
      <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
        <div
          className={`w-10 h-10 rounded-full bg-gradient-to-br ${testimonial.avatarColor} flex items-center justify-center text-white text-xs font-bold shrink-0`}
        >
          {testimonial.avatar}
        </div>
        <div>
          <p className="font-bold text-navy-900 text-sm">{testimonial.name}</p>
          <p className="text-slate-500 text-xs">{testimonial.role}</p>
        </div>
        <span className="ml-auto text-xs text-slate-400">{testimonial.year}</span>
      </div>
    </motion.div>
  )
}

export default function TestimonialsPreview() {
  const headerRef = useRef(null)
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-80px' })
  const displayedTestimonials = TESTIMONIALS.slice(0, 6)

  return (
    <section className="py-20 md:py-28 bg-white relative overflow-hidden">
      {/* Subtle gradient top */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-teal-400/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14"
        >
          <SectionHeader
            badge="Parent Reviews"
            title="What Families"
            highlight="Say About Us"
            subtitle="Hear directly from the parents and students who've experienced the Students' Reliance difference."
            centered={false}
            badgeColor="green"
          />

          {/* Google Rating block */}
          <div className="shrink-0 flex items-center gap-4 p-5 bg-navy-950 rounded-2xl text-white min-w-[200px]">
            <div className="text-center">
              <p className="text-4xl font-display font-bold text-gold-400 leading-none">4.4</p>
              <StarRating rating={4.4} size="sm" className="justify-center mt-1" />
              <p className="text-white/50 text-xs mt-1">50+ Reviews</p>
            </div>
            <div className="h-12 w-px bg-white/10" />
            <div>
              <p className="text-white font-bold text-sm">Google</p>
              <p className="text-white/50 text-xs">Verified Reviews</p>
              <div className="mt-2 flex items-center gap-1">
                <svg className="w-4 h-4 text-blue-400" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                <span className="text-white/70 text-xs">Students' Reliance</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedTestimonials.map((t, i) => (
            <TestimonialCard key={t.id} testimonial={t} index={i} />
          ))}
        </div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-10"
        >
          <Link
            href="/testimonials"
            className="inline-flex items-center gap-2 px-6 py-3 border-2 border-navy-700 text-navy-700 rounded-xl font-bold text-sm hover:bg-navy-700 hover:text-white transition-all"
          >
            Read All {TESTIMONIALS.length}+ Reviews
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
