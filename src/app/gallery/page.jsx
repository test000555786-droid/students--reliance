'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const GALLERY_ITEMS = [
  { id: 1, category: 'classroom', title: 'Interactive Learning Session', emoji: '📚', desc: 'Students engaged in a mathematics problem-solving session', color: 'from-navy-800 to-navy-600' },
  { id: 2, category: 'classroom', title: 'Science Explanation', emoji: '🔬', desc: 'Teacher explaining key concepts for Class IX Science', color: 'from-teal-800 to-teal-600' },
  { id: 3, category: 'classroom', title: 'Board Practice', emoji: '✏️', desc: 'Students working on board exam practice problems', color: 'from-slate-700 to-slate-600' },
  { id: 4, category: 'classroom', title: 'Doubt Clearing Session', emoji: '💬', desc: 'One-on-one doubt clearing with a student', color: 'from-purple-800 to-purple-600' },
  { id: 5, category: 'students', title: 'Proud Achievers 2024', emoji: '🎓', desc: 'Class X students who scored 85%+ in board exams', color: 'from-emerald-700 to-teal-600' },
  { id: 6, category: 'students', title: 'Foundation Batch', emoji: '⭐', desc: 'Our Class IV–VI foundation program students', color: 'from-amber-600 to-gold-500' },
  { id: 7, category: 'students', title: 'Mathematics Champions', emoji: '🏆', desc: 'Students who excelled in the district math competition', color: 'from-navy-700 to-teal-600' },
  { id: 8, category: 'students', title: 'Study Group', emoji: '📖', desc: 'Students collaborating during a group study session', color: 'from-rose-700 to-rose-500' },
  { id: 9, category: 'activities', title: 'Annual Felicitation 2024', emoji: '🎖️', desc: 'Celebrating top performers at our annual ceremony', color: 'from-gold-600 to-amber-500' },
  { id: 10, category: 'activities', title: 'Science Quiz Bowl', emoji: '🧪', desc: 'Annual inter-batch science quiz competition', color: 'from-blue-700 to-teal-600' },
  { id: 11, category: 'activities', title: 'Parent-Teacher Meeting', emoji: '🤝', desc: 'Regular PTM to discuss student progress with parents', color: 'from-slate-700 to-navy-600' },
  { id: 12, category: 'activities', title: 'Mock Board Exams', emoji: '📝', desc: 'Full-length mock board exams under real conditions', color: 'from-teal-700 to-navy-700' },
  { id: 13, category: 'results', title: 'Board Results 2024', emoji: '📊', desc: 'Celebrating another year of exceptional board results', color: 'from-emerald-700 to-emerald-500' },
  { id: 14, category: 'results', title: 'Toppers Showcase', emoji: '🥇', desc: 'Students who scored 90%+ displayed with pride', color: 'from-gold-600 to-gold-400' },
  { id: 15, category: 'results', title: '100% Board Pass Rate', emoji: '✅', desc: 'All enrolled students cleared their board exams', color: 'from-navy-800 to-teal-600' },
  { id: 16, category: 'classroom', title: 'English Literature', emoji: '📜', desc: 'In-depth literature discussion for Class X students', color: 'from-indigo-700 to-indigo-500' },
]

const CATEGORIES = [
  { id: 'all', label: 'All Photos', icon: '🖼️', count: GALLERY_ITEMS.length },
  { id: 'classroom', label: 'Classroom', icon: '📚', count: GALLERY_ITEMS.filter((g) => g.category === 'classroom').length },
  { id: 'students', label: 'Students', icon: '👨‍🎓', count: GALLERY_ITEMS.filter((g) => g.category === 'students').length },
  { id: 'activities', label: 'Activities', icon: '🎯', count: GALLERY_ITEMS.filter((g) => g.category === 'activities').length },
  { id: 'results', label: 'Results', icon: '🏆', count: GALLERY_ITEMS.filter((g) => g.category === 'results').length },
]

