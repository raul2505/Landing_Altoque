import { Logo } from '@/components/logo'
import { navLinks } from '@/data/mock_data'

export function Footer() {
  return (
    <footer className="bg-foreground text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-14 md:px-6">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div className="flex max-w-sm flex-col gap-4">
            <Logo inverted />
            <p className="text-base leading-relaxed text-white/80">
              Pedidos y pagos desde la mesa para restaurantes MYPE.
            </p>
            <p className="text-sm leading-relaxed text-white/70">
              Proyecto relacionado con el ODS 8: Trabajo decente y crecimiento económico.
            </p>
          </div>
          <nav aria-label="Navegación del pie de página">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-3 sm:grid-cols-3 md:grid-cols-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="rounded text-sm text-white/80 transition-colors hover:text-turquoise focus-visible:text-turquoise focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-turquoise"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col items-center gap-3 border-t border-white/15 pt-8 text-center">
          <p className="max-w-3xl text-sm leading-relaxed text-white/80">
            Proyecto de Ingeniería Informática y de Sistemas – Universidad San Ignacio de Loyola, 2026.
            Equipo: Alexander Crisóstomo, Fabrizio Huaman, Erick Jauregui, Alina Miranda y Verónica Rosales.
          </p>
          <a
            href="https://github.com/alexcrisdev/altoque"
            className="rounded text-sm text-white/80 underline underline-offset-4 transition-colors hover:text-turquoise focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-turquoise"
          >
            Código de AlToque en GitHub
          </a>
        </div>
      </div>
    </footer>
  )
}
