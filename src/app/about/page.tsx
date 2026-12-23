import Image from 'next/image'
import Link from 'next/link'
import { Download } from 'lucide-react'
import { SITE_URL } from '@/constants'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About | kingsleydaprime',
  description:
    'The story, values and personality behind Kingsley Ihemelandu — Systems Engineer, Founder of Spectroniq, host of The Growth Podcast.',
  openGraph: {
    title: 'About | kingsleydaprime',
    description:
      'The story, values and personality behind Kingsley Ihemelandu — Systems Engineer, Founder of Spectroniq, host of The Growth Podcast.',
    url: `${SITE_URL}/about`,
    // TODO: Implement OG Image
    images: [{ url: '/og-image.webp', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About | kingsleydaprime',
    description: 'The story, values and personality behind Kingsley Ihemelandu.',
    images: ['/og-image.webp'],
  },
}

/** Where the handle comes from. */
const nameMeanings = [
  'A prime number is divisible only by 1 and itself. For me, the 1 is God, and the itself is me.',
  'There are many greats, but prime means the absolute best. That is the standard I aim for.',
  'I also just really like Optimus Prime.',
]

const chapters = [
  {
    label: '01 · Origin',
    lead: true,
    text: 'I grew up fascinated by how things work, not just on the surface but at the level of systems. What makes a machine move. What makes software scale. What makes a person grow. That curiosity never went away. It found a home in engineering.',
  },
  {
    label: '02 · UNILAG',
    text: 'I am a Year 5 Systems Engineering student at the University of Lagos and lead engineer at Nextvibe, where I co-built the backend for a social event platform, including its payments ledger and payouts.',
  },
  {
    label: '03 · Spectroniq',
    text: 'Before that, I founded Spectroniq Limited, my own registered technology company, because I wanted to build products of my own and not just for others.',
  },
  {
    label: '04 · Range',
    text: 'Robotics, AI and machine learning, embedded systems, backend engineering and cybersecurity. The most interesting problems live where fields meet.',
    chips: ['Robotics', 'AI / ML', 'Embedded', 'Backend', 'Security'],
  },
  {
    label: '05 · Off the clock',
    text: 'I host The Growth Podcast, run The Kaizen Project, lead the academic arm of ARI (Academics, Research and Industry) at ASES, the Association of Systems Engineering Students, play music at church and write on Medium. I play the piano and guitar, sing, and like playing ball.',
  },
]

const values = [
  { n: 'i.', title: 'Depth over surface', text: 'I would rather understand one thing completely than know ten things halfway.', tone: 'card' },
  { n: 'ii.', title: 'Excellence as a standard', text: 'Not perfectionism. Doing the work properly, whether or not anyone is watching.', tone: 'navy' },
  { n: 'iii.', title: 'Build to impact', text: 'Tech is a tool. The question is always what you are building toward.', tone: 'gold' },
  { n: 'iv.', title: 'Faith as foundation', text: 'Not separate from my work. It is the reason I work the way I do.', tone: 'ink' },
]

const toneClass: Record<string, string> = {
  card: 'border border-[var(--color-line)] bg-[var(--color-card)]',
  navy: 'on-dark',
  gold: 'border border-[var(--color-line)] bg-[var(--color-accent-soft)]',
  ink: 'bg-[var(--color-text)] text-[var(--color-background)]',
}

const currently = [
  ['STUDY', 'Systems Engineering, final year at UNILAG'],
  ['WORK', 'Lead engineer at Nextvibe, founder of Spectroniq'],
  ['BUILD', 'Fall detection, MyPaddie and EruditeMe'],
  ['LEAD', 'The academic arm of ARI at ASES'],
  ['BASED', 'Lagos, Nigeria'],
]

function CropMarks() {
  const base = 'absolute size-[22px] border-[var(--color-accent)]'
  return (
    <>
      <i aria-hidden="true" className={`${base} left-0 top-0 border-l-2 border-t-2`} />
      <i aria-hidden="true" className={`${base} right-0 top-0 border-r-2 border-t-2`} />
      <i aria-hidden="true" className={`${base} bottom-0 left-0 border-b-2 border-l-2`} />
      <i aria-hidden="true" className={`${base} bottom-0 right-0 border-b-2 border-r-2`} />
    </>
  )
}

export default function AboutPage() {
  return (
    <main>
      <header className="on-dark blueprint">
        <div className="wrap grid items-end gap-12 pb-20 pt-14 md:pt-20 lg:grid-cols-[1.3fr_1fr]">
          <div className="flex flex-col gap-5">
            <p className="eyebrow">About · the long version</p>
            <h1 className="h-xl" style={{ fontSize: 'clamp(3rem, 6.4vw, 5.75rem)' }}>
              The person
              <br />
              behind <span className="italic text-[var(--color-accent)]">the work.</span>
            </h1>
          </div>
          <div className="rounded-3xl border border-[var(--color-line-on-dark)] bg-white/[.07] p-7">
            <p className="font-mono text-[13px] opacity-70">kingsley·da·prime /ˈkɪŋzli də praɪm/</p>
            <ol className="mt-3.5 flex flex-col gap-3">
              {nameMeanings.map((m, i) => (
                <li key={m} className="flex gap-3">
                  <span aria-hidden="true" className="pt-1 font-mono text-[13px] text-[var(--color-accent)]">{i + 1}.</span>
                  <p className={i === 0 ? 'font-heading text-2xl font-semibold leading-snug' : 'opacity-80'}>{m}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </header>

      <section className="py-20 md:py-28">
        <div className="wrap grid items-start gap-16 lg:grid-cols-[1.35fr_1fr]">
          <div>
            <p className="eyebrow mb-4">My story, in five parts</p>
            {chapters.map((c, i) => (
              <div key={c.label} className={`grid gap-3 border-t border-[var(--color-line)] py-7 md:grid-cols-[110px_1fr] md:gap-6 ${i === chapters.length - 1 ? 'border-b' : ''}`}>
                <span className="anno pt-1">{c.label}</span>
                <div className="flex flex-col gap-3.5">
                  <p className={c.lead ? 'font-heading text-2xl font-semibold leading-snug md:text-[26px]' : 'text-lg text-[var(--color-text-muted)]'}>{c.text}</p>
                  {c.chips && (
                    <ul className="flex flex-wrap gap-2">
                      {c.chips.map((ch) => <li key={ch} className="chip cursor-default">{ch}</li>)}
                    </ul>
                  )}
                </div>
              </div>
            ))}
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="/kingsley-ihemelandu-cv.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-ink"><Download size={18} strokeWidth={2} /> Download CV</a>
              <Link href="/contact" className="btn btn-ghost">Say hello</Link>
            </div>
          </div>
          <div className="relative p-[18px] lg:sticky lg:top-28">
            <CropMarks />
            <div className="frame">
              <div className="frame-inner relative aspect-[3/4]">
                <Image src="/images/kingsley-about.png" alt="Kingsley Ihemelandu" fill sizes="(max-width: 1024px) 90vw, 440px" className="object-cover" />
              </div>
            </div>
            <div className="mt-3 flex justify-between"><span className="anno">Fig. 02</span><span className="anno">Lagos, Nigeria</span></div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--color-surface)] py-20 md:py-28">
        <div className="wrap flex flex-col gap-10">
          <div className="flex flex-col gap-3.5">
            <p className="eyebrow">What I stand for</p>
            <h2 className="h-lg">Four rules I build by.</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <article key={v.title} className={`flex flex-col justify-between gap-14 rounded-3xl p-6 ${toneClass[v.tone]}`}>
                <span className={`font-heading text-6xl font-extrabold leading-none ${v.tone === 'card' ? 'text-[var(--color-primary)]' : v.tone === 'gold' ? 'text-[var(--color-accent-ink)]' : 'text-[var(--color-accent)]'}`}>{v.n}</span>
                <div>
                  <h3 className="font-heading text-2xl font-bold">{v.title}</h3>
                  <p className="mt-2 text-[15px] opacity-80">{v.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="wrap grid items-center gap-14 lg:grid-cols-[1fr_1.5fr]">
          <div className="flex flex-col gap-3.5">
            <p className="eyebrow">Right now</p>
            <h2 className="h-lg">Currently.</h2>
            <p className="text-[var(--color-text-muted)]">A snapshot of this season.</p>
            <p className="font-mono text-xs uppercase text-[var(--color-text-muted)]">Last updated · Dec 2026</p>
          </div>
          <div className="rounded-[28px] bg-[var(--color-primary-deep)] p-2.5 text-[oklch(0.97_0.01_95)]">
            <dl className="rounded-[20px] border border-[var(--color-line-on-dark)] px-5 py-2 md:px-6">
              {currently.map(([k, v], i) => (
                <div key={k} className={`grid items-center gap-2 py-4 sm:grid-cols-[150px_1fr] sm:gap-4 ${i < currently.length - 1 ? 'border-b border-white/10' : ''}`}>
                  <dt className="flap" aria-label={k}>
                    {k.split('').map((l, j) => <span key={j} aria-hidden="true">{l}</span>)}
                  </dt>
                  <dd className="text-[17px]">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </main>
  )
}
