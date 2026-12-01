import { ChefHat, HandHeart, Store, Wallet } from 'lucide-react'
import { Card } from '@/components/card'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section_heading'

const roles = [
  {
    title: 'Dueño',
    description: 'Responde «¿Cómo me fue hoy?» o «¿Cuál es mi hora pico?» con los datos de tu restaurante. Resume el panel, busca en las opiniones de tus clientes, te guía con tutoriales y autocompleta la ficha de un producto.',
    icon: Store,
  },
  {
    title: 'Mesero',
    description: 'Te dice qué mesas esperan atención y te deja dictar pedidos por voz.',
    icon: HandHeart,
  },
  {
    title: 'Cocina',
    description: 'Lee pedidos en voz alta y te deja marcar el estado de los platos con la voz.',
    icon: ChefHat,
  },
  {
    title: 'Caja',
    description: 'Lee la captura de Yape o Plin y contrasta el monto con la cuenta para que puedas confirmar el pago.',
    icon: Wallet,
  },
]

export function ToquiSection() {
  return (
    <section id="toqui" aria-labelledby="toqui-title" className="scroll-mt-16 bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading id="toqui-title" eyebrow="Tu asistente con IA" title="Conoce a Toqui" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {roles.map((role) => (
            <Reveal key={role.title}>
              <Card {...role} />
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8 rounded-3xl bg-brand p-6 text-center text-white md:p-8">
          <p className="text-lg font-semibold">
            Toqui propone, tú confirmas: nunca cambia un pedido ni un pago por su cuenta.
          </p>
          <p className="mt-2 text-white/85">
            No comparte nombres, teléfonos ni correos de tus clientes con la IA.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
