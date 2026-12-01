import { Card } from '@/components/card'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section_heading'
import { impactGoals, odsInfo } from '@/data/mock_data'

export function ImpactSection() {
  const OdsIcon = odsInfo.icon
  return (
    <section id="impacto" aria-labelledby="impacto-title" className="scroll-mt-16 bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          id="impacto-title"
          eyebrow="Impacto esperado"
          title="Metas del piloto"
          description="Son objetivos que buscamos alcanzar con los restaurantes del piloto, no resultados ya medidos."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {impactGoals.map((goal, index) => (
            <Reveal key={goal.title} delay={index * 80}>
              <Card
                title={goal.title}
                value={goal.value}
                description={goal.description}
                icon={goal.icon}
                tone="positive"
              />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14">
          <div className="flex flex-col gap-6 rounded-3xl bg-gradient-to-br from-brand to-primary p-8 text-white md:flex-row md:items-center md:gap-10 md:p-12">
            <div className="flex shrink-0 items-center gap-4">
              <span className="inline-flex size-20 flex-col items-center justify-center rounded-2xl bg-white text-brand shadow-lg">
                <span className="text-[0.65rem] font-bold tracking-wider uppercase">ODS</span>
                <span className="font-heading text-3xl leading-none font-extrabold">8</span>
              </span>
              <OdsIcon className="size-10 text-highlight md:hidden" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-sm font-semibold tracking-wider text-highlight uppercase">
                Objetivo de Desarrollo Sostenible
              </span>
              <h3 className="text-2xl font-bold md:text-3xl">{odsInfo.title}</h3>
              <p className="max-w-3xl text-pretty leading-relaxed text-white/85">{odsInfo.description}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
