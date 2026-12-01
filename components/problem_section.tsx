import { TrendingDown } from 'lucide-react'
import { Card } from '@/components/card'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section_heading'
import { problems } from '@/data/mock_data'

export function ProblemSection() {
  return (
    <section id="problema" aria-labelledby="problema-title" className="scroll-mt-16 bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          id="problema-title"
          eyebrow="El problema"
          title="La hora punta no debería costarte clientes"
          description="La gestión de pedidos en los restaurantes de servicio a la mesa de Lima sigue siendo manual, lenta y propensa a errores."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {problems.map((problem, index) => (
            <Reveal key={problem.title} delay={index * 80}>
              <Card
                title={problem.title}
                description={problem.description}
                icon={problem.icon}
                tone="warning"
              />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <div className="flex flex-col items-center gap-4 rounded-3xl bg-brand p-8 text-center text-white md:flex-row md:gap-8 md:p-10 md:text-left">
            <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-2xl bg-white/10">
              <TrendingDown className="size-7 text-turquoise" aria-hidden="true" />
            </span>
            <p className="text-pretty text-lg leading-relaxed md:text-xl">
              <strong className="font-heading text-3xl font-bold text-turquoise md:text-4xl">
                En hora punta
              </strong>{' '}
              una comanda perdida retrasa la atención de toda la mesa.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
