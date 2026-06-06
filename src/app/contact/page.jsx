import ContactForm from '@/components/sections/ContactForm'
import { INSTITUTE } from '@/constants'

export const metadata = {
  title: 'Contact Us | Book a Free Demo Class',
  description:
    "Book a free demo class or enquire about admissions at Students' Reliance, Puri. Call us at 098611 44498 or WhatsApp for instant response.",
}

const MAP_QUERY = "Best CBSE/ICSE Coaching Class In Puri , Class IV to X - Students' Reliance";

const CONTACT_INFO = [
  {
    icon: '📍',
    title: 'Our Location',
    lines: ['RR3J+MR2, Puri', 'Odisha 752001'],
    action: { label: 'Open in Maps', href: `https://maps.google.com/?q=${encodeURIComponent(MAP_QUERY)}` },
    bg: 'bg-navy-50 border-navy-100',
    iconBg: 'bg-navy-700',
  },
  {
    icon: '📞',
    title: 'Call Us',
    lines: ['098611 44498', 'Mon–Sat: 7 AM – 9 PM'],
    action: { label: 'Call Now', href: 'tel:09861144498' },
    bg: 'bg-teal-50 border-teal-100',
    iconBg: 'bg-teal-600',
  },
  {
    icon: '💬',
    title: 'WhatsApp',
    lines: ['Quick responses', 'Instant enquiry handling'],
    action: { label: 'Chat Now', href: 'https://wa.me/919861144498' },
    bg: 'bg-green-50 border-green-100',
    iconBg: 'bg-green-600',
  },
  {
    icon: '🕐',
    title: 'Working Hours',
    lines: ['Mon–Sat: 7 AM – 9 PM', 'Sunday: 8 AM – 12 PM'],
    action: null,
    bg: 'bg-amber-50 border-amber-100',
    iconBg: 'bg-amber-600',
  },
]

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-navy-950 via-navy-800 to-teal-900 relative overflow-hidden">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(148,163,184,0.1) 1px, transparent 0)', backgroundSize: '36px 36px' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 mb-6">
            <span>📞</span>
            <span className="text-white/80 text-sm font-medium">Get in Touch</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-5">
            Start Your Child&apos;s{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-gold-300">
              Journey Today
            </span>
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Book a free demo class, enquire about admissions, or just ask us anything. We&apos;re here to help.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">

            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-5">
              <div>
                <h2 className="text-2xl font-display font-bold text-navy-900 mb-2">Contact Information</h2>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Reach out anytime during working hours. We respond within minutes on WhatsApp.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                {CONTACT_INFO.map((item) => (
                  <div key={item.title} className={`flex items-start gap-4 p-5 rounded-2xl border ${item.bg}`}>
                    <div className={`${item.iconBg} w-10 h-10 rounded-xl flex items-center justify-center text-xl shrink-0 shadow-sm`}>
                      {item.icon}
                    </div>
                    <div>
                      <p className="font-bold text-navy-900 text-sm mb-1">{item.title}</p>
                      {item.lines.map((line) => (
                        <p key={line} className="text-slate-600 text-sm">{line}</p>
                      ))}
                      {item.action && (
                        <a
                          href={item.action.href}
                          target={item.action.href.startsWith('http') ? '_blank' : undefined}
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 mt-2 text-navy-700 text-xs font-bold hover:underline"
                        >
                          {item.action.label} →
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick Action Buttons */}
              <div className="space-y-3 pt-2">
                <a
                  href={`https://wa.me/${INSTITUTE.whatsapp}?text=${encodeURIComponent("Hello! I'd like to enquire about admission to Students' Reliance, Puri.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 w-full py-3.5 bg-[#25D366] text-white rounded-xl font-bold hover:bg-[#20bd5a] transition-colors shadow-lg shadow-green-500/20"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z" />
                    <path d="M12.05 2C6.495 2 2 6.336 2 11.892c0 2.096.547 4.142 1.588 5.945L2 22l4.992-1.308A10.02 10.02 0 0012.05 22c5.554 0 10.05-4.336 10.05-9.892S17.604 2 12.05 2z" />
                  </svg>
                  Chat on WhatsApp
                </a>
                <a
                  href={`tel:${INSTITUTE.phoneRaw}`}
                  className="flex items-center justify-center gap-2 w-full py-3.5 bg-navy-700 text-white rounded-xl font-bold hover:bg-navy-800 transition-colors shadow-md"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                  Call {INSTITUTE.phone}
                </a>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-3xl p-7 md:p-10 shadow-card border border-slate-100">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-display font-bold text-navy-900 mb-6 text-center">Find Us in Puri</h2>
          <div className="rounded-2xl overflow-hidden shadow-card h-80 bg-gradient-to-br from-navy-100 to-teal-100 flex items-center justify-center border border-slate-200">
            <div className="text-center p-8">
              <div className="text-5xl mb-3">📍</div>
              <p className="font-display font-bold text-navy-900 text-xl">Students&apos; Reliance</p>
              <p className="text-slate-500 text-sm mb-5">{INSTITUTE.address}</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(MAP_QUERY)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-navy-700 text-white rounded-xl text-sm font-bold hover:bg-navy-800 transition-colors shadow-md"
                >
                  Open in Google Maps ↗
                </a>
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(MAP_QUERY)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border-2 border-navy-700 text-navy-700 rounded-xl text-sm font-bold hover:bg-navy-700 hover:text-white transition-all"
                >
                  Get Directions
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
