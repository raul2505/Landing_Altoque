'use client'

import { useEffect, useRef, useState } from 'react'
import { CheckCircle2, ChevronDown, Loader2, MessageCircle, Send } from 'lucide-react'
import { ErrorState } from '@/components/error_state'
import { Button, buttonVariants } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { tableOptions } from '@/data/mock_data'
import { registrationUrl } from '@/lib/links'
import { cn } from '@/lib/utils'

type FormValues = {
  name: string
  restaurant: string
  district: string
  tables: string
  whatsapp: string
  message: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>
type Status = 'idle' | 'submitting' | 'success' | 'error'

const EMPTY_VALUES: FormValues = {
  name: '',
  restaurant: '',
  district: '',
  tables: '',
  whatsapp: '',
  message: '',
}

const DEMO_ERROR_NUMBER = '000000000'
const SUBMIT_DELAY_MS = 1500

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {}
  if (values.name.trim().length < 2) errors.name = 'Ingresa tu nombre (mínimo 2 caracteres).'
  if (values.restaurant.trim().length < 2) errors.restaurant = 'Ingresa el nombre de tu restaurante.'
  if (values.district.trim().length < 2) errors.district = 'Ingresa el distrito de tu restaurante.'
  if (!values.tables) errors.tables = 'Selecciona el número de mesas.'
  const phone = values.whatsapp.replace(/\s/g, '')
  if (!/^\d{9}$/.test(phone) || (phone[0] !== '9' && phone !== DEMO_ERROR_NUMBER)) {
    errors.whatsapp = 'Ingresa un número de 9 dígitos que empiece con 9.'
  }
  if (values.message.length > 500) errors.message = 'El mensaje no puede superar los 500 caracteres.'
  return errors
}

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(EMPTY_VALUES)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  const timerRef = useRef<number | null>(null)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => () => {
    if (timerRef.current) window.clearTimeout(timerRef.current)
  }, [])

  const update = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const send = () => {
    setStatus('submitting')
    timerRef.current = window.setTimeout(() => {
      const phone = values.whatsapp.replace(/\s/g, '')
      setStatus(phone === DEMO_ERROR_NUMBER ? 'error' : 'success')
    }, SUBMIT_DELAY_MS)
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    const firstInvalid = Object.keys(nextErrors)[0]
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
      return
    }
    send()
  }

  const reset = () => {
    setValues(EMPTY_VALUES)
    setErrors({})
    setStatus('idle')
  }

  return (
    <section id="contacto" aria-labelledby="contacto-title" className="scroll-mt-16 bg-background py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 md:px-6 lg:grid-cols-5 lg:gap-14">
        <div className="flex flex-col gap-5 lg:col-span-2 lg:pt-6">
          <span className="w-fit rounded-full bg-accent px-3 py-1 text-sm font-semibold tracking-wide text-primary uppercase">
            Contacto
          </span>
          <h2 id="contacto-title" className="text-balance text-3xl font-extrabold tracking-tight text-foreground md:text-4xl">
            Activa AlToque en tu restaurante
          </h2>
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
            Puedes explorar el formulario de demostración con datos ficticios o crear tu restaurante con una cuenta de Google.
          </p>
          <ul className="flex flex-col gap-3 text-base font-medium text-foreground">
            {['30 días gratis, sin tarjeta', 'Sin comprar equipos', 'Listo en un día', 'Sin contrato'].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <CheckCircle2 className="size-5 shrink-0 text-success" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-xl shadow-brand/5 ring-1 ring-border md:p-8 lg:col-span-3">
          {status === 'success' ? (
            <div role="status" className="flex flex-col items-center gap-4 py-10 text-center">
              <span className="inline-flex size-16 items-center justify-center rounded-2xl bg-success/10 text-success">
                <MessageCircle className="size-8" aria-hidden="true" />
              </span>
              <h3 className="text-2xl font-bold text-foreground">Simulación completada</h3>
              <p className="max-w-sm text-base leading-relaxed text-muted-foreground">
                Tus datos no se enviaron. Para empezar, crea tu restaurante.
              </p>
              <Button variant="outline" onClick={reset} className="h-11 rounded-xl px-5 font-semibold text-brand">
                Probar de nuevo
              </Button>
            </div>
          ) : status === 'error' ? (
            <div className="flex flex-col items-center">
              <ErrorState description="El formulario simuló un error. Puedes intentarlo de nuevo." onRetry={send} />
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="text-sm font-medium text-brand underline-offset-4 hover:underline"
              >
                Corregir mis datos
              </button>
            </div>
          ) : (
            <form ref={formRef} onSubmit={handleSubmit} noValidate aria-describedby="form-note" className="grid gap-5 sm:grid-cols-2">
              <Field id="name" label="Nombre" error={errors.name}>
                <Input
                  id="name"
                  name="name"
                  autoComplete="name"
                  value={values.name}
                  onChange={(e) => update('name', e.target.value)}
                  placeholder="Ej: Rosa Quispe"
                  {...fieldA11y('name', errors.name)}
                  className={inputClass(errors.name)}
                />
              </Field>
              <Field id="restaurant" label="Restaurante" error={errors.restaurant}>
                <Input
                  id="restaurant"
                  name="restaurant"
                  autoComplete="organization"
                  value={values.restaurant}
                  onChange={(e) => update('restaurant', e.target.value)}
                  placeholder="Ej: Cevichería El Muelle"
                  {...fieldA11y('restaurant', errors.restaurant)}
                  className={inputClass(errors.restaurant)}
                />
              </Field>
              <Field id="district" label="Distrito" error={errors.district}>
                <Input
                  id="district"
                  name="district"
                  autoComplete="address-level2"
                  value={values.district}
                  onChange={(e) => update('district', e.target.value)}
                  placeholder="Ej: Miraflores"
                  {...fieldA11y('district', errors.district)}
                  className={inputClass(errors.district)}
                />
              </Field>
              <Field id="tables" label="Número de mesas" error={errors.tables}>
                <div className="relative">
                  <select
                    id="tables"
                    name="tables"
                    value={values.tables}
                    onChange={(e) => update('tables', e.target.value)}
                    {...fieldA11y('tables', errors.tables)}
                    className={cn(
                      inputClass(errors.tables),
                      'w-full appearance-none rounded-lg border bg-transparent px-3 pr-10 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50',
                      !values.tables && 'text-muted-foreground',
                    )}
                  >
                    <option value="" disabled>
                      Selecciona una opción
                    </option>
                    {tableOptions.map((option) => (
                      <option key={option} value={option} className="text-foreground">
                        {`${option} mesas`}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />
                </div>
              </Field>
              <Field id="whatsapp" label="WhatsApp" error={errors.whatsapp} className="sm:col-span-2">
                <div className="flex">
                  <span className="inline-flex h-11 items-center rounded-l-lg border border-r-0 border-input bg-background px-3 text-sm font-medium text-muted-foreground">
                    +51
                  </span>
                  <Input
                    id="whatsapp"
                    name="whatsapp"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    maxLength={11}
                    value={values.whatsapp}
                    onChange={(e) => update('whatsapp', e.target.value.replace(/[^\d\s]/g, ''))}
                    placeholder="987 654 321"
                    {...fieldA11y('whatsapp', errors.whatsapp)}
                    className={cn(inputClass(errors.whatsapp), 'rounded-l-none')}
                  />
                </div>
              </Field>
              <Field id="message" label="Mensaje (opcional)" error={errors.message} className="sm:col-span-2">
                <Textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={values.message}
                  onChange={(e) => update('message', e.target.value)}
                  placeholder="Cuéntanos sobre tu restaurante o tus dudas"
                  {...fieldA11y('message', errors.message)}
                  className={cn('min-h-24 text-base', errors.message && 'border-destructive')}
                />
              </Field>

              <div className="flex flex-col gap-3 sm:col-span-2">
                <Button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="h-12 w-full rounded-xl text-base font-semibold hover:bg-brand disabled:opacity-80"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="size-5 animate-spin" aria-hidden="true" />
                      Simulando el envío...
                    </>
                  ) : (
                    <>
                      <Send className="size-5" aria-hidden="true" />
                      Simular el envío
                    </>
                  )}
                </Button>
                <p id="form-note" className="text-center text-xs text-muted-foreground">
                  Formulario de demostración: no se envían datos a ningún servidor.
                </p>
                <p className="sr-only" aria-live="polite">
                  {status === 'submitting' ? 'Simulando el envío' : ''}
                </p>
              </div>
            </form>
          )}
          <a
            href={registrationUrl}
            className={cn(buttonVariants({ variant: 'outline' }), 'mt-6 h-12 w-full rounded-xl text-base font-semibold text-brand')}
          >
            O crea tu restaurante ahora
          </a>
        </div>
      </div>
    </section>
  )
}

function fieldA11y(id: string, error?: string) {
  return {
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? `${id}-error` : undefined,
  }
}

function inputClass(error?: string) {
  return cn('h-11 text-base', error && 'border-destructive')
}

function Field({
  id,
  label,
  error,
  className,
  children,
}: {
  id: string
  label: string
  error?: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <Label htmlFor={id} className="text-sm font-semibold text-foreground">
        {label}
      </Label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-sm font-medium text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  )
}
