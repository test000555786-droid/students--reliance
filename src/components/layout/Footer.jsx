import Link from 'next/link'
import { INSTITUTE, NAV_LINKS } from '@/constants'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const quickLinks = NAV_LINKS.slice(0, 4)
  const moreLinks = NAV_LINKS.slice(4)

  return (
    <footer className="bg-navy-950 text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 dots-pattern opacity-30 pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-teal-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 py-16">
          {/* Brand Column */}
          <div className="lg:col-span-1 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-navy-600 to-teal-600 flex items-center justify-center shadow-xl shadow-teal-500/20">
                <span className="text-white font-display font-bold text-xl">SR</span>
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-white leading-tight">
                  Students&apos; Reliance
                </h3>
                <p className="text-xs text-white/50 mt-0.5">Est. 2001 • Puri, Odisha</p>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Puri&apos;s most trusted CBSE &amp; ICSE coaching institute. Building strong academic foundations for students in Class IV–X since 2001.
            </p>

            {/* Google Rating */}
            <div className="flex items-center gap-3 p-3.5 bg-white/5 rounded-xl border border-white/10">
              <div className="flex flex-col">
                <span className="text-gold-400 text-lg font-bold font-display">4.4★</span>
                <span className="text-white/50 text-xs">Google Rating</span>
              </div>
              <div className="h-8 w-px bg-white/10" />
              <div className="flex flex-col">
                <span className="text-white font-semibold text-sm">50+ Reviews</span>
                <div className="flex text-gold-400 text-xs">★★★★☆</div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-2">
              {[
                { href: INSTITUTE.social.whatsapp, icon: 'whatsapp', label: 'WhatsApp', color: 'hover:bg-green-600' },
                { href: INSTITUTE.social.facebook, icon: 'facebook', label: 'Facebook', color: 'hover:bg-blue-600' },
                { href: INSTITUTE.social.instagram, icon: 'instagram', label: 'Instagram', color: 'hover:bg-pink-600' },
                { href: INSTITUTE.social.youtube, icon: 'youtube', label: 'YouTube', color: 'hover:bg-red-600' },
              ].map((social) => (
                <a
                  key={social.icon}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className={`w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-white/70 hover:text-white transition-all ${social.color}`}
                >
                  <SocialIcon name={social.icon} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-white mb-5 flex items-center gap-2">
              <span className="w-6 h-0.5 bg-teal-500 block" />
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-teal-400 text-sm transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-teal-500 group-hover:w-3 transition-all duration-200" />
                    {link.label}
                  </Link>
                </li>
              ))}
              {moreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-teal-400 text-sm transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-teal-500 group-hover:w-3 transition-all duration-200" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h4 className="font-display font-bold text-white mb-5 flex items-center gap-2">
              <span className="w-6 h-0.5 bg-gold-500 block" />
              Our Courses
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'Class IV–VI Foundation', href: '/courses#foundation' },
                { label: 'Class VII–VIII Strengthening', href: '/courses#strengthening' },
                { label: 'Class IX–X Board Prep', href: '/courses#board-prep' },
                { label: 'CBSE Coaching', href: '/courses' },
                { label: 'ICSE Coaching', href: '/courses' },
                { label: 'Book Free Demo', href: '/contact' },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-slate-400 hover:text-gold-400 text-sm transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-gold-500 group-hover:w-3 transition-all duration-200" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-white mb-5 flex items-center gap-2">
              <span className="w-6 h-0.5 bg-navy-400 block" />
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <span className="mt-0.5 text-teal-400 shrink-0">📍</span>
                <div>
                  <p className="text-slate-400 text-sm leading-relaxed">{INSTITUTE.address}</p>
                </div>
              </li>
              <li>
                <a
                  href={`tel:${INSTITUTE.phoneRaw}`}
                  className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors group"
                >
                  <span className="text-teal-400">📞</span>
                  <span className="text-sm font-medium">{INSTITUTE.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${INSTITUTE.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors"
                >
                  <span className="text-green-400">💬</span>
                  <span className="text-sm font-medium">WhatsApp Us</span>
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-teal-400">🕐</span>
                <div className="text-sm text-slate-400">
                  <p>Mon–Sat: 7 AM – 9 PM</p>
                  <p>Sunday: 8 AM – 12 PM</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            &copy; {currentYear} Students&apos; Reliance. All rights reserved.
          </p>
          <div className="flex items-center gap-1 text-slate-500 text-sm">
            <span>Made with</span>
            <span className="text-red-400">❤️</span>
            <span>for students of Puri</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

function SocialIcon({ name }) {
  const icons = {
    whatsapp: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a9.94 9.94 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z" />
        <path d="M12.05 2C6.495 2 2 6.336 2 11.892a9.86 9.86 0 001.586 5.319L2 22l4.992-1.308A10.02 10.02 0 0012.05 22c5.554 0 10.05-4.336 10.05-9.892S17.604 2 12.05 2z" />
      </svg>
    ),
    facebook: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
    instagram: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
    youtube: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.495 6.205a3.007 3.007 0 00-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 00.527 6.205a31.247 31.247 0 00-.522 5.805 31.247 31.247 0 00.522 5.783 3.007 3.007 0 002.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 002.088-2.088 31.247 31.247 0 00.5-5.783 31.247 31.247 0 00-.5-5.805zM9.609 15.601V8.408l6.264 3.602z" />
      </svg>
    ),
  }
  return icons[name] || null
}
