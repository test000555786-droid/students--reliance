import { BATCHES, TIMETABLE } from '@/data/batches'
import CTABanner from '@/components/sections/CTABanner'
import Link from 'next/link'

export const metadata = {
  title: 'Batches & Schedule | Flexible Timings for Every Student',
  description:
    "View available batch timings and upcoming batches at Students' Reliance, Puri. Morning, afternoon, and evening batches for Class IV–X.",
}

const STATUS_STYLES = {
  open: { label: 'Open', bg: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
  filling_fast: { label: 'Filling Fast', bg: 'bg-amber-100 text-amber-700 border-amber-200' },
  full: { label: 'Full', bg: 'bg-red-100 text-red-700 border-red-200' },
}

export default function BatchesPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-navy-950 via-navy-800 to-teal-900 relative overflow-hidden">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(148,163,184,0.1) 1px, transparent 0)', backgroundSize: '36px 36px' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 mb-6">
            <span>📅</span>
            <span className="text-white/80 text-sm font-medium">Batch Schedule 2025–26</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-5">
            Flexible Batches for{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-gold-300">
              Every Schedule
            </span>
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Morning, afternoon, evening, and weekend batches — we work around your child&apos;s school schedule.
          </p>
        </div>
      </section>

      {/* Available Batches */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-100 border border-teal-200 text-teal-700 text-xs font-bold uppercase tracking-wider mb-5">
              Available Batches
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-navy-900 mb-4">
              Current Batch Availability
            </h2>
            <p className="text-slate-600 max-w-lg mx-auto">Seats are limited to 15–20 per batch to ensure personalized attention.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BATCHES.map((batch) => {
              const status = STATUS_STYLES[batch.status]
              const seatsLeft = batch.seats - batch.filled
              const fillPercent = (batch.filled / batch.seats) * 100

              return (
                <div key={batch.id} className="bg-white rounded-2xl p-6 shadow-card hover:shadow-card-hover border border-slate-100 hover:-translate-y-1 transition-all duration-300">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-display font-bold text-navy-900 text-lg leading-tight">{batch.name}</h3>
                      <p className="text-slate-500 text-sm mt-0.5">{batch.classes}</p>
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${status.bg}`}>
                      {status.label}
                    </span>
                  </div>

                  {/* Details */}
                  <div className="space-y-2.5 mb-5">
                    <div className="flex items-center gap-2.5 text-sm text-slate-600">
                      <svg className="w-4 h-4 text-navy-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="font-semibold">{batch.time}</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-sm text-slate-600">
                      <svg className="w-4 h-4 text-navy-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span>{batch.days}</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-sm text-slate-600">
                      <svg className="w-4 h-4 text-navy-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span>Starts: {batch.startDate}</span>
                    </div>
                  </div>

                  {/* Seat progress */}
                  <div className="mb-5">
                    <div className="flex justify-between text-xs text-slate-500 mb-1.5">
                      <span>{batch.filled}/{batch.seats} seats filled</span>
                      <span className="font-semibold text-navy-600">{seatsLeft} seats left</span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${fillPercent > 85 ? 'bg-amber-400' : 'bg-teal-500'}`}
                        style={{ width: `${fillPercent}%` }}
                      />
                    </div>
                  </div>

                  <Link
                    href="/contact"
                    className="flex items-center justify-center gap-2 w-full py-2.5 bg-navy-700 hover:bg-navy-800 text-white rounded-xl text-sm font-bold transition-colors shadow-md"
                  >
                    Reserve a Seat
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Timetable */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-navy-900 mb-4">
              Weekly Timetable
            </h2>
            <p className="text-slate-600">Subject-wise schedule across all batches</p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-navy-950 text-white">
                  <th className="py-4 px-5 text-left font-semibold">Day</th>
                  <th className="py-4 px-5 text-left font-semibold">Morning Batch</th>
                  <th className="py-4 px-5 text-left font-semibold">Afternoon Batch</th>
                  <th className="py-4 px-5 text-left font-semibold">Evening Batch</th>
                </tr>
              </thead>
              <tbody>
                {TIMETABLE.map((row, i) => (
                  <tr key={row.day} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                    <td className="py-3.5 px-5 font-bold text-navy-900">{row.day}</td>
                    <td className="py-3.5 px-5">
                      {row.morning ? (
                        <div>
                          <p className="font-semibold text-slate-700">{row.morning.subject}</p>
                          <p className="text-xs text-slate-400">{row.morning.class} • {row.morning.time}</p>
                        </div>
                      ) : <span className="text-slate-300">—</span>}
                    </td>
                    <td className="py-3.5 px-5">
                      {row.afternoon ? (
                        <div>
                          <p className="font-semibold text-slate-700">{row.afternoon.subject}</p>
                          <p className="text-xs text-slate-400">{row.afternoon.class} • {row.afternoon.time}</p>
                        </div>
                      ) : <span className="text-slate-300">—</span>}
                    </td>
                    <td className="py-3.5 px-5">
                      {row.evening ? (
                        <div>
                          <p className="font-semibold text-slate-700">{row.evening.subject}</p>
                          <p className="text-xs text-slate-400">{row.evening.class} • {row.evening.time}</p>
                        </div>
                      ) : <span className="text-slate-300">—</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-center text-slate-500 text-sm mt-5">
            * Schedule subject to change. Contact us for the most up-to-date timings.
          </p>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
