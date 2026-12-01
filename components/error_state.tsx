import { AlertTriangle, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'

type ErrorStateProps = {
  title?: string
  description: string
  onRetry: () => void
}

export function ErrorState({ title = 'Algo salió mal', description, onRetry }: ErrorStateProps) {
  return (
    <div role="alert" className="flex flex-col items-center gap-4 py-10 text-center">
      <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
        <AlertTriangle className="size-7" aria-hidden="true" />
      </span>
      <div className="flex max-w-sm flex-col gap-1.5">
        <h3 className="text-xl font-semibold text-foreground">{title}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
      </div>
      <Button onClick={onRetry} className="h-11 rounded-xl px-5 text-base font-semibold hover:bg-brand">
        <RotateCcw className="size-4" aria-hidden="true" />
        Reintentar
      </Button>
    </div>
  )
}
