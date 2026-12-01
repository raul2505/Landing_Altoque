'use client'

import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Logo } from '@/components/logo'
import { buttonVariants } from '@/components/ui/button'
import { navLinks } from '@/data/mock_data'
import { loginUrl, registrationUrl } from '@/lib/links'
import { cn } from '@/lib/utils'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b transition-colors duration-300',
        scrolled || open
          ? 'border-border bg-white/90 backdrop-blur-md'
          : 'border-transparent bg-background/70 backdrop-blur-sm',
      )}
    >
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 md:px-6"
      >
        <a href="#inicio" aria-label="AlToque, ir al inicio" className="shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
          <Logo />
        </a>

        <ul className="hidden items-center xl:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="block rounded-lg px-1 py-2 text-sm font-medium whitespace-nowrap text-foreground/80 transition-colors hover:bg-accent hover:text-brand focus-visible:outline-2 focus-visible:outline-primary"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={loginUrl}
            className="rounded-lg px-2 py-2 text-sm font-semibold whitespace-nowrap text-brand transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-primary"
          >
            Iniciar sesión
          </a>
          <a
            href={registrationUrl}
            className={cn(
              buttonVariants(),
              'hidden h-10 rounded-xl px-3 font-semibold shadow-sm hover:bg-brand sm:inline-flex',
            )}
          >
            Crear mi restaurante
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            className="inline-flex size-10 items-center justify-center rounded-xl text-brand transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-primary xl:hidden"
          >
            {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-white xl:hidden"
      >
        <ul className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 text-base font-medium text-foreground transition-colors hover:bg-accent hover:text-brand"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-2 sm:hidden">
            <a
              href={registrationUrl}
              onClick={() => setOpen(false)}
              className={cn(buttonVariants(), 'h-12 w-full rounded-xl text-base font-semibold hover:bg-brand')}
            >
              Crear mi restaurante
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
