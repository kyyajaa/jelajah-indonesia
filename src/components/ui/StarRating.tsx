import { Star } from 'lucide-react'

export default function StarRating({ value, size = 14 }: { value: number; size?: number }) {
  return (
    <span className="inline-flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          style={{ width: size, height: size }}
          className={
            i < Math.round(value)
              ? 'fill-senja-400 text-senja-400'
              : 'fill-malam-200 text-malam-200 dark:fill-malam-700 dark:text-malam-700'
          }
        />
      ))}
    </span>
  )
}
