'use client'

import { Search, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

type SearchBarProps = {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  onClear: () => void
  placeholder?: string
}

export function SearchBar({ value, onChange, onSubmit, onClear, placeholder }: SearchBarProps) {
  return (
    <form
      role="search"
      onSubmit={(event) => {
        event.preventDefault()
        onSubmit()
      }}
      className="mx-auto flex w-full max-w-2xl items-center gap-2 rounded-2xl bg-white p-2 shadow-lg shadow-brand/5 ring-1 ring-border focus-within:ring-2 focus-within:ring-primary"
    >
      <label htmlFor="feature-search" className="sr-only">
        Buscar funcionalidades
      </label>
      <Search className="ml-3 size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
      <input
        id="feature-search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        autoComplete="off"
        className="h-11 min-w-0 flex-1 bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground/80 [&::-webkit-search-cancel-button]:hidden"
      />
      {value ? (
        <button
          type="button"
          onClick={onClear}
          aria-label="Limpiar búsqueda"
          className="inline-flex size-9 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-accent hover:text-brand"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      ) : null}
      <Button type="submit" className="h-11 shrink-0 rounded-xl px-4 text-base font-semibold hover:bg-brand sm:px-5">
        <Search className="size-4" aria-hidden="true" />
        <span className="max-sm:sr-only">Buscar</span>
      </Button>
    </form>
  )
}
