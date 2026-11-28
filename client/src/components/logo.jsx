import { cn } from 'cn'
import { Link } from 'react-router-dom'

export function Logo({ className, inverted = false }) {
  return (
    <Link to="/" className={cn('flex items-center gap-2.5', className)}>
      <span
        className={cn(
          'flex size-8 items-center justify-center rounded-lg text-base font-bold',
          inverted
            ? 'bg-secondary text-primary'
            : 'bg-primary text-primary-foreground'
        )}
      >
        W
      </span>
      <span
        className={cn(
          'text-xl font-semibold tracking-tight',
          inverted && 'text-sidebar-foreground'
        )}
      >
        Workly
      </span>
    </Link>
  )
}
