import { CheckCircle2, Quote, XCircle } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section_heading'
import { comparison } from '@/data/mock_data'

export function SolutionSection() {
  return (
    <section
      id="solucion"
      aria-labelledby="solucion-title"
      className="scroll-mt-16 bg-gradient-to-b from-white to-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          id="solucion-title"
          eyebrow="La solución"
          title="Inspirado en Japón, pensado para el Perú"
          description="Una plataforma web de auto-pedido por QR, conectada en tiempo real con la cocina, el mesero y la caja, sin compra de equipos."
        />

        <div className="grid gap-5 md:grid-cols-2">
          <Reveal>
            <div className="flex h-full flex-col gap-6 rounded-3xl border border-border bg-white p-6 md:p-8">
              <div className="flex items-center gap-3">
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-foreground/5 font-heading text-lg font-bold text-foreground">
                  JP
                </span>
                <h3 className="text-xl font-bold text-foreground">{comparison.japan.title}</h3>
              </div>
              <ul className="flex flex-col gap-4">
                {comparison.japan.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-base text-muted-foreground">
                    <XCircle className="mt-0.5 size-5 shrink-0 text-foreground/40" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="relative flex h-full flex-col gap-6 overflow-hidden rounded-3xl bg-primary p-6 text-primary-foreground shadow-xl shadow-primary/25 md:p-8">
              <div aria-hidden="true" className="absolute -right-16 -bottom-16 size-48 rounded-full bg-turquoise/30 blur-2xl" />
              <div className="relative flex items-center gap-3">
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-white font-heading text-lg font-bold text-primary">
                  PE
                </span>
                <h3 className="text-xl font-bold">{comparison.altoque.title}</h3>
              </div>
              <ul className="relative flex flex-col gap-4">
                {comparison.altoque.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-base font-medium">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-10">
          <figure className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center">
            <Quote className="size-10 text-primary" aria-hidden="true" />
            <blockquote className="font-heading text-2xl font-semibold leading-snug text-balance text-brand md:text-3xl">
              {comparison.quote}
            </blockquote>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
