'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { cn } from '@/lib/utils'

const variantStyles = {
  primary:
    'bg-navy-700 hover:bg-navy-800 text-white shadow-lg shadow-navy-700/30 hover:shadow-xl hover:shadow-navy-700/40',
  secondary:
    'bg-white hover:bg-slate-50 text-navy-700 border-2 border-navy-700/20 hover:border-navy-700/40 shadow-sm',
  teal: 'bg-teal-600 hover:bg-teal-700 text-white shadow-lg shadow-teal-600/30 hover:shadow-xl hover:shadow-teal-600/40',
  gold: 'bg-gold-500 hover:bg-gold-600 text-white shadow-lg shadow-gold-500/30 hover:shadow-xl cta-pulse',
  outline:
    'bg-transparent border-2 border-white text-white hover:bg-white hover:text-navy-700',
  'outline-navy':
    'bg-transparent border-2 border-navy-700 text-navy-700 hover:bg-navy-700 hover:text-white',
  ghost: 'bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-sm',
  danger: 'bg-red-600 hover:bg-red-700 text-white',
}

const sizeStyles = {
  sm: 'px-4 py-2 text-sm gap-1.5',
  md: 'px-5 py-2.5 text-sm gap-2',
  lg: 'px-7 py-3.5 text-base gap-2.5',
  xl: 'px-9 py-4 text-lg gap-3',
}

function ButtonInner({ children, variant, size, className, loading }) {
  return (
    <span
      className={cn(
        'inline-flex items-center justify-center font-semibold rounded-xl transition-colors duration-200 relative overflow-hidden',
        variantStyles[variant],
        sizeStyles[size],
        loading && 'opacity-75 cursor-not-allowed',
        className
      )}
    >
      {loading ? (
        <>
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <span>Loading...</span>
        </>
      ) : (
        children
      )}
    </span>
  )
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  className,
  onClick,
  type = 'button',
  loading = false,
  disabled = false,
  external = false,
  ...props
}) {
  const motionProps = {
    whileHover: { scale: disabled || loading ? 1 : 1.02 },
    whileTap: { scale: disabled || loading ? 1 : 0.97 },
    transition: { type: 'spring', stiffness: 400, damping: 17 },
  }

  if (href) {
    if (external) {
      return (
        <motion.a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block"
          {...motionProps}
        >
          <ButtonInner variant={variant} size={size} className={className}>
            {children}
          </ButtonInner>
        </motion.a>
      )
    }
    return (
      <motion.div className="inline-block" {...motionProps}>
        <Link href={href}>
          <ButtonInner variant={variant} size={size} className={className}>
            {children}
          </ButtonInner>
        </Link>
      </motion.div>
    )
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      {...motionProps}
      {...props}
    >
      <ButtonInner variant={variant} size={size} className={className} loading={loading}>
        {children}
      </ButtonInner>
    </motion.button>
  )
}
