import { cn } from '@/lib/utils'

export default function StarRating({ rating = 5, max = 5, size = 'md', className }) {
  const sizes = { sm: 'text-sm', md: 'text-base', lg: 'text-xl', xl: 'text-2xl' }

  return (
    <div className={cn('flex items-center gap-0.5', sizes[size], className)}>
      {[...Array(max)].map((_, i) => {
        const filled = i < Math.floor(rating)
        const partial = !filled && i < rating

        return (
          <span
            key={i}
            className={cn(
              filled
                ? 'text-gold-500'
                : partial
                ? 'text-gold-300'
                : 'text-slate-200'
            )}
          >
            ★
          </span>
        )
      })}
    </div>
  )
}
