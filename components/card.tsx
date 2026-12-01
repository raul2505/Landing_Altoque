import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

type CardProps = {
  title: string
  value?: string
  description: string
  icon: LucideIcon
  badge?: string
  tone?: 'default' | 'warning' | 'positive'
  className?: string
}

const toneStyles = {
  default: 'bg-accent text-primary',
  warning: 'bg-highlight/20 text-brand',
  positive: 'bg-success/10 text-success',
} as const

export function Card({
  title,
  value,
  description,
  icon: Icon,
  badge,
  tone = 'default',
  className,
}: CardProps) {
  return (
    <article
      className={cn(
        'group relative flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-6 shadow-[0_1px_2px_rgba(124,45,18,0.04),0_8px_24px_-12px_rgba(124,45,18,0.15)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_2px_4px_rgba(124,45,18,0.06),0_18px_36px_-16px_rgba(124,45,18,0.3)]',
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className={cn(
            'inline-flex size-12 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105',
            toneStyles[tone],
          )}
        >
          <Icon className="size-6" aria-hidden="true" />
        </span>
        {badge ? (
          <span className="rounded-full bg-highlight px-2.5 py-1 text-xs font-semibold text-foreground">
            {badge}
          </span>
        ) : null}
      </div>
      {value ? (
        <p className="font-heading text-3xl font-bold tracking-tight text-primary md:text-4xl">
          {value}
        </p>
      ) : null}
      <div className="flex flex-col gap-2">
        <h3 className="text-lg font-semibold leading-snug text-foreground">{title}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
      </div>
    </article>
  )
}
