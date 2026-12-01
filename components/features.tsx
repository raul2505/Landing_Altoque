'use client'

import { useEffect, useRef, useState } from 'react'
import { Card } from '@/components/card'
import { EmptyState } from '@/components/empty_state'
import { LoadingState } from '@/components/loading_state'
import { SearchBar } from '@/components/search_bar'
import { SectionHeading } from '@/components/section_heading'
import { features } from '@/data/mock_data'
import { searchBM25 } from '@/lib/search'

const SEARCH_DELAY_MS = 450
const SUGGESTIONS = ['propina', 'sunat', 'sin internet', 'yape', 'cocina']

export function FeaturesSection() {
  const [query, setQuery] = useState('')
  const [submittedQuery, setSubmittedQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const timerRef = useRef<number | null>(null)

  useEffect(() => () => {
    if (timerRef.current) window.clearTimeout(timerRef.current)
  }, [])

  const runSearch = (value: string) => {
    if (timerRef.current) window.clearTimeout(timerRef.current)
    setLoading(true)
    timerRef.current = window.setTimeout(() => {
      setSubmittedQuery(value.trim())
      setLoading(false)
    }, SEARCH_DELAY_MS)
  }

  const clearSearch = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current)
    setQuery('')
    setSubmittedQuery('')
    setLoading(false)
  }

  const results = searchBM25(features, submittedQuery)

  return (
    <section id="funcionalidades" aria-labelledby="funcionalidades-title" className="scroll-mt-16 bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading
          id="funcionalidades-title"
          eyebrow="Funcionalidades"
          title="Todo lo que tu restaurante necesita"
          description="Busca una funcionalidad para ver cómo AlToque resuelve cada parte de tu operación."
        />

        <div className="mb-10 flex flex-col items-center gap-4">
          <SearchBar
            value={query}
            onChange={setQuery}
            onSubmit={() => runSearch(query)}
            onClear={clearSearch}
            placeholder="Busca una funcionalidad... (ej. propina, cocina, boleta)"
          />
          <div className="flex flex-wrap items-center justify-center gap-2 text-sm">
            <span className="text-muted-foreground">Prueba con:</span>
            {SUGGESTIONS.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => {
                  setQuery(suggestion)
                  runSearch(suggestion)
                }}
                className="rounded-full bg-cream px-3 py-1 font-medium text-brand ring-1 ring-border transition-colors hover:bg-accent"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>

        <div aria-live="polite" className="sr-only">
          {loading
            ? 'Buscando funcionalidades'
            : submittedQuery
              ? `${results.length} resultados para ${submittedQuery}`
              : ''}
        </div>

        {loading ? (
          <LoadingState message="Buscando..." />
        ) : results.length === 0 ? (
          <EmptyState
            title="No encontramos esa funcionalidad."
            description={`No hay resultados para “${submittedQuery}”. Prueba con otra palabra, como “pago”, “mesero” o “carta”.`}
            actionLabel="Ver todas"
            onAction={clearSearch}
          />
        ) : (
          <>
            {submittedQuery ? (
              <p className="mb-6 text-sm text-muted-foreground">
                {`${results.length} ${results.length === 1 ? 'resultado' : 'resultados'} para `}
                <strong className="text-foreground">{`“${submittedQuery}”`}</strong>
              </p>
            ) : null}
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {results.map((feature) => (
                <li key={feature.id} className="animate-in fade-in slide-in-from-bottom-2 duration-500">
                  <Card
                    title={feature.title}
                    description={feature.description}
                    icon={feature.icon}
                    badge={feature.comingSoon ? 'Próximamente' : undefined}
                    className={feature.comingSoon ? 'border-dashed bg-cream/60' : undefined}
                  />
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  )
}
