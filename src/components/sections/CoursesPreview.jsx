'use client'
import { motion, useInView } from 'framer-motion'
import Link from 'next/link'
import { useRef } from 'react'
import SectionHeader from '@/components/ui/SectionHeader'
import { COURSES } from '@/data/courses'

const cardColors = [
  { grad: 'from-emerald-600 to-teal-500', badge: 'bg-emerald-100 text-emerald-700', icon_bg: 'bg-emerald-50', ring: 'ring-emerald-200', btn: 'bg-emerald-600 hover:bg-emerald-700', tag: 'text-emerald-600' },
  { grad: 'from-navy-700 to-navy-600', badge: 'bg-blue-100 text-navy-700', icon_bg: 'bg-blue-50', ring: 'ring-navy-200', btn: 'bg-navy-700 hover:bg-navy-800', tag: 'text-navy-600', featured: true },
  { grad: 'from-amber-500 to-gold-500', badge: 'bg-amber-100 text-amber-700', icon_bg: 'bg-amber-50', ring: 'ring-amber-200', btn: 'bg-amber-600 hover:bg-amber-700', tag: 'text-amber-600' },
]

function CourseCard({ course, colors, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, transition: { duration: 0.28 } }}
      className={`relative rounded-3xl overflow-hidden bg-white shadow-card hover:shadow-card-hover transition-shadow duration-300 flex flex-col ${colors.featured ? `ring-2 ${colors.ring}` : ''}`}
    >
      {/* Card Top Gradient Banner */}
      <div className={`bg-gradient-to-r ${colors.grad} p-6 text-white relative overflow-hidden`}>
        <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white/10 -translate-y-8 translate-x-8" />
        <div className="absolute bottom-0 left-0 w-20 h-20 rounded-full bg-black/10 translate-y-6 -translate-x-6" />

        <div className="relative flex items-start justify-between mb-4">
          <span className="text-4xl">{course.icon}</span>
          <div className="flex flex-col items-end gap-1.5">
            {colors.featured && (
              <span className="px-2.5 py-1 bg-white/25 backdrop-blur-sm rounded-full text-xs font-bold uppercase tracking-wide">
                ⭐ Most Popular
              </span>
            )}
            <span className="px-2.5 py-1 bg-white/20 rounded-full text-xs font-semibold">
              {course.classes}
            </span>
          </div>
        </div>
        <h3 className="font-display font-bold text-xl mb-1">{course.title}</h3>
        <p className="text-white/75 text-sm">{course.tagline}</p>
      </div>

      {/* Card Body */}
      <div className="p-6 flex flex-col flex-1">
        <p className="text-slate-600 text-sm leading-relaxed mb-5">{course.description}</p>

        {/* Subjects */}
        <div className="mb-5">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5">Subjects Covered</p>
          <div className="flex flex-wrap gap-2">
            {course.subjects.map((subject) => (
              <span
                key={subject}
                className={`px-3 py-1 rounded-full text-xs font-semibold ${colors.badge}`}
              >
                {subject}
              </span>
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="mb-6 flex-1">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5">What You Get</p>
          <ul className="space-y-2">
            {course.features.slice(0, 4).map((feature) => (
              <li key={feature} className="flex items-center gap-2.5 text-sm text-slate-600">
                <svg className={`w-4 h-4 shrink-0 ${colors.tag}`} fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                {feature}
              </li>
            ))}
          </ul>
        </div>

        {/* Duration & CTA */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <div>
            <p className="text-xs text-slate-400">Duration</p>
            <p className="text-sm font-bold text-slate-700">{course.duration}</p>
          </div>
          <Link
            href="/contact"
            className={`inline-flex items-center gap-2 px-5 py-2.5 ${colors.btn} text-white rounded-xl text-sm font-bold transition-colors shadow-md hover:shadow-lg`}
          >
            {course.cta}
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </motion.div>
  )
}

export default function CoursesPreview() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="py-20 md:py-28 bg-slate-50 relative overflow-hidden">
      <div className="absolute inset-0 dots-pattern opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <SectionHeader
            badge="Our Programs"
            title="Courses Designed for"
            highlight="Every Stage"
            subtitle="From building fundamentals in Class IV to acing board exams in Class X — we have a program tailored for your child's current needs."
            badgeColor="navy"
          />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {COURSES.map((course, i) => (
            <CourseCard key={course.id} course={course} colors={cardColors[i]} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-10"
        >
          <Link
            href="/courses"
            className="inline-flex items-center gap-2 px-6 py-3 border-2 border-navy-700 text-navy-700 rounded-xl font-bold text-sm hover:bg-navy-700 hover:text-white transition-all"
          >
            View All Course Details
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
