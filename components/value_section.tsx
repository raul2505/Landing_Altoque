import { Card } from '@/components/card'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section_heading'
import { values } from '@/data/mock_data'

export function ValuesSection() {
  return (
    <section aria-labelledby="valor-title" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading id="valor-title" eyebrow="Propuesta de valor" title="¿Por qué AlToque?" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, index) => (
            <Reveal key={value.title} delay={index * 80}>
              <Card title={value.title} description={value.description} icon={value.icon} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
