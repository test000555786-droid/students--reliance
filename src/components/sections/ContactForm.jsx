'use client'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { INSTITUTE } from '@/constants'

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z
    .string()
    .min(10, 'Enter a valid 10-digit mobile number')
    .max(10, 'Enter a valid 10-digit mobile number')
    .regex(/^[6-9]\d{9}$/, 'Enter a valid Indian mobile number'),
  studentClass: z.string().min(1, 'Please select a class'),
  board: z.string().min(1, 'Please select your board'),
  message: z.string().optional(),
})

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (data) => {
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1500))
    console.log('Enquiry:', data)
    setLoading(false)
    setSubmitted(true)
    reset()
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="py-14 text-center"
      >
        <div className="w-20 h-20 rounded-full bg-teal-100 flex items-center justify-center text-5xl mx-auto mb-5">🎉</div>
        <h3 className="font-display font-bold text-2xl text-navy-900 mb-3">Thank You!</h3>
        <p className="text-slate-600 mb-6 leading-relaxed max-w-md mx-auto">
          We&apos;ve received your enquiry. We&apos;ll reach out within the hour. You can also WhatsApp us directly for a faster response.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={`https://wa.me/${INSTITUTE.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#25D366] text-white rounded-xl font-bold text-sm shadow-lg"
          >
            Continue on WhatsApp
          </a>
          <button
            onClick={() => setSubmitted(false)}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-slate-100 text-navy-700 rounded-xl font-bold text-sm hover:bg-slate-200 transition-colors"
          >
            New Enquiry
          </button>
        </div>
      </motion.div>
    )
  }

  return (
    <>
      <div className="mb-7">
        <h3 className="font-display font-bold text-2xl text-navy-900 mb-1">Book a Free Demo Class</h3>
        <p className="text-slate-500 text-sm">Fill out the form and we&apos;ll reach out within the hour.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        {/* Name */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">
            Student&apos;s / Parent&apos;s Name <span className="text-red-500">*</span>
          </label>
          <input
            {...register('name')}
            type="text"
            placeholder="Enter full name"
            className={`w-full px-4 py-3 rounded-xl border text-slate-800 text-sm placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${
              errors.name
                ? 'border-red-300 focus:ring-red-200 bg-red-50'
                : 'border-slate-200 focus:ring-navy-200 focus:border-navy-400 bg-white'
            }`}
          />
          {errors.name && <p className="text-red-500 text-xs mt-1.5">{errors.name.message}</p>}
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">
            Mobile Number <span className="text-red-500">*</span>
          </label>
          <div className="flex gap-2">
            <div className="flex items-center px-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-600 text-sm font-semibold shrink-0">
              🇮🇳 +91
            </div>
            <input
              {...register('phone')}
              type="tel"
              placeholder="10-digit mobile number"
              maxLength={10}
              className={`flex-1 px-4 py-3 rounded-xl border text-slate-800 text-sm placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${
                errors.phone
                  ? 'border-red-300 focus:ring-red-200 bg-red-50'
                  : 'border-slate-200 focus:ring-navy-200 focus:border-navy-400'
              }`}
            />
          </div>
          {errors.phone && <p className="text-red-500 text-xs mt-1.5">{errors.phone.message}</p>}
        </div>

        {/* Class & Board */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Current Class <span className="text-red-500">*</span>
            </label>
            <select
              {...register('studentClass')}
              className={`w-full px-4 py-3 rounded-xl border text-slate-800 text-sm focus:outline-none focus:ring-2 transition-all bg-white ${
                errors.studentClass
                  ? 'border-red-300 focus:ring-red-200'
                  : 'border-slate-200 focus:ring-navy-200 focus:border-navy-400'
              }`}
            >
              <option value="">Select class</option>
              {['Class IV','Class V','Class VI','Class VII','Class VIII','Class IX','Class X'].map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            {errors.studentClass && <p className="text-red-500 text-xs mt-1.5">{errors.studentClass.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Board <span className="text-red-500">*</span>
            </label>
            <select
              {...register('board')}
              className={`w-full px-4 py-3 rounded-xl border text-slate-800 text-sm focus:outline-none focus:ring-2 transition-all bg-white ${
                errors.board
                  ? 'border-red-300 focus:ring-red-200'
                  : 'border-slate-200 focus:ring-navy-200 focus:border-navy-400'
              }`}
            >
              <option value="">Select board</option>
              <option value="CBSE">CBSE</option>
              <option value="ICSE">ICSE</option>
              <option value="Other">Other</option>
            </select>
            {errors.board && <p className="text-red-500 text-xs mt-1.5">{errors.board.message}</p>}
          </div>
        </div>

        {/* Message */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">
            Message <span className="text-slate-400 font-normal">(optional)</span>
          </label>
          <textarea
            {...register('message')}
            rows={3}
            placeholder="Any specific subjects, concerns, or questions..."
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-navy-400 text-slate-800 text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-navy-200 resize-none transition-all"
          />
        </div>

        <p className="text-xs text-slate-400">
          🔒 Your information is safe with us and will never be shared.
        </p>

        <motion.button
          type="submit"
          disabled={loading}
          whileHover={{ scale: loading ? 1 : 1.02 }}
          whileTap={{ scale: loading ? 1 : 0.97 }}
          className="w-full py-4 bg-gradient-to-r from-navy-700 to-teal-600 text-white rounded-xl font-bold text-base shadow-lg shadow-navy-700/25 hover:shadow-xl transition-all disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Sending...
            </span>
          ) : '🎓 Book Free Demo Class'}
        </motion.button>
      </form>
    </>
  )
}
