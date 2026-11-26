'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Plus } from 'lucide-react'
import services from '@/data/services.json'

export default function Services() {
  const [open, setOpen] = useState(0)

  return (
    <section id="services" className="bg-[var(--color-surface)] py-20 md:py-28">
      <div className="wrap flex flex-col gap-9">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-3.5">
            <p className="eyebrow">Services · open for contract work</p>
            <h2 className="h-lg">What I can build for you.</h2>
          </div>
          <p className="max-w-[40ch] text-[var(--color-text-muted)]">A full product from scratch, or one layer handled with precision.</p>
        </div>
        <div className="border-t border-[var(--color-line-strong)]">
          {services.map((s, i) => {
            const isOpen = open === i
            const id = `service-${s.id}`
            return (
              <div key={s.id} className="border-b border-[var(--color-line-strong)]">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={id}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="grid w-full grid-cols-[40px_1fr_auto] items-center gap-4 rounded-xl px-2 py-5 text-left transition-colors hover:bg-[var(--color-background)] md:grid-cols-[72px_1fr_auto] md:px-3 md:py-6"
                  >
                    <span className="font-mono text-sm text-[var(--color-accent-ink)]">{String(i + 1).padStart(2, '0')}</span>
                    <span className="font-heading text-2xl font-bold md:text-[30px]">{s.title}</span>
                    <span
                      className={`grid size-11 place-items-center rounded-full border transition-colors ${
                        isOpen ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-white' : 'border-[var(--color-line-strong)]'
                      }`}
                    >
                      <Plus size={20} strokeWidth={1.75} className={`transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`} />
                    </span>
                  </button>
                </h3>
                <div id={id} hidden={!isOpen} className="grid gap-4 px-2 pb-7 md:grid-cols-[72px_1fr] md:px-3">
                  <span className="hidden md:block" />
                  <p className="max-w-[60ch] text-[17px] text-[var(--color-text-muted)]">{s.description}</p>
                </div>
              </div>
            )
          })}
        </div>
        <Link href="/contact?topic=freelance" className="btn btn-navy self-start">Start a project</Link>
      </div>
    </section>
  )
}