function GalleryCard({ item, onClick }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="group cursor-pointer rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300"
      onClick={() => onClick(item)}
    >
      {/* Image placeholder (gradient) */}
      <div className={`relative aspect-[4/3] bg-gradient-to-br ${item.color} flex items-center justify-center overflow-hidden`}>
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)', backgroundSize: '20px 20px' }} />

        {/* Large centered emoji */}
        <div className="relative z-10 flex flex-col items-center gap-3">
          <span className="text-6xl">{item.emoji}</span>
          <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-xs font-semibold capitalize">
            {item.category}
          </span>
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
              <svg className="w-5 h-5 text-navy-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
              </svg>
            </div>
            <span className="text-white text-xs font-semibold">View</span>
          </div>
        </div>
      </div>

      {/* Caption */}
      <div className="bg-white p-4">
        <h4 className="font-bold text-navy-900 text-sm mb-0.5 group-hover:text-teal-600 transition-colors">{item.title}</h4>
        <p className="text-slate-400 text-xs line-clamp-2">{item.desc}</p>
      </div>
    </motion.div>
  )
}

function Lightbox({ item, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.85, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="relative max-w-2xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className={`aspect-video bg-gradient-to-br ${item.color} flex items-center justify-center relative overflow-hidden`}>
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)', backgroundSize: '24px 24px' }} />
          <span className="text-8xl relative z-10">{item.emoji}</span>
        </div>

        <div className="p-6">
          <div className="flex items-start justify-between gap-4 mb-3">
            <h3 className="font-display font-bold text-xl text-navy-900">{item.title}</h3>
            <span className="px-2.5 py-1 bg-teal-100 text-teal-700 rounded-full text-xs font-bold capitalize shrink-0">
              {item.category}
            </span>
          </div>
          <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
          <p className="text-slate-400 text-xs mt-3">📍 Students&apos; Reliance, Puri, Odisha</p>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [lightboxItem, setLightboxItem] = useState(null)

  const filtered = activeCategory === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((g) => g.category === activeCategory)

  return (
    <>
      {/* Page Hero */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-navy-950 via-navy-800 to-teal-900 relative overflow-hidden">
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(148,163,184,0.1) 1px, transparent 0)', backgroundSize: '36px 36px' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 mb-6">
            <span>🖼️</span>
            <span className="text-white/80 text-sm font-medium">Photo Gallery</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-5">
            Life at{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-gold-300">
              Students&apos; Reliance
            </span>
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            A glimpse into our classrooms, student achievements, activities, and the vibrant learning environment we&apos;ve built.
          </p>
        </div>
      </section>

      {/* Category Filter & Grid */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  activeCategory === cat.id
                    ? 'bg-navy-700 text-white shadow-lg shadow-navy-700/25'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-navy-200 hover:text-navy-700 hover:bg-navy-50'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
                <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${activeCategory === cat.id ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'}`}>
                  {cat.count}
                </span>
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <AnimatePresence mode="popLayout">
              {filtered.map((item) => (
                <GalleryCard key={item.id} item={item} onClick={setLightboxItem} />
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <div className="text-center py-20 text-slate-400">
              <p className="text-4xl mb-3">🖼️</p>
              <p className="font-semibold">No images in this category yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxItem && (
          <Lightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
        )}
      </AnimatePresence>

      {/* Upload CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <div className="bg-gradient-to-br from-navy-950 to-navy-800 rounded-3xl p-10 text-white">
            <div className="text-5xl mb-4">📸</div>
            <h3 className="font-display font-bold text-2xl mb-3">Share Your Memories</h3>
            <p className="text-white/70 mb-6 leading-relaxed">
              Are you a student or parent with photos from your time at Students&apos; Reliance? Share them with us and we&apos;d love to feature them here.
            </p>
            <a
              href={`https://wa.me/919861144498?text=${encodeURIComponent("Hello! I'd like to share some photos from my time at Students' Reliance.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-gold-500 hover:bg-gold-400 text-white rounded-xl font-bold shadow-lg shadow-gold-500/25 transition-all"
            >
              📱 Share on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
