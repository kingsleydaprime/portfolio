import Image from 'next/image'
import Link from 'next/link'

const roles = [
  { label: 'Builds', value: 'Backends & robots', color: 'var(--color-primary)' },
  { label: 'Hosts', value: 'The Growth Podcast', color: 'var(--color-accent)' },
  { label: 'Runs', value: 'The Kaizen Project', color: 'var(--color-text)' },
]

export default function AboutSnippet() {
  return (
    <section id="about" className="graph py-20 md:py-28">
      <div className="wrap grid items-center gap-16 lg:grid-cols-[1fr_1.15fr]">
        <div className="relative mx-auto w-full max-w-[420px] pb-8 lg:mx-0">
          <div className="frame -rotate-2">
            <div className="frame-inner relative aspect-[3/4]">
              <Image src="/images/kingsley-about.png" alt="Kingsley standing outdoors" fill sizes="(max-width: 1024px) 90vw, 420px" className="object-cover" />
            </div>
          </div>
          <div className="card absolute -right-2 bottom-0 w-[min(300px,85%)] shadow-[0_20px_40px_-24px_oklch(0.26_0.07_258/.45)] md:-right-16">
            <p className="font-mono text-xs text-[var(--color-text-muted)]">prime · /praɪm/ · noun</p>
            <p className="mt-1.5 font-heading text-[22px] font-bold leading-tight">Divisible only by 1 and itself.</p>
            <p className="mt-2 text-[13px] text-[var(--color-text-muted)]">For me, the 1 is God. That is where kingsleydaprime comes from.</p>
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <p className="eyebrow">About</p>
          <h2 className="h-lg">
            Driven by curiosity.
            <br />
            <span className="italic text-[var(--color-primary)]">Defined by craft.</span>
          </h2>
          <p className="max-w-[54ch] text-lg text-[var(--color-text-muted)]">
            I move from backend systems to robotics pipelines because the most interesting problems live at the edges of
            fields. I founded Spectroniq to create, not just contribute. I am not chasing a career. I am building a body of work.
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {roles.map((r) => (
              <div key={r.label} className="border-t-2 pt-3" style={{ borderColor: r.color }}>
                <p className="anno">{r.label}</p>
                <p className="mt-1 font-semibold">{r.value}</p>
              </div>
            ))}
          </div>
          <div>
            <Link href="/about" className="btn btn-ink">Read the full story</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
