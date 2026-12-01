import { CheckCircle2 } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section_heading'

const protections = [
  'Cada restaurante ve solo sus datos.',
  'Cada persona entra solo al panel que le corresponde.',
  'El sistema comprueba que el QR sea válido antes de aceptar un pedido.',
  'Un doble toque o un reintento por mala señal no duplica el pedido. Los precios los calcula el sistema, no el celular.',
  'Un número de operación de Yape no se puede usar dos veces.',
]

export function SecuritySection() {
  return (
    <section id="seguridad" aria-labelledby="seguridad-title" className="scroll-mt-16 bg-white py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-4 md:px-6">
        <SectionHeading id="seguridad-title" eyebrow="Seguridad" title="Protege tus pedidos y cobros" />
        <Reveal>
          <ul className="grid gap-3 rounded-3xl bg-background p-6 text-base font-medium text-foreground md:p-8">
            {protections.map((protection) => (
              <li key={protection} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success" aria-hidden="true" />
                {protection}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
