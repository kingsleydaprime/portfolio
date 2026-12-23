import Link from 'next/link'
import PageHeader from '@/components/ui/page-header'
import { SITE_URL } from '@/constants'
import volunteering from '@/data/volunteering.json'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Volunteering | kingsleydaprime',
  description:
    'Community involvement and volunteering work by Kingsley Ihemelandu — The Kaizen Project, Millennium Fellowship, Cowrywise Ambassador, and more.',
  openGraph: {
    title: 'Volunteering | kingsleydaprime',
    description:
      'Community involvement and volunteering work by Kingsley Ihemelandu — The Kaizen Project, Millennium Fellowship, Cowrywise Ambassador, and more.',
    url: `${SITE_URL}/volunteering`,
    images: [{ url: '/og-image.webp', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Volunteering | kingsleydaprime',
    description:
      'Community involvement and volunteering work by Kingsley Ihemelandu.',
    images: ['/og-image.webp'],
  },
}

const HEADS = [
  { bg: 'var(--color-primary)', fg: 'white', tilt: '-1.5deg' },
  { bg: 'var(--color-accent)', fg: 'oklch(0.2 0.03 70)', tilt: '1deg' },
  { bg: 'var(--color-text)', fg: 'var(--color-background)', tilt: '-0.5deg' },
  { bg: 'var(--color-accent-soft)', fg: 'var(--color-text)', tilt: '1.5deg' },
  { bg: 'var(--color-primary-soft)', fg: 'var(--color-primary-deep)', tilt: '-1deg' },
]

export default function VolunteeringPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Volunteering · communities, not just products"
        title="Beyond"
        accent="the code."
        lede={`Giving back, showing up, building communities. ${volunteering.length} places I show up, each with a pass.`}
      />
      <section className="graph py-16 md:py-24">
        <ul className="wrap grid gap-x-5 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {volunteering.map((v, i) => {
            const h = HEADS[i % HEADS.length]
            return (
              <li key={v.id} className="flex flex-col items-center md:[transform:rotate(var(--tilt))]" style={{ ['--tilt' as string]: h.tilt }}>
                <span aria-hidden="true" className="block h-[54px] w-3.5 rounded-[3px] bg-[repeating-linear-gradient(180deg_in_oklch,var(--color-primary)_0_8px,var(--color-accent)_8px_12px)]" />
                <span aria-hidden="true" className="-mt-0.5 block h-3.5 w-11 rounded bg-[oklch(0.8_0.01_260)]" />
                <article className="mt-1.5 w-full max-w-[360px] rounded-3xl border border-[var(--color-line)] bg-[var(--color-card)] p-2 shadow-[0_24px_40px_-28px_oklch(0.26_0.07_258/.5)]">
                  <div className="flex items-start justify-between rounded-2xl p-[18px]" style={{ background: h.bg, color: h.fg }}>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[.12em] opacity-80">{v.period.replace('—', '→').replace('Present', 'now')}</p>
                      <h2 className="mt-1.5 font-heading text-2xl font-bold leading-tight">{v.role}</h2>
                    </div>
                    <i aria-hidden="true" className="size-[18px] flex-none rounded-full border-2 border-current opacity-50" />
                  </div>
                  <div className="flex flex-col gap-2.5 px-3 pb-2.5 pt-4">
                    <p className="font-semibold text-[var(--color-primary)]">{v.organization}</p>
                    <p className="text-[14.5px] text-[var(--color-text-muted)]">{v.description}</p>
                    <ul className="flex flex-wrap gap-1.5">{v.tags.map((t) => <li key={t} className="tag">{t}</li>)}</ul>
                    <span aria-hidden="true" className="mt-1.5 block h-[26px] rounded-sm bg-[repeating-linear-gradient(90deg,var(--color-text)_0_2px,transparent_2px_5px,var(--color-text)_5px_6px,transparent_6px_9px)] opacity-80" />
                  </div>
                </article>
              </li>
            )
          })}
          <li className="flex flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-[var(--color-line-strong)] p-8 text-center md:mt-[66px]">
            <p className="font-heading text-[26px] font-bold">Running a community?</p>
            <p className="text-[var(--color-text-muted)]">Talks, workshops and mentorship sessions are open.</p>
            <Link href="/contact?topic=collaboration" className="btn btn-navy">Invite me</Link>
          </li>
        </ul>
      </section>
    </main>
  )
}
