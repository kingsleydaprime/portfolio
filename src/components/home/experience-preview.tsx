import Link from 'next/link'
import experience from '@/data/experience.json'
import { formatRange, isCurrent, monthIndex } from '@/lib/format'

export default function ExperiencePreview() {
  const latest = [...experience]
    .filter((e) => e.type !== 'Founder')
    .sort((a, b) => monthIndex(b.startDate) - monthIndex(a.startDate))
    .slice(0, 3)

  return (
    <section id="experience" className="py-20 md:py-28">
      <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.6fr]">
        <div className="flex flex-col gap-4 self-start lg:sticky lg:top-28">
          <p className="eyebrow">Experience</p>
          <h2 className="h-lg">Where I&apos;ve shipped.</h2>
          <p className="text-[var(--color-text-muted)]">
            {experience.length} roles across Lagos, Ghana, the UK and remote teams. The three most recent:
          </p>
          <Link href="/experience" className="btn btn-ghost self-start">Full history</Link>
        </div>
        <ol className="relative flex flex-col gap-3.5">
          <i aria-hidden="true" className="trace-line absolute bottom-2 left-[19px] top-2 w-0.5 md:left-[31px]" />
          {latest.map((e, i) => (
            <li key={e.id} className="grid grid-cols-[40px_1fr] items-start gap-2 md:grid-cols-[64px_1fr]">
              <span className="grid place-items-center pt-6">
                <i
                  className={`block size-4 rounded-full ${i === 0 ? 'pulse' : ''}`}
                  style={
                    isCurrent(e.endDate)
                      ? { background: i === 0 ? 'var(--color-accent)' : 'var(--color-primary)', boxShadow: `0 0 0 5px ${i === 0 ? 'var(--color-accent-soft)' : 'var(--color-primary-soft)'}` }
                      : { background: 'var(--color-card)', border: '2px solid var(--color-primary)' }
                  }
                />
              </span>
              <article className="card flex flex-col gap-2.5">
                <div className="flex flex-wrap justify-between gap-3">
                  <div>
                    <h3 className="font-heading text-[22px] font-bold leading-tight">{e.role}</h3>
                    <p className="text-[15px] font-semibold text-[var(--color-primary)]">
                      {e.company} · <span className="font-normal text-[var(--color-text-muted)]">{e.location}</span>
                    </p>
                  </div>
                  <span className="font-mono text-[13px] text-[var(--color-text-muted)]">{formatRange(e.startDate, e.endDate)}</span>
                </div>
                <p className="text-[15px] text-[var(--color-text-muted)]">{e.description}</p>
                <ul className="flex flex-wrap gap-1.5">
                  {e.tags.slice(0, 5).map((t) => <li key={t} className="tag">{t}</li>)}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
