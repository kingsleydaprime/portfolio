'use client'

import { useState } from 'react'
import testimonials from '@/data/testimonials.json'

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const t = testimonials[active]

  return (
    <section id="testimonials" className="bg-[var(--color-surface)] py-20 md:py-28">
      <div className="wrap grid grid-cols-1 items-start gap-14 lg:grid-cols-[1fr_2fr]">
        <div className="flex flex-col gap-4">
          <p className="eyebrow">Kind words</p>
          <div role="tablist" aria-label="Testimonials" className="flex gap-2 overflow-x-auto max-lg:pr-12 max-lg:[mask-image:linear-gradient(90deg,black_calc(100%_-_3rem),transparent)] lg:flex-col">
            {testimonials.map((q, i) => (
              <button
                key={q.id}
                type="button"
                role="tab"
                id={`tm-tab-${q.id}`}
                aria-selected={active === i}
                aria-controls="tm-panel"
                onClick={() => setActive(i)}
                className={`flex flex-none items-center gap-3 rounded-2xl border p-3 text-left transition-colors ${
                  active === i ? 'border-[var(--color-line-strong)] bg-[var(--color-card)]' : 'border-transparent hover:bg-[var(--color-card)]/60'
                }`}
              >
                <span className="grid size-10 flex-none place-items-center rounded-full bg-[var(--color-primary)] font-semibold text-white">{q.name[0]}</span>
                <span className="flex flex-col">
                  <b className="text-[15px]">{q.name}</b>
                  <span className="text-[13px] text-[var(--color-text-muted)]">{[q.role, q.company].filter(Boolean).join(' · ')}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
        <figure id="tm-panel" role="tabpanel" aria-labelledby={`tm-tab-${t.id}`} className="relative m-0 pt-8">
          <span aria-hidden="true" className="absolute -left-3 -top-12 font-heading text-[160px] leading-none text-[var(--color-accent)]">“</span>
          <blockquote key={t.id} className="relative font-heading text-[clamp(1.4rem,2.6vw,2.2rem)] font-semibold leading-[1.35] animate-[kp-fade_.4s_ease]">
            {t.quote}
          </blockquote>
          <figcaption className="mt-6 font-semibold">
            {t.name} <span className="font-normal text-[var(--color-text-muted)]">· {[t.role, t.company].filter(Boolean).join(', ')}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
