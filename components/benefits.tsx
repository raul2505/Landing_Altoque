'use client'

import { CheckCircle2 } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section_heading'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { benefits } from '@/data/mock_data'

export function BenefitsSection() {
  return (
    <section id="beneficios" aria-labelledby="beneficios-title" className="scroll-mt-16 bg-background py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-4 md:px-6">
        <SectionHeading
          id="beneficios-title"
          eyebrow="Beneficios"
          title="Beneficios para todo el restaurante"
        />

        <Reveal>
          <Tabs defaultValue={benefits[0].id} className="items-center gap-8">
            <TabsList className="grid h-auto! w-full max-w-lg grid-cols-2 gap-1 rounded-2xl bg-white p-1.5 shadow-sm ring-1 ring-border sm:grid-cols-4">
              {benefits.map((group) => {
                const Icon = group.icon
                return (
                  <TabsTrigger
                    key={group.id}
                    value={group.id}
                    className="h-11 gap-2 rounded-xl text-base font-semibold text-foreground/70 data-active:bg-primary! data-active:text-primary-foreground! data-active:shadow-md"
                  >
                    <Icon className="size-5" aria-hidden="true" />
                    {group.label}
                  </TabsTrigger>
                )
              })}
            </TabsList>

            {benefits.map((group) => (
              <TabsContent key={group.id} value={group.id} className="w-full animate-in fade-in duration-500">
                <div className="grid gap-6 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-border md:grid-cols-5 md:p-10">
                  <div className="flex flex-col gap-3 md:col-span-2">
                    <span className="text-sm font-semibold tracking-wider text-primary uppercase">
                      {group.id === 'caja' ? 'Para caja' : `Para el ${group.label.toLowerCase()}`}
                    </span>
                    <h3 className="text-2xl font-bold text-foreground md:text-3xl">{group.title}</h3>
                  </div>
                  <ul className="grid gap-3 md:col-span-3">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 rounded-xl bg-background px-4 py-3 text-base font-medium text-foreground"
                      >
                        <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </Reveal>
      </div>
    </section>
  )
}
