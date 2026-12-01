import { QrCode } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Logo({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <span className="inline-flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
        <QrCode className="size-5" aria-hidden="true" />
      </span>
      <span
        className={cn(
          'font-heading text-xl font-bold tracking-tight',
          inverted ? 'text-white' : 'text-brand',
        )}
      >
        Al<span className={inverted ? 'text-turquoise' : 'text-primary'}>Toque</span>
      </span>
    </span>
  )
}
