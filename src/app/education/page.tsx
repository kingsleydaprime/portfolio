import PageHeader from '@/components/ui/page-header'
import { SITE_URL } from '@/constants'
import education from '@/data/education.json'
import { formatMonth } from '@/lib/format'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Education',
  description:
    'Academic background of Kingsley Ihemelandu — B.Eng Systems Engineering, University of Lagos.',
  openGraph: {
    title: 'Education | kingsleydaprime',
    description:
      'Academic background of Kingsley Ihemelandu — B.Eng Systems Engineering, University of Lagos.',
    url: `${SITE_URL}/education`,
    // TODO: Implement OG Image
    images: [{ url: '/og-image.webp', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Education | kingsleydaprime',
    description: 'Academic background of Kingsley Ihemelandu.',
    images: ['/og-image.webp'],
  },
}

const TRACKS: { title: string; tone: 'card' | 'navy' | 'gold'; match: string[] }[] = [
  { title: 'Computing', tone: 'card', match: ['Data Structures', 'Computer Programming', 'NLP'] },
  { title: 'Control & robotics', tone: 'navy', match: ['Robotics', 'Control', 'Embedded', 'Microprocessors'] },
  { title: 'Maths & signals', tone: 'gold', match: ['Signals', 'Linear', 'Differential'] },
]

const tone = {
  card: 'card',
  navy: 'on-dark rounded-[20px] p-6',
  gold: 'card bg-[var(--color-accent-soft)]',
}

export default function EducationPage() {
  const degree = education[0]
  const cgpa = degree.description.match(/(\d\.\d+)\s*\/\s*(\d\.\d+)/)
  const score = cgpa ? Number(cgpa[1]) : null
  const scale = cgpa ? Number(cgpa[2]) : 5
  const share = score ? (score / scale) * 100 : 0

  return (
    <main>
      <PageHeader
        eyebrow="Education · the foundation"
        title={degree.degree.replace('Engineering', '')}
        accent="Engineering."
        lede={`${degree.institution}, ${degree.location}. ${degree.description.replace(/^Pursuing Systems Engineering with a [^.]+\.\s*/, '')}`}
        aside={
          score ? (
            <div className="flex flex-col items-center gap-3">
              <div
                role="img"
                aria-label={`CGPA ${score} out of ${scale.toFixed(2)}`}
                className="grid size-48 place-items-center rounded-full md:size-52"
                style={{ background: `conic-gradient(in oklch, var(--color-accent) 0 ${share}%, oklch(1 0 0 / .1) ${share}% 100%)` }}
              >
                <div className="grid size-40 place-items-center rounded-full bg-[var(--color-primary)] text-center md:size-[164px]">
                  <div>
                    <p className="font-heading text-5xl font-extrabold leading-none">{score.toFixed(2)}</p>
                    <p className="mt-1 font-mono text-xs uppercase opacity-70">of {scale.toFixed(2)} CGPA</p>
                  </div>
                </div>
              </div>
              <span className="anno">Since {formatMonth(degree.startDate)} · in progress</span>
            </div>
          ) : null
        }
      />

      <section className="py-20 md:py-24">
        <div className="wrap grid items-start gap-14 lg:grid-cols-[1fr_1.3fr]">
          <div className="flex flex-col gap-4">
            <p className="eyebrow">Lab notebook</p>
            <h2 className="h-lg">What the labs left behind.</h2>
            <p className="text-[var(--color-text-muted)]">Coursework is the list. These are the things that got built.</p>
          </div>
          <ol className="graph rounded-3xl border border-[var(--color-line)] bg-[var(--color-card)] p-2">
            {degree.highlights.map((h, i) => (
              <li key={h} className={`grid grid-cols-[64px_1fr] gap-4 px-4 py-5 md:px-5 ${i < degree.highlights.length - 1 ? 'border-b border-dashed border-[var(--color-line-strong)]' : ''}`}>
                <span className="font-mono text-[13px] text-[var(--color-accent-ink)]">LAB {String(i + 1).padStart(2, '0')}</span>
                <p className="text-[17px] font-semibold">{h}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[var(--color-surface)] py-20 md:py-24">
        <div className="wrap flex flex-col gap-9">
          <div className="flex flex-col gap-3.5">
            <p className="eyebrow">Coursework, grouped</p>
            <h2 className="h-lg">Three tracks, one system.</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {TRACKS.map((t) => {
              const courses = degree.coursework.filter((c) => t.match.some((m) => c.includes(m)))
              return (
                <div key={t.title} className={`flex flex-col gap-4 ${tone[t.tone]}`}>
                  <div className="flex justify-between">
                    <h3 className="font-heading text-2xl font-bold">{t.title}</h3>
                    <span className="font-mono text-xs opacity-70">{String(courses.length).padStart(2, '0')}</span>
                  </div>
                  <ul className="flex flex-col gap-2">
                    {courses.map((c) => (
                      <li key={c} className={`chip cursor-default ${t.tone === 'navy' ? 'border-[var(--color-line-on-dark)] bg-transparent text-white' : ''}`}>{c}</li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="anno">Focus areas</span>
            {degree.tags.map((t) => <span key={t} className="tag">{t}</span>)}
          </div>
        </div>
      </section>
    </main>
  )
}
