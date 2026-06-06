import CTABanner from '@/components/sections/CTABanner'
import StatsSection from '@/components/sections/StatsSection'
import { RESULT_HIGHLIGHTS, ACHIEVEMENTS } from '@/data/stats'

export const metadata = {
  title: 'Results & Achievements | Board Toppers',
  description:
    "See the remarkable results our students achieve. Board toppers, 90%+ scorers, and a 95% overall pass rate. CBSE & ICSE board results.",
}

export default function ResultsPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-navy-950 via-navy-800 to-teal-900 relative overflow-hidden">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(148,163,184,0.1) 1px, transparent 0)', backgroundSize: '36px 36px' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/20 border border-gold-400/30 mb-6">
            <span className="text-gold-400 text-sm">🏆</span>
            <span className="text-gold-200 text-sm font-medium">Proven Track Record</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-5">
            Our Students&apos;{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 to-teal-300">
              Success Stories
            </span>
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Every percentage point is a story of hard work, dedication, and the right guidance. Here are just a few of our students&apos; achievements.
          </p>
        </div>
      </section>

      {/* Stats */}
      <StatsSection />

      {/* Board Toppers */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-100 border border-gold-200 text-amber-700 text-xs font-bold uppercase tracking-wider mb-5">
              🥇 Board Toppers
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-navy-900 mb-4">
              Hall of Excellence
            </h2>
            <p className="text-slate-600 max-w-xl mx-auto">Students who went above and beyond in their board examinations.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {RESULT_HIGHLIGHTS.map((student, i) => (
              <div
                key={i}
                className="relative bg-gradient-to-br from-navy-950 to-navy-800 rounded-2xl p-6 text-white overflow-hidden group hover:-translate-y-1 transition-transform duration-300 shadow-xl"
              >
                {/* Decorative */}
                <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-teal-500/10 -translate-y-6 translate-x-6" />
                <div className="absolute bottom-0 left-0 w-16 h-16 rounded-full bg-gold-500/10 translate-y-4 -translate-x-4" />

                <div className="relative">
                  {i < 3 && (
                    <div className="absolute top-0 right-0">
                      <span className="text-2xl">{i === 0 ? '🥇' : i === 1 ? '🥈' : '🥉'}</span>
                    </div>
                  )}

                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-gold-500 to-gold-600 flex items-center justify-center text-navy-900 font-black text-xl mb-4 shadow-lg shadow-gold-500/30">
                    {student.score}
                  </div>
                  <h4 className="font-display font-bold text-xl mb-1">{student.name}</h4>
                  <p className="text-white/60 text-sm mb-3">{student.subject} • {student.board} Board</p>
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 bg-white/15 rounded-full text-xs font-semibold text-white/85">
                      {student.class}
                    </span>
                    <span className="text-gold-300 text-xs font-medium">Students&apos; Reliance, Puri</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Timeline */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-navy-900 mb-4">
              Recent Achievements
            </h2>
            <p className="text-slate-600">Milestones our students have achieved beyond the classroom.</p>
          </div>
          <div className="space-y-5">
            {ACHIEVEMENTS.map((a, i) => (
              <div key={i} className="flex gap-5 bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-card transition-shadow">
                <div className="text-4xl shrink-0">{a.icon}</div>
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="font-display font-bold text-navy-900 text-lg">{a.title}</h4>
                    <span className="px-2.5 py-0.5 bg-teal-100 text-teal-700 rounded-full text-xs font-bold">{a.year}</span>
                  </div>
                  <p className="text-slate-600 text-sm">{a.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Performance Chart Visual */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl font-display font-bold text-navy-900 mb-8">Average Student Performance Improvement</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { period: 'After 3 Months', improvement: '25–40%', icon: '📈', color: 'text-teal-600', bg: 'bg-teal-50 border-teal-100' },
              { period: 'After 6 Months', improvement: '40–60%', icon: '🚀', color: 'text-navy-600', bg: 'bg-blue-50 border-blue-100' },
              { period: 'By Board Exams', improvement: '70–95%', icon: '🏆', color: 'text-amber-600', bg: 'bg-amber-50 border-amber-100' },
            ].map((item) => (
              <div key={item.period} className={`rounded-2xl p-6 border ${item.bg}`}>
                <div className="text-3xl mb-3">{item.icon}</div>
                <div className={`text-3xl font-display font-bold ${item.color} mb-1`}>{item.improvement}</div>
                <p className="text-slate-600 font-semibold text-sm">{item.period}</p>
                <p className="text-slate-400 text-xs mt-1">Average score improvement</p>
              </div>
            ))}
          </div>
          <p className="text-slate-500 text-sm mt-6">*Based on internal assessments comparing enrollment scores to end-of-year performance.</p>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
