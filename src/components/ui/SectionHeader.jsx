import { cn } from '@/lib/utils'

export default function SectionHeader({
  badge,
  title,
  highlight,
  subtitle,
  centered = true,
  light = false,
  className,
  badgeColor = 'teal',
}) {
  const badgeColors = {
    teal: 'bg-teal-100 text-teal-700 border-teal-200',
    navy: 'bg-blue-100 text-navy-700 border-blue-200',
    gold: 'bg-amber-100 text-amber-700 border-amber-200',
    green: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    white: 'bg-white/20 text-white border-white/30',
  }

  return (
    <div className={cn('max-w-3xl', centered && 'mx-auto text-center', className)}>
      {badge && (
        <div className={cn('inline-flex items-center gap-2 mb-4')}>
          <span
            className={cn(
              'inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border',
              badgeColors[badgeColor]
            )}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-current opacity-60" />
            {badge}
          </span>
        </div>
      )}

      <h2
        className={cn(
          'text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4',
          light ? 'text-white' : 'text-navy-900'
        )}
      >
        {title}{' '}
        {highlight && (
          <span className={light ? 'text-gold-400' : 'gradient-text'}>{highlight}</span>
        )}
      </h2>

      {subtitle && (
        <p
          className={cn(
            'text-lg leading-relaxed',
            light ? 'text-white/75' : 'text-slate-600',
            centered && 'max-w-2xl mx-auto'
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
