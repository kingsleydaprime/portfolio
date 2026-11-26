import Link from 'next/link'
import { Metadata } from 'next'
import EpisodePicker, { NowPlaying } from '@/components/podcast/episode-picker'
import { KEYWORDS, SITE_URL } from '@/constants'

export const metadata: Metadata = {
  title: 'The Growth Podcast',
  keywords: KEYWORDS,
  description:
    'The Growth Podcast — conversations about tech, faith, personal development and the journey of becoming, hosted by Kingsley Ihemelandu.',
  openGraph: {
    title: 'The Growth Podcast | kingsleydaprime',
    description:
      'Conversations about tech, faith, personal development and the journey of becoming.',
    url: `${SITE_URL}/podcast`,
    // TODO: Implement OG Image
    images: [{ url: '/og-image.webp', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Growth Podcast | kingsleydaprime',
    description: 'Conversations about tech, faith, personal development and the journey of becoming.',
    images: ['/og-image.webp'],
  },
}

const platforms = [
  {
    label: 'Spotify',
    href: 'https://open.spotify.com/show/0AyhC8ydU34enAWf5p1LA9',
  },
  {
    label: 'Apple Podcasts',
    href: 'https://podcasts.apple.com/us/podcast/the-growth-podcast/id1857878990',
  },
//   {
//     label: 'YouTube',
//     href: 'https://youtube.com',
//     icon: FaYoutube,
//     color: '#FF0000',
//   },
]

const topics = [
  'Personal Development',
  'Faith & Purpose',
  'Tech & Engineering',
  'Entrepreneurship',
  'Mental Health',
  'Productivity',
  'Career Growth',
  'Relationships',
  'Leadership',
  'Learning & Growth',
]

const episodes = [
  {
    id: 1,
    title: 'Starting Before You Are Ready',
    description: 'The conversation about why waiting until you feel ready is the surest way to never begin — and what to do instead.',
    duration: '42 min',
    date: '2024',
  },
  {
    id: 2,
    title: 'Building With Intention',
    description: 'What does it mean to build a career, a product, or a life with real intention? This episode unpacks the difference between drifting and deciding.',
    duration: '38 min',
    date: '2024',
  },
  {
    id: 3,
    title: 'Faith and the Grind',
    description: 'An honest conversation about how faith intersects with ambition, hard work, and the moments when things do not go according to plan.',
    duration: '51 min',
    date: '2024',
  },
]

export default function PodcastPage() {
  const spotify = platforms[0].href
  const latest = episodes[episodes.length - 1]
  const half = Math.ceil(topics.length / 2)
  return (
    <main>
      <header className="on-dark blueprint">
        <div className="wrap grid items-center gap-14 pb-16 pt-14 md:pb-20 md:pt-16 lg:grid-cols-[1fr_1.15fr]">
          <div className="w-full max-w-[460px] justify-self-center rounded-[32px] border border-[var(--color-line-on-dark)] bg-white/[.07] p-3 lg:justify-self-start">
            <div className="relative flex aspect-square flex-col justify-between overflow-hidden rounded-[20px] bg-[var(--color-accent)] p-7 text-[var(--color-primary-deep)] md:p-8">
              <svg viewBox="0 0 200 200" aria-hidden="true" className="absolute -bottom-16 -right-16 size-80 opacity-25">
                {[30, 55, 80].map((r) => <circle key={r} cx="100" cy="100" r={r} fill="none" stroke="currentColor" strokeWidth="3" />)}
              </svg>
              <span className="font-mono text-[13px] font-semibold tracking-[.1em]">EP. 01—{String(episodes.length).padStart(2, '0')}</span>
              <p className="font-heading text-5xl font-extrabold leading-[.92] md:text-[64px]">The<br />Growth<br /><span className="italic">Podcast.</span></p>
              <span className="font-mono text-[13px]">with Kingsley Ihemelandu</span>
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <p className="eyebrow">Podcast · learning out loud</p>
            <h1 className="h-xl" style={{ fontSize: 'clamp(2.75rem, 5.6vw, 5rem)' }}>
              Real talk about tech, faith and <span className="italic text-[var(--color-accent)]">becoming.</span>
            </h1>
            <NowPlaying episode={latest} href={spotify} />
            <div className="flex flex-wrap gap-2.5">
              {platforms.map((p, i) => (
                <a key={p.label} href={p.href} target="_blank" rel="noopener noreferrer" className={i === 0 ? 'btn btn-gold' : 'btn btn-ghost'}>
                  Listen on {p.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </header>

      <section aria-label="Topics" className="flex flex-col gap-3 border-b border-[var(--color-line)] bg-[var(--color-accent-soft)] py-7">
        {[topics.slice(0, half), topics.slice(half)].map((row, r) => (
          <div key={r} className="marquee">
            <ul className={`marquee-track gap-2.5 ${r ? 'reverse' : ''}`}>
              {[...row, ...row].map((t, i) => <li key={i} aria-hidden={i >= row.length} className="chip cursor-default">{t}</li>)}
            </ul>
          </div>
        ))}
      </section>

      <section className="py-20 md:py-28">
        <div className="wrap grid items-start gap-14 lg:grid-cols-[1fr_1.4fr]">
          <div className="flex flex-col gap-4 lg:sticky lg:top-28">
            <p className="eyebrow">About the show</p>
            <h2 className="h-lg">Learning out loud.</h2>
            <p className="text-[17px] text-[var(--color-text-muted)]">
              The lessons, the struggles, the breakthroughs, the questions that keep you up at night. Every episode is an honest
              conversation about what it means to grow: as an engineer, an entrepreneur, a person of faith, a human being.
            </p>
            <p className="font-heading text-[22px] font-semibold">If you are building something, a career, a product, a life, this show is for you.</p>
          </div>
          <EpisodePicker episodes={episodes} href={spotify} />
        </div>
      </section>

      <section className="bg-[var(--color-surface)] py-20 md:py-24">
        <div className="wrap flex flex-wrap items-end justify-between gap-8">
          <div className="flex max-w-xl flex-col gap-4">
            <p className="eyebrow">Be a guest</p>
            <h2 className="h-lg">Got a story worth telling?</h2>
            <p className="text-[var(--color-text-muted)]">I am always looking for honest voices to bring on the show. Pitch a conversation in two lines.</p>
          </div>
          <Link href="/contact?topic=podcast" className="btn btn-navy">Pitch an episode</Link>
        </div>
      </section>
    </main>
  )
}
