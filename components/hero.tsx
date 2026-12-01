import Image from 'next/image'
import { ArrowRight, CheckCircle2, ChefHat, PlayCircle } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { heroBadges } from '@/data/mock_data'
import { registrationUrl } from '@/lib/links'
import { cn } from '@/lib/utils'

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative scroll-mt-16 overflow-hidden bg-gradient-to-b from-background via-background to-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 size-[32rem] rounded-full bg-turquoise/20 blur-3xl"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pt-12 pb-16 md:px-6 md:pt-20 md:pb-24 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col items-start gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white px-3 py-1.5 text-xs font-semibold text-brand shadow-sm">
            <span className="size-2 rounded-full bg-success" aria-hidden="true" />
            Pedidos y pagos desde la mesa · Hecho en Lima
          </span>
          <h1
            id="hero-title"
            className="text-4xl font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            Tu restaurante atiende <span className="text-primary">más mesas</span> con pedidos claros y sin comprar equipos
          </h1>
          <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Tus clientes piden desde la mesa o para llevar con un QR. Los pedidos llegan a cocina y tu equipo revisa los cobros desde caja.
          </p>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a
              href={registrationUrl}
              className={cn(
                buttonVariants(),
                'h-12 rounded-xl px-6 text-base font-semibold shadow-lg shadow-primary/25 hover:bg-brand',
              )}
            >
              Crear mi restaurante
              <ArrowRight className="size-5" aria-hidden="true" />
            </a>
            <a
              href="#como-funciona"
              className={cn(
                buttonVariants({ variant: 'outline' }),
                'h-12 rounded-xl border-brand/20 px-6 text-base font-semibold text-brand hover:bg-accent hover:text-brand',
              )}
            >
              <PlayCircle className="size-5" aria-hidden="true" />
              Ver cómo funciona
            </a>
          </div>
          <ul className="flex flex-wrap gap-2" aria-label="Ventajas principales">
            {heroBadges.map((badge) => (
              <li
                key={badge}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-sm font-medium text-foreground shadow-sm ring-1 ring-border"
              >
                <CheckCircle2 className="size-4 text-success" aria-hidden="true" />
                {badge}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-lg animate-in fade-in zoom-in-95 duration-700 lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-2xl shadow-brand/20 ring-1 ring-brand/10 sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image
              src="/images/hero-mesa-qr.png"
              alt="Celular mostrando la carta digital de AlToque junto a una mesa con código QR y un plato de ceviche"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-brand/40 via-transparent to-transparent" />
          </div>

          <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl bg-white p-3 pr-5 shadow-xl ring-1 ring-border sm:-left-6">
            <span className="inline-flex size-10 items-center justify-center rounded-xl bg-success/10 text-success">
              <ChefHat className="size-5" aria-hidden="true" />
            </span>
            <div className="text-sm">
              <p className="font-semibold text-foreground">Mesa 7 · Pedido en cocina</p>
              <p className="text-muted-foreground">2 ceviches, 1 chicha morada</p>
            </div>
          </div>

          <div className="absolute -top-4 right-4 rounded-2xl bg-success px-4 py-2 text-sm font-bold text-white shadow-lg sm:-right-4">
            Yape confirmado por caja ✓
          </div>
        </div>
      </div>
    </section>
  )
}
