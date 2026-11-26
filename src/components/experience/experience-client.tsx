'use client'

import { useState } from 'react'
import { formatDuration, formatRange, isCurrent, monthIndex } from '@/lib/format'

export type Experience = {
  id: number
  role: string
  company: string
  type: string
  location: string
  startDate: string
  endDate: string
  description: string
  tags: string[]
}

const TYPE_COLOR: Record<string, string> = {
  'Full-time': 'var(--color-accent)',
  Internship: 'oklch(0.78 0.06 258)',
  Founder: 'oklch(0.97 0.01 95)',
}

const sortByStart = (list: Experience[]) => [...list].sort((a, b) => monthIndex(b.startDate) - monthIndex(a.startDate))

export function ExperienceGantt({ experiences }: { experiences: Experience[] }) {
  const firstYear = Math.min(...experiences.map((e) => Number(e.startDate.slice(0, 4))))
  const lastYear = new Date().getFullYear()
  const years = Array.from({ length: lastYear - firstYear + 1 }, (_, i) => firstYear + i)
  const from = firstYear * 12
  const span = years.length * 12
  const pct = (n: number) => `${((n / span) * 100).toFixed(2)}%`
  const rows = sortByStart(experiences).reverse()

  return (
    <figure className="m-0 overflow-x-auto rounded-3xl border border-[var(--color-line-on-dark)] bg-white/5 p-5 md:p-6">
      <figcaption className="sr-only">Timeline of roles from {firstYear} to now</figcaption>
      <div className="min-w-[560px]">
        <div className="grid grid-cols-[150px_1fr] gap-4 md:grid-cols-[180px_1fr]">
          <span />
          <div className="grid font-mono text-[11px] opacity-60" style={{ gridTemplateColumns: `repeat(${years.length}, minmax(0, 1fr))` }}>
            {years.map((y) => <span key={y}>{y}</span>)}
          </div>
        </div>
        <ul className="mt-2.5 flex flex-col gap-2">
          {rows.map((e) => {
            const start = monthIndex(e.startDate) - from
            const len = monthIndex(isCurrent(e.endDate) ? '' : e.endDate) - monthIndex(e.startDate) + 1
            return (
              <li key={e.id} className="grid grid-cols-[150px_1fr] items-center gap-4 md:grid-cols-[180px_1fr]">
                <span className="truncate text-[13px] opacity-85">{e.company}</span>
                <span
                  className="relative h-[22px]"
                  style={{ backgroundImage: 'linear-gradient(90deg, oklch(1 0 0 / .08) 1px, transparent 1px)', backgroundSize: `${100 / years.length}% 100%` }}
                >
                  <i
                    title={`${e.role} · ${formatRange(e.startDate, e.endDate)}`}
                    className="absolute top-[3px] h-4 rounded-md"
                    style={{ left: pct(start), width: pct(Math.max(len, 1)), background: TYPE_COLOR[e.type] ?? 'var(--color-accent)' }}
                  />
                </span>
              </li>
            )
          })}
        </ul>
        <div className="mt-4 flex flex-wrap gap-4 font-mono text-xs">
          {Object.entries(TYPE_COLOR).map(([k, c]) => (
            <span key={k} className="flex items-center gap-1.5 uppercase"><i className="size-3 rounded-[3px]" style={{ background: c }} />{k}</span>
          ))}
        </div>
      </div>
    </figure>
  )
}

export default function ExperienceClient({ experiences }: { experiences: Experience[] }) {
  const [filter, setFilter] = useState('All')
  const types = ['All', ...Array.from(new Set(experiences.map((e) => e.type)))]
  const list = sortByStart(experiences).filter((e) => filter === 'All' || e.type === filter)

  return (
    <div className="flex flex-col gap-7">
      <div role="group" aria-label="Filter roles" className="flex flex-wrap gap-2">
        {types.map((t) => (
          <button key={t} type="button" aria-pressed={filter === t} onClick={() => setFilter(t)} className="chip">
            {t} <span className="n">{t === 'All' ? experiences.length : experiences.filter((e) => e.type === t).length}</span>
          </button>
        ))}
      </div>
      <ol className="relative flex flex-col gap-3.5">
        <i aria-hidden="true" className="trace-line absolute bottom-2.5 left-[7px] top-2.5 w-0.5 md:left-[239px]" />
        {list.map((e) => (
          <li key={e.id} className="grid grid-cols-[16px_1fr] gap-x-4 md:grid-cols-[200px_80px_1fr] md:gap-x-0">
            <div className="col-start-2 pb-2 md:col-start-1 md:pb-0 md:pr-0 md:pt-6 md:text-right">
              <p className="font-mono text-[13px] font-semibold">{formatRange(e.startDate, e.endDate)}</p>
              <p className="font-mono text-xs text-[var(--color-text-muted)]">{formatDuration(e.startDate, e.endDate)}</p>
            </div>
            <span className="row-start-1 grid place-items-start pt-1 md:row-auto md:place-items-center md:pt-[26px]">
              <i
                className="block size-4 rounded-full"
                style={{ background: isCurrent(e.endDate) ? 'var(--color-accent)' : 'var(--color-primary)', boxShadow: '0 0 0 5px var(--color-background)' }}
              />
            </span>
            <article className="card col-start-2 grid gap-x-6 gap-y-3.5 md:col-start-auto md:grid-cols-[1fr_auto]">
              <div>
                <h2 className="font-heading text-2xl font-bold leading-tight">{e.role}</h2>
                <p className="mt-0.5 text-[15px] font-semibold text-[var(--color-primary)]">
                  {e.company} <span className="font-normal text-[var(--color-text-muted)]">· {e.location}</span>
                </p>
              </div>
              <span className="tag self-start justify-self-start">{e.type}</span>
              <p className="text-[15.5px] text-[var(--color-text-muted)] md:col-span-2">{e.description}</p>
              <ul className="flex flex-wrap gap-1.5 md:col-span-2">{e.tags.map((t) => <li key={t} className="tag">{t}</li>)}</ul>
            </article>
          </li>
        ))}
      </ol>
    </div>
  )
}
