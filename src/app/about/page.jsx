import CTABanner from '@/components/sections/CTABanner'
import { INSTITUTE } from '@/constants'

export const metadata = {
  title: 'About Us | Our Story Since 2001',
  description:
    "Learn about Students' Reliance — Puri's trusted coaching institute since 2001. Our story, mission, teaching philosophy, and dedicated faculty.",
}

const FACULTY = [
  {
    name: 'Experienced Mathematicians',
    subjects: 'Mathematics (Class IV–X)',
    icon: '📐',
    experience: '15+ years',
    desc: 'Our math faculty specializes in making abstract concepts tangible. Known for patience and creative problem-solving approaches.',
    bg: 'from-navy-700 to-navy-600',
  },
  {
    name: 'Science Specialists',
    subjects: 'Physics, Chemistry & Biology',
    icon: '🔬',
    experience: '12+ years',
    desc: 'Expert faculty who bring science alive through real-world examples, experiments, and conceptual clarity.',
    bg: 'from-teal-700 to-teal-500',
  },
  {
    name: 'English Language Expert',
    subjects: 'English (Grammar, Literature & Writing)',
    icon: '✍️',
    experience: '10+ years',
    desc: 'Building strong communication skills alongside board exam preparation — reading, writing, and comprehension.',
    bg: 'from-purple-700 to-purple-500',
  },
  {
    name: 'Social Science Faculty',
    subjects: 'History, Geography, Civics & Economics',
    icon: '🌍',
    experience: '12+ years',
    desc: 'Connecting textbook knowledge to current events and real-world contexts for deep, lasting understanding.',
    bg: 'from-amber-600 to-gold-500',
  },
]

const TIMELINE = [
  { year: '2001', title: 'Founded with a Vision', desc: 'Students\' Reliance was established in Puri with a simple mission: give every child in Puri access to quality, affordable coaching.' },
  { year: '2005', title: 'First Batch of Board Toppers', desc: 'Our first Class X batch produced students who scored above 85% — proving that our teaching approach works.' },
  { year: '2010', title: 'Expanded to ICSE Board', desc: 'Recognizing the growing demand from ICSE families, we expanded our curriculum to cover both major boards.' },
  { year: '2015', title: '300+ Students Milestone', desc: 'Crossed 300 students taught — a testament to the trust Puri families have placed in us over the years.' },
  { year: '2020', title: 'Adapted to New Challenges', desc: 'During the pandemic, we adapted our teaching methods to ensure students didn\'t miss out on quality education.' },
  { year: '2024', title: '500+ Students & Going Strong', desc: 'Today, we\'ve taught over 500 students and continue to be the top-rated coaching institute in Puri.' },
]

