import { Check, Gift } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section_heading'
import { buttonVariants } from '@/components/ui/button'
import { plans } from '@/data/mock_data'
import { cn } from '@/lib/utils'

export function PlansSection() {
  return (
    <section id="planes" aria-labelledby="planes-title" className="scroll-mt-16 bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          id="planes-title"
          eyebrow="Planes"
          title="Precios pensados para MYPE"
          description="Sin contrato, sin comprar equipos y con todo lo necesario para empezar."
        />

        <Reveal className="mb-10 flex justify-center">
          <p className="inline-flex items-center gap-2 rounded-full bg-highlight px-5 py-2.5 text-sm font-bold text-foreground shadow-md md:text-base">
            <Gift className="size-5" aria-hidden="true" />
            Primeros 30 días gratis en cualquier plan
          </p>
        </Reveal>

        <div className="grid items-stretch gap-6 md:grid-cols-3">
          {plans.map((plan, index) => (
            <Reveal key={plan.name} delay={index * 100}>
              <article
                className={cn(
                  'relative flex h-full flex-col gap-6 rounded-3xl p-7 transition-transform duration-300 hover:-translate-y-1',
                  plan.featured
                    ? 'bg-primary text-primary-foreground shadow-2xl shadow-primary/30 md:-my-4 md:py-11'
                    : 'bg-white text-foreground shadow-sm ring-1 ring-border',
                )}
              >
                {plan.featured ? (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-highlight px-4 py-1 text-xs font-bold tracking-wider text-foreground uppercase shadow">
                    Plan destacado
                  </span>
                ) : null}
                <div className="flex flex-col gap-1">
                  <h3 className="text-2xl font-bold">{`Plan ${plan.name}`}</h3>
                  <p className={cn('text-sm', plan.featured ? 'text-white/80' : 'text-muted-foreground')}>
                    {plan.tables}
                  </p>
                </div>
                <p className="flex items-baseline gap-1">
                  <span className="font-heading text-5xl font-extrabold tracking-tight">{`S/ ${plan.price}`}</span>
                  <span className={cn('text-base', plan.featured ? 'text-white/80' : 'text-muted-foreground')}>/mes</span>
                </p>
                <ul className="flex flex-1 flex-col gap-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm">
                      <span
                        className={cn(
                          'mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full',
                          plan.featured ? 'bg-white/20 text-white' : 'bg-success/10 text-success',
                        )}
                      >
                        <Check className="size-3.5" aria-hidden="true" />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contacto"
                  className={cn(
                    buttonVariants({ variant: plan.featured ? 'secondary' : 'default' }),
                    'h-12 rounded-xl text-base font-semibold',
                    plan.featured ? 'bg-white text-primary hover:bg-cream' : 'hover:bg-brand',
                  )}
                >
                  Empezar gratis
                  <span className="sr-only">{` con el plan ${plan.name}`}</span>
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-12 text-center text-base font-medium text-brand">
          Prueba gratis 30 días · Sin equipos · Sin contrato.
        </p>
      </div>
    </section>
  )
}
