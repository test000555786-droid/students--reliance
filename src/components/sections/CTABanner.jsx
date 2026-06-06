'use client'
import { motion, useInView } from 'framer-motion'
import Link from 'next/link'
import { useRef } from 'react'
import { INSTITUTE } from '@/constants'

export default function CTABanner() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section className="py-16 md:py-20 relative overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-teal-700 via-teal-600 to-navy-700" />

      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-white/5 blur-2xl" />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-navy-900/20 blur-2xl" />
        <div className="absolute top-0 left-0 right-0 bottom-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.4) 1px, transparent 0)', backgroundSize: '36px 36px' }} />
        {/* Diagonal decoration */}
        <svg className="absolute right-0 top-0 h-full w-1/3 opacity-10" viewBox="0 0 300 400" fill="none">
          <path d="M300 0L0 400V0h300z" fill="white" />
        </svg>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex-1"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/25 mb-5">
              <span className="text-sm">🎓</span>
              <span className="text-white/90 text-xs font-bold uppercase tracking-wider">Limited Seats Available</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white leading-tight mb-4">
              Give Your Child the Right{' '}
              <span className="text-gold-300">Academic Support</span>{' '}
              Today
            </h2>
            <p className="text-white/75 text-lg leading-relaxed max-w-xl">
              Don&apos;t wait for exam pressure to build. Start building a strong foundation now with Puri&apos;s most trusted coaching since 2001.
            </p>

            {/* Quick trust indicators */}
            <div className="flex flex-wrap gap-4 mt-6">
              {['✅ Free Demo Class', '✅ No Joining Fees', '✅ CBSE & ICSE Both', '✅ Flexible Batches'].map((item) => (
                <span key={item} className="text-white/80 text-sm font-medium">{item}</span>
              ))}
            </div>
          </motion.div>

          {/* Right CTA Card */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.95 }}
            animate={isInView ? { opacity: 1, x: 0, scale: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="shrink-0 w-full lg:w-auto"
          >
            <div className="bg-white rounded-3xl p-7 shadow-2xl w-full lg:w-80">
              <h3 className="font-display font-bold text-navy-900 text-xl mb-1">
                Start Your Journey
              </h3>
              <p className="text-slate-500 text-sm mb-6">
                Book a free demo class today — no strings attached.
              </p>

              <div className="space-y-3">
                <Link
                  href="/contact"
                  className="flex items-center justify-center gap-2.5 w-full py-3.5 bg-gradient-to-r from-navy-700 to-teal-600 text-white rounded-xl font-bold text-base shadow-lg shadow-navy-700/25 hover:shadow-xl transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.069A1 1 0 0121 8.82V15a1 1 0 01-.553.894L16 18M15 10l-5 2.5-4.553-2.069A1 1 0 005 9.82V16a1 1 0 00.553.894L10 19.5l5-2.5V10z" />
                  </svg>
                  Book Free Demo
                </Link>

                <a
                  href={`https://wa.me/${INSTITUTE.whatsapp}?text=${encodeURIComponent("Hello! I'm interested in enrolling my child at Students' Reliance. Can you please share details about the courses?")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 w-full py-3.5 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-xl font-bold text-base transition-colors"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Chat on WhatsApp
                </a>

                <a
                  href={`tel:${INSTITUTE.phoneRaw}`}
                  className="flex items-center justify-center gap-2 w-full py-3 bg-slate-100 hover:bg-slate-200 text-navy-700 rounded-xl font-semibold text-sm transition-colors"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                  Call: {INSTITUTE.phone}
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
