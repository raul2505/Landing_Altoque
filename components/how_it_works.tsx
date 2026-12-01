import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section_heading'
import { steps } from '@/data/mock_data'

export function HowItWorks() {
  return (
    <section id="como-funciona" aria-labelledby="como-funciona-title" className="scroll-mt-16 bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          id="como-funciona-title"
          eyebrow="Cómo funciona"
          title="Del QR al pago en 5 pasos"
          description="Así funciona el pedido en mesa. Para llevar, el cliente escanea el QR del mostrador y paga antes de que el pedido pase a cocina."
        />

        <ol className="relative grid gap-6 lg:grid-cols-5 lg:gap-4">
          <span
            aria-hidden="true"
            className="absolute top-8 right-[10%] left-[10%] hidden h-0.5 bg-gradient-to-r from-primary/20 via-primary to-primary/20 lg:block"
          />
          <span
            aria-hidden="true"
            className="absolute top-8 bottom-8 left-8 w-0.5 bg-gradient-to-b from-primary/20 via-primary to-primary/20 lg:hidden"
          />
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <li key={step.title} className="relative">
                <Reveal delay={index * 100} className="flex gap-5 lg:flex-col lg:items-center lg:text-center">
                  <span className="relative z-10 inline-flex size-16 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/30 ring-4 ring-background">
                    <Icon className="size-7" aria-hidden="true" />
                    <span className="absolute -top-2 -right-2 inline-flex size-6 items-center justify-center rounded-full bg-turquoise text-xs font-bold text-foreground">
                      {index + 1}
                    </span>
                  </span>
                  <div className="flex flex-col gap-1.5 pt-2 lg:pt-3">
                    <h3 className="text-xl font-bold text-foreground">{step.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                  </div>
                </Reveal>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