export default function AboutPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-navy-950 to-navy-800 relative overflow-hidden">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(148,163,184,0.1) 1px, transparent 0)', backgroundSize: '36px 36px' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 mb-6">
            <span className="text-sm">🏛️</span>
            <span className="text-white/80 text-sm font-medium">Est. 2001 • Puri, Odisha</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-5">
            Our Story of{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-gold-300">
              Two Decades
            </span>
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            From a small coaching room in Puri to a trusted institution for 500+ families — the story of Students&apos; Reliance is built on dedication, care, and results.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-100 border border-teal-200 text-teal-700 text-xs font-bold uppercase tracking-wider mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                Our Mission
              </div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-navy-900 mb-6 leading-tight">
                Building Strong Academic &amp;{' '}
                <span className="gradient-text">Social Skills</span>
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-6">
                At Students&apos; Reliance, we believe education is more than memorizing textbooks. Our mission is to build students who are confident, curious, and capable — academically and as human beings.
              </p>
              <p className="text-slate-600 leading-relaxed mb-8">
                Since 2001, we&apos;ve seen what happens when students feel supported, when learning is made enjoyable, and when teachers genuinely care. Students don&apos;t just pass exams — they develop a love for learning that lasts a lifetime.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: '🎯', title: 'Concept Clarity', desc: 'Deep understanding over rote learning' },
                  { icon: '💪', title: 'Build Confidence', desc: 'Students believe they can achieve' },
                  { icon: '🤝', title: 'Personal Growth', desc: 'More than academics — life skills' },
                  { icon: '🏆', title: 'Result Focus', desc: 'Consistent board exam excellence' },
                ].map((v) => (
                  <div key={v.title} className="flex items-start gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <span className="text-2xl">{v.icon}</span>
                    <div>
                      <p className="font-bold text-navy-900 text-sm">{v.title}</p>
                      <p className="text-slate-500 text-xs mt-0.5">{v.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats column */}
            <div className="grid grid-cols-2 gap-5">
              {[
                { number: '23+', label: 'Years in Puri', icon: '📅', bg: 'bg-navy-950', text: 'text-gold-400' },
                { number: '500+', label: 'Students Taught', icon: '👨‍🎓', bg: 'bg-teal-700', text: 'text-white' },
                { number: '95%', label: 'Board Pass Rate', icon: '📊', bg: 'bg-gradient-to-br from-emerald-600 to-teal-500', text: 'text-white' },
                { number: '4.4★', label: 'Google Rating', icon: '⭐', bg: 'bg-gradient-to-br from-amber-500 to-gold-500', text: 'text-white' },
              ].map((s) => (
                <div key={s.label} className={`${s.bg} rounded-2xl p-6 text-center shadow-lg`}>
                  <div className="text-3xl mb-2">{s.icon}</div>
                  <div className={`text-4xl font-display font-bold ${s.text} mb-1`}>{s.number}</div>
                  <p className="text-white/70 text-sm font-medium">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Teaching Philosophy */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy-100 border border-navy-200 text-navy-700 text-xs font-bold uppercase tracking-wider mb-6">
            Our Philosophy
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-navy-900 mb-6">
            How We Teach
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            {[
              { step: '01', title: 'Understand the Child', desc: 'Every student learns differently. We first understand their learning style, weak areas, and goals before crafting a plan.', icon: '🔍' },
              { step: '02', title: 'Build Concept Clarity', desc: 'Rather than drilling answers, we focus on WHY and HOW. Deep conceptual understanding makes problems easier at all levels.', icon: '💡' },
              { step: '03', title: 'Practice & Feedback', desc: 'Regular tests, mock exams, and detailed feedback loops ensure students continuously improve and stay on track.', icon: '📈' },
            ].map((item) => (
              <div key={item.step} className="bg-white rounded-2xl p-7 shadow-sm border border-slate-100 hover:shadow-card transition-shadow text-left">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">{item.icon}</span>
                  <span className="text-4xl font-display font-bold text-slate-100 leading-none">{item.step}</span>
                </div>
                <h4 className="font-display font-bold text-navy-900 text-lg mb-2">{item.title}</h4>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="text-center text-3xl md:text-4xl font-display font-bold text-navy-900 mb-14">
            Our Journey Through the Years
          </h2>
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-navy-200 via-teal-300 to-navy-200" />
            <div className="space-y-10">
              {TIMELINE.map((item, i) => (
                <div key={item.year} className="flex gap-8 relative">
                  <div className="relative shrink-0">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-navy-700 to-teal-600 flex items-center justify-center text-white text-xs font-black shadow-lg shadow-navy-700/25 relative z-10">
                      {item.year.slice(2)}
                    </div>
                  </div>
                  <div className="pt-1.5 pb-4">
                    <span className="text-xs font-bold text-teal-600 uppercase tracking-wider">{item.year}</span>
                    <h4 className="font-display font-bold text-navy-900 text-lg mt-1 mb-2">{item.title}</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Faculty Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-100 border border-teal-200 text-teal-700 text-xs font-bold uppercase tracking-wider mb-5">
              Our Team
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-navy-900 mb-4">
              Meet Our Faculty
            </h2>
            <p className="text-slate-600 max-w-xl mx-auto">
              Passionate, experienced educators who don&apos;t just teach — they inspire students to love learning.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FACULTY.map((f) => (
              <div key={f.name} className="bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-shadow border border-slate-100 hover:-translate-y-1 transition-transform duration-300">
                <div className={`bg-gradient-to-br ${f.bg} p-6 text-center text-white`}>
                  <div className="text-5xl mb-3">{f.icon}</div>
                  <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-bold">{f.experience}</span>
                </div>
                <div className="p-5">
                  <h4 className="font-display font-bold text-navy-900 text-base mb-0.5">{f.name}</h4>
                  <p className="text-teal-600 text-xs font-semibold mb-2">{f.subjects}</p>
                  <p className="text-slate-500 text-xs leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl font-display font-bold text-navy-900 mb-3">Find Us in Puri</h2>
          <p className="text-slate-600 mb-3">{INSTITUTE.address}</p>
          <a href={`tel:${INSTITUTE.phoneRaw}`} className="text-navy-700 font-bold text-lg hover:underline">{INSTITUTE.phone}</a>
          <div className="mt-8 rounded-2xl overflow-hidden shadow-card h-64 bg-slate-100 flex items-center justify-center">
            <div className="text-center">
              <div className="text-4xl mb-2">📍</div>
              <p className="text-slate-600 font-semibold">Students&apos; Reliance</p>
              <p className="text-slate-400 text-sm">RR3J+MR2, Puri, Odisha 752001</p>
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(INSTITUTE.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-navy-600 text-sm font-semibold hover:underline"
              >
                Open in Google Maps ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
