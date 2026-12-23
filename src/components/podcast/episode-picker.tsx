'use client'

import { useState } from 'react'
import { ArrowUpRight, Play } from 'lucide-react'
import { formatMonth } from '@/lib/format'

/** Newest first. `date` is "YYYY-MM". */
export type Episode = { id: number; title: string; description: string; minutes: number; date: string; url: string }

const bars = [40, 80, 100, 60, 90, 45, 70]

export function NowPlaying({ episode }: { episode: Episode }) {
  return (
    <div className="rounded-3xl border border-[var(--color-line-on-dark)] bg-[var(--color-primary-deep)] p-2.5">
      <div className="flex items-center gap-4 rounded-[14px] bg-[var(--color-primary-lift)] p-4 md:p-[18px]">
        <a
          href={episode.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Play ${episode.title}`}
          className="grid size-14 flex-none place-items-center rounded-full bg-[var(--color-accent)] text-[oklch(0.2_0.03_70)]"
        >
          <span className="swap">
            <Play size={22} strokeWidth={1.75} className="swap-a" />
            <ArrowUpRight size={22} strokeWidth={1.75} className="swap-b" />
          </span>
        </a>
        <div className="min-w-0 flex-1">
          <p className="anno">Latest · {episode.minutes} min</p>
          <p className="truncate font-semibold">{episode.title}</p>
        </div>
        <span className="wave hidden text-[var(--color-accent)] sm:flex" aria-hidden="true">
          {bars.map((h, i) => <i key={i} style={{ height: `${h}%`, animationDelay: `${i * 0.15}s` }} />)}
        </span>
      </div>
    </div>
  )
}

export default function EpisodePicker({ episodes, total, allHref }: { episodes: Episode[]; total: number; allHref: string }) {
  const [active, setActive] = useState(0)

  return (
    <div>
      <div className="mb-3.5 flex items-end justify-between">
        <p className="eyebrow">Latest episodes</p>
        <span className="font-mono text-xs uppercase text-[var(--color-text-muted)]">{episodes.length} of {total}</span>
      </div>
      <ol className="border-t border-[var(--color-line-strong)]">
        {episodes.map((e, i) => {
          const on = active === i
          return (
            <li key={e.id} className="border-b border-[var(--color-line-strong)]">
              <button
                type="button"
                aria-expanded={on}
                onClick={() => setActive(i)}
                className={`grid w-full grid-cols-[44px_1fr_auto] items-start gap-4 rounded-xl px-2 py-5 text-left transition-colors md:grid-cols-[56px_1fr_auto] md:px-3 ${on ? 'bg-[var(--color-accent-soft)]' : 'hover:bg-[var(--color-surface)]'}`}
              >
                <span className={`font-heading text-[32px] font-extrabold leading-none ${on ? 'text-[var(--color-accent-ink)]' : 'text-[var(--color-text-muted)]/40'}`}>
                  {String(e.id).padStart(2, '0')}
                </span>
                <span>
                  <span className="block font-heading text-[22px] font-bold leading-tight">{e.title}</span>
                  <span className="mt-1 block text-[15px] text-[var(--color-text-muted)]">{e.description}</span>
                  {on && (
                    <a href={e.url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-primary)] hover:underline">
                      Listen to this episode <ArrowUpRight size={16} strokeWidth={2} />
                    </a>
                  )}
                </span>
                <span className="text-right font-mono text-[13px] text-[var(--color-text-muted)]">{e.minutes} min<br />{formatMonth(e.date)}</span>
              </button>
            </li>
          )
        })}
      </ol>
      <a href={allHref} target="_blank" rel="noopener noreferrer" className="btn btn-navy mt-7">
        See all {total} episodes <ArrowUpRight size={18} strokeWidth={2} />
      </a>
    </div>
  )
}
