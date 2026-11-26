import Link from 'next/link'
import { SITE_URL } from '@/constants'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'The Kaizen Project',
  description:
    'The Kaizen Project — a community impact initiative by Kingsley Ihemelandu focused on personal development and health awareness. Aligned with SDG 3 and UNAI Principle 2.',
  openGraph: {
    title: 'The Kaizen Project | kingsleydaprime',
    description:
      'A community impact initiative focused on personal development and health awareness.',
    url:    `${SITE_URL}/kaizen`,
    images: [{ url: '/og-image.webp', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Kaizen Project | kingsleydaprime',
    description: 'A community impact initiative by Kingsley Ihemelandu.',
    images: ['/og-image.webp'],
  },
}

const stats = [
  { value: '100+', label: 'Target lives', accent: false },
  { value: '6', label: 'Sessions planned', accent: false },
  { value: 'SDG 3', label: 'Good health & well-being', accent: true },
  { value: 'UNAI 2', label: 'Core principle', accent: true },
]

const pillars = [
  { n: 'I', title: 'Personal development', text: 'The mindset, habits and tools to grow intentionally, not just professionally but as whole human beings.', cls: 'card min-h-[300px]', num: 'text-[var(--color-primary)]' },
  { n: 'II', title: 'Health awareness', text: 'Physical, mental and emotional health literacy. You cannot build anything meaningful on a broken foundation.', cls: 'on-dark rounded-[20px] p-6 md:min-h-[360px]', num: 'text-[var(--color-accent)]' },
  { n: 'III', title: 'Community', text: 'Growth is not a solo journey. Spaces to learn together, hold each other accountable and rise together.', cls: 'rounded-[20px] bg-[var(--color-accent)] p-6 text-[oklch(0.2_0.03_70)] md:min-h-[420px]', num: '' },
]

const ways = [
  { label: 'Attend a session', topic: 'kaizen' },
  { label: 'Volunteer', topic: 'kaizen' },
  { label: 'Partner or support', topic: 'kaizen' },
]

export default function KaizenPage() {
  return (
    <main>
      <header className="on-dark blueprint relative overflow-hidden">
        <span aria-hidden="true" className="pointer-events-none absolute -right-4 top-6 font-heading text-[180px] font-bold leading-none opacity-[.07] md:right-10 md:text-[300px]">改善</span>
        <div className="wrap relative grid items-end gap-12 pt-14 md:pt-20 lg:grid-cols-[1.3fr_1fr]">
          <div className="flex flex-col gap-5 pb-14 md:pb-20">
            <p className="eyebrow">Community initiative · since April 2026</p>
            <h1 className="h-xl">
              The Kaizen
              <br />
              <span className="italic text-[var(--color-accent)]">Project.</span>
            </h1>
            <p className="max-w-[52ch] text-lg opacity-80">
              <b className="text-white">kai·zen</b>, the Japanese philosophy of continuous improvement. Small, consistent steps toward becoming better.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#join" className="btn btn-gold">Join a session</a>
              <a href="#pillars" className="btn btn-ghost">Our pillars</a>
            </div>
          </div>
          <div aria-hidden="true" className="grid h-48 grid-cols-6 items-end gap-2 md:h-[300px]">
            {[16, 30, 45, 60, 78, 100].map((h) => (
              <i key={h} className="block rounded-t-lg bg-[linear-gradient(180deg_in_oklch,var(--color-accent),oklch(0.6_0.12_60))]" style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
        <div className="border-t border-[var(--color-line-on-dark)] bg-[var(--color-primary-deep)]">
          <div className="wrap grid grid-cols-6 gap-2 py-3.5">
            {[1, 2, 3, 4, 5, 6].map((n) => <span key={n} className="anno">S·{String(n).padStart(2, '0')}</span>)}
          </div>
        </div>
      </header>

      <section className="py-20 md:py-28">
        <div className="wrap grid items-start gap-14 lg:grid-cols-[1.2fr_1fr]">
          <div className="flex flex-col gap-5">
            <p className="eyebrow">The mission</p>
            <h2 className="h-lg">Growth should be <span className="italic text-[var(--color-primary)]">shared,</span> not hoarded.</h2>
            <p className="text-lg text-[var(--color-text-muted)]">
              The insights, habits and frameworks that help people grow should not stay locked in books or behind paywalls.
              We run sessions on personal development and health awareness for young people who need more than information:
              community, accountability and honest conversation.
            </p>
            <p className="border-t border-[var(--color-line)] pt-5 font-heading text-2xl font-semibold">This is not a lecture series. It is a space to grow together.</p>
          </div>
          <div className="card p-2">
            <div className="rounded-xl bg-[var(--color-surface)] p-5 md:p-6">
              <p className="anno">Target sheet</p>
              <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-[var(--color-line)]">
                {stats.map((s) => (
                  <div key={s.label} className="flex flex-col-reverse bg-[var(--color-card)] p-4 md:p-5">
                    <dt className="anno text-[var(--color-text-muted)]">{s.label}</dt>
                    <dd className={`font-heading text-4xl font-extrabold md:text-[44px] ${s.accent ? 'text-[var(--color-accent-ink)]' : 'text-[var(--color-primary)]'}`}>{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section id="pillars" className="scroll-mt-24 bg-[var(--color-surface)] py-20 md:py-28">
        <div className="wrap flex flex-col gap-9">
          <div className="flex flex-col gap-3.5">
            <p className="eyebrow">What we stand on</p>
            <h2 className="h-lg">Three pillars.</h2>
          </div>
          <div className="grid items-end gap-4 md:grid-cols-3">
            {pillars.map((p) => (
              <article key={p.n} className={`flex flex-col justify-between gap-10 ${p.cls}`}>
                <span className={`font-heading text-7xl font-extrabold leading-none ${p.num}`}>{p.n}</span>
                <div>
                  <h3 className="h-md">{p.title}</h3>
                  <p className="mt-2 opacity-80">{p.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="wrap grid items-center gap-14 lg:grid-cols-2">
          <article className="relative rounded-3xl border border-[var(--color-line)] bg-[var(--color-card)] p-8">
            <div aria-hidden="true" className="absolute -top-7 right-6 grid size-[116px] -rotate-12 place-items-center rounded-full border-[3px] border-double border-[var(--color-accent-ink)] bg-[var(--color-background)] text-center font-mono text-[11px] font-semibold leading-snug text-[var(--color-accent-ink)]">
              SUBMITTED
              <br />
              UNAI
            </div>
            <p className="anno">Recognition</p>
            <h2 className="h-md mt-2.5 text-[34px]">Millennium Fellowship</h2>
            <p className="mt-3 text-[var(--color-text-muted)]">
              The Kaizen Project was the flagship initiative of a Millennium Fellowship application under the United Nations
              Academic Impact, aligned with SDG 3 (Good Health and Well-being) and UNAI Principle 2. The application targets
              100 lives reached across 6 structured sessions.
            </p>
          </article>
          <div id="join" className="flex scroll-mt-24 flex-col gap-4">
            <p className="eyebrow">Be part of this</p>
            <h2 className="h-lg" style={{ fontSize: 'clamp(2rem, 3.4vw, 2.75rem)' }}>The more people in the room, the better the room gets.</h2>
            <p className="text-[var(--color-text-muted)]">Collaborate, support, or just come and learn. Pick a way in:</p>
            <div className="flex flex-wrap gap-2">
              {ways.map((w) => (
                <Link key={w.label} href={`/contact?topic=${w.topic}`} className="chip hover:border-[var(--color-primary)]">{w.label}</Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
