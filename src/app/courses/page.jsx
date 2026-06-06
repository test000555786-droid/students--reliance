import Link from 'next/link'
import { COURSES, COURSE_FEATURES } from '@/data/courses'
import CTABanner from '@/components/sections/CTABanner'

export const metadata = {
  title: 'Courses | CBSE & ICSE Coaching for Class IV–X',
  description:
    "Explore our coaching programs for Class IV–VI (Foundation), Class VII–VIII (Strengthening), and Class IX–X (Board Mastery). CBSE & ICSE both covered.",
}

const cardAccents = [
  { headerGrad: 'from-emerald-700 to-teal-500', btnGrad: 'from-emerald-600 to-teal-500', tagBg: 'bg-emerald-50 text-emerald-700 border-emerald-200', tick: 'text-emerald-600' },
  { headerGrad: 'from-navy-800 to-navy-600', btnGrad: 'from-navy-800 to-navy-600', tagBg: 'bg-blue-50 text-navy-700 border-blue-200', tick: 'text-navy-600', featured: true },
  { headerGrad: 'from-amber-600 to-gold-500', btnGrad: 'from-amber-600 to-gold-500', tagBg: 'bg-amber-50 text-amber-700 border-amber-200', tick: 'text-amber-600' },
]

export default function CoursesPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-navy-950 via-navy-800 to-teal-900 relative overflow-hidden">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(148,163,184,0.15) 1px, transparent 0)', backgroundSize: '36px 36px' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
            <span className="text-white/80 text-sm font-medium">Our Programs</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-5 leading-tight">
            Courses for Every{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-gold-300">
              Stage of Learning
            </span>
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            From building a love for learning in Class IV, to acing board exams in Class X — we have a specialized program for your child.
          </p>
          {/* Quick stats row */}
          <div className="flex flex-wrap justify-center gap-6 mt-10">
            {[
              { icon: '📚', text: 'CBSE & ICSE Both' },
              { icon: '👨‍🏫', text: 'Expert Faculty' },
              { icon: '🧪', text: 'Regular Tests' },
              { icon: '💬', text: 'Doubt Sessions' },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-2 text-white/75 text-sm font-medium">
                <span>{item.icon}</span>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Course Cards */}
      <section className="py-20 bg-slate-50" id="courses">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {COURSES.map((course, i) => {
              const accent = cardAccents[i]
              return (
                <div
                  key={course.id}
                  id={course.id}
                  className={`bg-white rounded-3xl shadow-card overflow-hidden flex flex-col ${accent.featured ? 'ring-2 ring-navy-300 shadow-xl' : ''}`}
                >
                  {/* Header */}
                  <div className={`bg-gradient-to-br ${accent.headerGrad} p-7 text-white relative overflow-hidden`}>
                    {accent.featured && (
                      <div className="absolute top-4 right-4">
                        <span className="px-3 py-1 bg-gold-400 text-navy-900 rounded-full text-xs font-black uppercase tracking-wide shadow-lg">
                          ⭐ Most Popular
                        </span>
                      </div>
                    )}
                    <div className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full bg-white/10" />
                    <div className="text-5xl mb-4">{course.icon}</div>
                    <div className="mb-1">
                      <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-bold uppercase tracking-wide">
                        {course.classes}
                      </span>
                    </div>
                    <h2 className="font-display font-bold text-2xl mt-3 mb-1">{course.title}</h2>
                    <p className="text-white/75 text-sm">{course.tagline}</p>
                  </div>

                  {/* Body */}
                  <div className="p-7 flex flex-col flex-1">
                    <p className="text-slate-600 text-base leading-relaxed mb-6">{course.description}</p>

                    {/* Subjects */}
                    <div className="mb-6">
                      <h4 className="text-xs font-black text-slate-400 uppercase tracking-wider mb-3">Subjects Covered</h4>
                      <div className="flex flex-wrap gap-2">
                        {course.subjects.map((s) => (
                          <span key={s} className={`px-3 py-1 rounded-full text-xs font-semibold border ${accent.tagBg}`}>
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Features */}
                    <div className="mb-6 flex-1">
                      <h4 className="text-xs font-black text-slate-400 uppercase tracking-wider mb-3">What&apos;s Included</h4>
                      <ul className="space-y-2.5">
                        {course.features.map((f) => (
                          <li key={f} className="flex items-start gap-2.5 text-slate-600 text-sm">
                            <svg className={`w-4 h-4 shrink-0 mt-0.5 ${accent.tick}`} fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Duration row */}
                    <div className="flex items-center justify-between py-4 border-t border-slate-100 mb-5">
                      <div>
                        <p className="text-xs text-slate-400 mb-0.5">Duration</p>
                        <p className="text-sm font-bold text-slate-700">{course.duration}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-400 mb-0.5">Boards</p>
                        <p className="text-sm font-bold text-slate-700">CBSE & ICSE</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-400 mb-0.5">Classes</p>
                        <p className="text-sm font-bold text-slate-700">{course.classes}</p>
                      </div>
                    </div>

                    <Link
                      href="/contact"
                      className={`flex items-center justify-center gap-2 w-full py-3.5 bg-gradient-to-r ${accent.btnGrad} text-white rounded-xl font-bold text-base shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] active:scale-[0.98]`}
                    >
                      {course.cta} for {course.classes}
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Course Features Strip */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-center font-display font-bold text-2xl text-navy-900 mb-10">
            Every Course Includes
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {COURSE_FEATURES.map((f) => (
              <div key={f.title} className="text-center p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-card transition-shadow">
                <div className="text-3xl mb-3">{f.icon}</div>
                <h4 className="font-bold text-navy-900 text-sm mb-1">{f.title}</h4>
                <p className="text-slate-500 text-xs">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h3 className="text-center font-display font-bold text-3xl text-navy-900 mb-10">
            Frequently Asked Questions
          </h3>
          <div className="space-y-4">
            {[
              { q: 'What boards do you coach for?', a: 'We coach for both CBSE and ICSE boards. Our curriculum is aligned with the latest syllabus for both boards.' },
              { q: 'What classes do you offer coaching for?', a: 'We offer coaching for students from Class IV to Class X — covering Foundation (IV–VI), Strengthening (VII–VIII), and Board Mastery (IX–X) programs.' },
              { q: 'How are the batch sizes?', a: 'We keep batch sizes small (15–20 students max) to ensure every student receives personalized attention from the teacher.' },
              { q: 'Do you offer a free demo class?', a: 'Yes! We offer a completely free demo class so students and parents can experience our teaching style before enrolling.' },
              { q: 'When do the new batches start?', a: 'New academic batches typically start in April/May (with the new academic year) and July. We also have batches starting throughout the year based on availability.' },
              { q: 'How do you track student progress?', a: 'We conduct monthly assessments, weekly chapter tests, and regular mock exams. Parents receive detailed progress reports and are invited to PTM sessions.' },
            ].map((faq, i) => (
              <details
                key={i}
                className="group bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm"
              >
                <summary className="flex items-center justify-between gap-4 px-6 py-4 cursor-pointer font-semibold text-navy-900 text-sm hover:bg-slate-50 transition-colors list-none">
                  {faq.q}
                  <svg className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="px-6 pb-4 pt-1 text-slate-600 text-sm leading-relaxed border-t border-slate-100">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
