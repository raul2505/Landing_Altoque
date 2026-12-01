'use client'

import { useCallback, useEffect, useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section_heading'
import { slides } from '@/data/mock_data'
import { cn } from '@/lib/utils'

const AUTOPLAY_MS = 4000

export function Carousel() {
  const [current, setCurrent] = useState(0)
  const [hovered, setHovered] = useState(false)
  const [userPaused, setUserPaused] = useState(false)
  const paused = hovered || userPaused

  const goTo = useCallback((index: number) => {
    setCurrent((index + slides.length) % slides.length)
  }, [])

  useEffect(() => {
    if (paused) return
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) return
    const timer = window.setInterval(() => {
      setCurrent((index) => (index + 1) % slides.length)
    }, AUTOPLAY_MS)
    return () => window.clearInterval(timer)
  }, [paused, current])

  return (
    <section aria-labelledby="vistas-title" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading
          id="vistas-title"
          eyebrow="Una plataforma, cuatro vistas"
          title="Cada persona ve lo que necesita"
          description="Comensal, mesero, cocina y dueño trabajan sobre el mismo pedido, en tiempo real."
        />

        <Reveal>
          <div
            role="region"
            aria-roledescription="carrusel"
            aria-label="Vistas de la plataforma AlToque"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocus={() => setHovered(true)}
            onBlur={() => setHovered(false)}
            onKeyDown={(event) => {
              if (event.key === 'ArrowLeft') goTo(current - 1)
              if (event.key === 'ArrowRight') goTo(current + 1)
            }}
            className="relative overflow-hidden rounded-3xl bg-cream ring-1 ring-border"
          >
            <div
              className="flex transition-transform duration-700 ease-out motion-reduce:transition-none"
              style={{ transform: `translateX(-${current * 100}%)` }}
              aria-live={paused ? 'polite' : 'off'}
            >
              {slides.map((slide, index) => (
                <div
                  key={slide.title}
                  role="group"
                  aria-roledescription="diapositiva"
                  aria-label={`${index + 1} de ${slides.length}: ${slide.title}`}
                  aria-hidden={index !== current}
                  className="grid w-full shrink-0 items-center gap-6 p-6 md:grid-cols-5 md:gap-10 md:p-10"
                >
                  <div
                    className={cn(
                      'relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg ring-1 md:col-span-3',
                      slide.screenshot ? 'bg-app-canvas ring-app-border' : 'bg-white ring-border',
                    )}
                  >
                    <picture>
                      {slide.screenshot && (
                        <source media="(width < 768px)" srcSet={slide.screenshot.mobileImage} />
                      )}
                      <Image
                        src={slide.image}
                        alt={slide.alt}
                        fill
                        sizes="(min-width: 768px) 60vw, 100vw"
                        className={slide.screenshot ? 'object-contain' : 'object-cover'}
                      />
                    </picture>
                  </div>
                  <div className="flex flex-col gap-3 md:col-span-2">
                    <span className="font-heading text-sm font-semibold tracking-wider text-primary uppercase">
                      {`Vista ${index + 1} / ${slides.length}`}
                    </span>
                    <h3 className="text-2xl font-bold text-foreground md:text-3xl">{slide.title}</h3>
                    <p className="text-base leading-relaxed text-muted-foreground md:text-lg">{slide.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-border bg-white/70 px-4 py-3 md:px-6">
              <div className="flex items-center gap-2" role="group" aria-label="Seleccionar diapositiva">
                {slides.map((slide, index) => (
                  <button
                    key={slide.title}
                    type="button"
                    onClick={() => goTo(index)}
                    aria-label={`Ir a ${slide.title}`}
                    aria-current={index === current}
                    className={cn(
                      'h-2.5 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
                      index === current ? 'w-8 bg-primary' : 'w-2.5 bg-primary/25 hover:bg-primary/50',
                    )}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <CarouselButton
                  label={userPaused ? 'Reanudar reproducción automática' : 'Pausar reproducción automática'}
                  onClick={() => setUserPaused((value) => !value)}
                >
                  {userPaused ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
                </CarouselButton>
                <CarouselButton label="Diapositiva anterior" onClick={() => goTo(current - 1)}>
                  <ChevronLeft className="size-5" aria-hidden="true" />
                </CarouselButton>
                <CarouselButton label="Diapositiva siguiente" onClick={() => goTo(current + 1)}>
                  <ChevronRight className="size-5" aria-hidden="true" />
                </CarouselButton>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function CarouselButton({
  label,
  onClick,
  children,
}: {
  label: string
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="inline-flex size-10 items-center justify-center rounded-full bg-white text-brand shadow-sm ring-1 ring-border transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      {children}
    </button>
  )
}
