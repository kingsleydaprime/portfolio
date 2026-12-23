import Link from 'next/link'
import { Play } from 'lucide-react'
import { SOCIAL_LINKS } from '@/constants'
import volunteering from '@/data/volunteering.json'
import episodes from '@/data/episodes.json'

const bars = [30, 70, 100, 55, 85, 40, 75, 50, 90, 35]

export default function Others() {
  const roles = volunteering.filter((v) => v.organization !== 'The Kaizen Project' && v.period.endsWith('Present'))

  return (
    <section id="others" className="py-20 md:py-28">
      <div className="wrap flex flex-col gap-10">
        <div className="flex flex-col gap-3.5">
          <p className="eyebrow">Beyond the code</p>
          <h2 className="h-lg">More than the code I write.</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-[1.2fr_1fr_1fr]">
          <Link href="/kaizen" className="on-dark relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-3xl p-8">
            <span aria-hidden="true" className="absolute -right-2.5 -top-8 font-heading text-[200px] font-extrabold leading-none opacity-[.09]">改善</span>
            <p className="anno">Initiative · Founded 2026</p>
            <div>
              <h3 className="h-md text-[32px]">The Kaizen Project</h3>
              <p className="mt-2 opacity-80">Growth should be shared, not hoarded. A growth group starting with three pillars and building toward seven.</p>
            </div>
          </Link>
          <Link href="/podcast" className="flex flex-col justify-between gap-5 rounded-3xl border border-[var(--color-line)] bg-[var(--color-accent-soft)] p-7">
            <p className="anno">Podcast · latest</p>
            <div className="flex items-center gap-3.5 text-[var(--color-primary-deep)]">
              <span className="grid size-[52px] flex-none place-items-center rounded-full bg-[var(--color-primary)] text-white">
                <Play size={20} strokeWidth={1.75} />
              </span>
              <span className="wave" aria-hidden="true">
                {bars.map((h, i) => <i key={i} style={{ height: `${h}%`, animationDelay: `${i * 0.1}s` }} />)}
              </span>
            </div>
            <div>
              <h3 className="h-md">The Growth Podcast</h3>
              <p className="mt-1.5 text-[15px] text-[var(--color-text-muted)]">{episodes[0].title} · {episodes[0].minutes} min</p>
            </div>
          </Link>
          <a href={SOCIAL_LINKS.medium} target="_blank" rel="noopener noreferrer" className="flex flex-col justify-between gap-4 rounded-3xl border border-[var(--color-line)] bg-[var(--color-card)] p-7">
            <p className="anno">Writing · Medium &amp; Dev.to</p>
            <div className="flex flex-col gap-2" aria-hidden="true">
              <i className="h-2.5 w-[90%] rounded bg-[var(--color-surface)]" />
              <i className="h-2.5 w-3/4 rounded bg-[var(--color-surface)]" />
              <i className="h-2.5 w-[82%] rounded bg-[var(--color-surface)]" />
            </div>
            <div>
              <h3 className="h-md">Notes on systems &amp; growth</h3>
              <p className="mt-1.5 text-[15px] text-[var(--color-text-muted)]">The lessons that don&apos;t fit in a tweet.</p>
            </div>
          </a>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="anno mr-1.5">Also showing up as</span>
          {roles.map((r) => (
            <span key={r.id} className="chip cursor-default">{r.role} · {r.organization.split(' — ')[0]}</span>
          ))}
          <Link href="/volunteering" className="chip border-dashed">All volunteering</Link>
        </div>
      </div>
    </section>
  )
}
