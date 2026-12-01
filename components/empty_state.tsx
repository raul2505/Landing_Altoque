import { SearchX } from 'lucide-react'
import { Button } from '@/components/ui/button'

type EmptyStateProps = {
  title: string
  description: string
  actionLabel?: string
  onAction?: () => void
}

export function EmptyState({ title, description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <div
      role="status"
      className="flex flex-col items-center gap-4 rounded-3xl border border-dashed border-primary/30 bg-white px-6 py-14 text-center"
    >
      <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-accent text-primary">
        <SearchX className="size-7" aria-hidden="true" />
      </span>
      <div className="flex max-w-md flex-col gap-1.5">
        <h3 className="text-lg font-semibold text-foreground">{title}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
      </div>
      {actionLabel && onAction ? (
        <Button variant="outline" onClick={onAction} className="h-10 rounded-xl px-4 font-semibold text-brand">
          {actionLabel}
        </Button>
      ) : null}
    </div>
  )
}
