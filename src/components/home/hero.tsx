import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Download } from 'lucide-react'
import projects from '@/data/projects.json'
import experience from '@/data/experience.json'

const ledger = [
  { value: String(experience.length), label: 'Roles shipped in' },
  { value: String(projects.length), label: 'Projects built' },
  { value: '5.8M', label: 'Rows per pipeline run' },
  { value: '3.81', suffix: '/5', label: 'CGPA · UNILAG' },
]

const stack = ['Go', 'TypeScript', 'NestJS', 'PostgreSQL', 'Redis', 'Docker', 'ROS', 'ESP32', 'Next.js', 'React Native', 'AWS', 'RabbitMQ']

function Callout({ title, meta, line, className }: { title: string; meta: string; line: number; className: string }) {
  const bar = (
    <svg width={line} height="2" aria-hidden="true" className={className.includes('right') ? 'hidden min-[1500px]:block' : 'hidden xl:block'}>
      <line x1="0" y1="1" x2={line} y2="1" stroke="var(--color-accent)" strokeWidth="2" className="trace" />
    </svg>
  )
  return (
    <div className={`absolute hidden items-center gap-2.5 md:flex ${className}`}>
      {className.includes('right') ? bar : null}
      <span className="rounded-[10px] border border-[var(--color-line-on-dark)] bg-[var(--color-primary-lift)] px-3 py-2 text-[13px] leading-tight">
        {title}
        <br />
        <span className="font-mono text-[11px] uppercase opacity-70">{meta}</span>
      </span>
      {className.includes('right') ? null : bar}
    </div>
  )
}

export default function Hero() {
  return (
    <section className="on-dark blueprint relative overflow-hidden">
      <div className="wrap grid items-center gap-14 pb-16 pt-12 md:pb-20 md:pt-16 lg:grid-cols-[1.1fr_.9fr]">
        <div className="flex flex-col gap-7">
          <p className="eyebrow">Systems engineer &amp; builder · Lagos, Nigeria</p>
          <h1 className="h-xl">
            Kingsley
            <br />
            <span className="italic text-[var(--color-accent)]">Ihemelandu.</span>
          </h1>
          <p className="max-w-[56ch] text-lg leading-relaxed opacity-80 md:text-xl">
            I build backends, robots and products at the edges of fields. Lead engineer at Nextvibe, founder of
            Spectroniq, Year 5 Systems Engineering at UNILAG.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/projects" className="btn btn-gold">
              See the work
              <span className="swap">
                <ArrowRight size={18} strokeWidth={2} className="swap-a" />
                <ArrowUpRight size={18} strokeWidth={2} className="swap-b" />
              </span>
            </Link>
            <a href="/kingsley-ihemelandu-cv.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <Download size={18} strokeWidth={2} /> Download CV
            </a>
          </div>
          <div className="flex items-center gap-3.5 pt-1">
            <span className="flap" aria-label="Status: building">
              {'BUILDING'.split('').map((l, i) => (
                <span key={i} aria-hidden="true">{l}</span>
              ))}
            </span>
            <span className="font-mono text-[13px] opacity-80">a fall detection system</span>
          </div>
        </div>

        <div className="relative w-full max-w-[440px] justify-self-center py-9">
          <span className="anno absolute left-0 top-0">Fig. 01 — K. Ihemelandu</span>
          <span className="anno absolute right-0 top-0 hidden sm:block">Scale 1:1</span>
          <div className="rounded-[28px] border border-[var(--color-line-on-dark)] bg-white/[.08] p-2.5">
            <div className="relative aspect-[4/4.6] overflow-hidden rounded-[18px] bg-[oklch(0.9_0.01_95)]">
              <Image src="/images/kingsley.jpeg" alt="Kingsley Ihemelandu" fill priority sizes="(max-width: 1024px) 90vw, 440px" className="object-cover" />
            </div>
          </div>
          <Callout title="Lead Engineer" meta="Nextvibe · 2025→" line={60} className="-left-[150px] top-[120px]" />
          <Callout title="Founder" meta="Spectroniq Ltd" line={50} className="-right-5 top-[340px] min-[1500px]:-right-[136px] min-[1500px]:top-[250px]" />
          <Callout title="Host" meta="The Growth Podcast" line={40} className="-left-[120px] bottom-[70px]" />
          <div className="absolute -right-3 -top-2 grid size-24 place-items-center rounded-full bg-[var(--color-accent)] text-[oklch(0.2_0.03_70)] md:-right-10 md:size-32">
            <svg viewBox="0 0 128 128" className="badge-spin absolute inset-0 size-full" aria-hidden="true">
              <defs>
                <path id="prime-circle" d="M64,64 m-48,0 a48,48 0 1,1 96,0 a48,48 0 1,1 -96,0" />
              </defs>
              <text fontFamily="var(--font-mono)" fontSize="10.5" letterSpacing="2.4" fill="currentColor">
                <textPath href="#prime-circle">PRIME · ACCOUNTABLE TO GOD &amp; SELF · </textPath>
              </text>
            </svg>
            <span className="font-heading text-[26px] font-extrabold md:text-[34px]" aria-hidden="true">P</span>
          </div>
        </div>
      </div>

      <div className="border-t border-[var(--color-line-on-dark)] bg-[var(--color-primary-deep)]">
        <div className="wrap">
          <dl className="grid grid-cols-2 gap-px bg-[var(--color-line-on-dark)] md:grid-cols-4">
            {ledger.map((item) => (
              <div key={item.label} className="flex flex-col-reverse bg-[var(--color-primary-deep)] px-1 py-5 md:px-6 md:first:pl-0">
                <dt className="anno">{item.label}</dt>
                <dd className="font-heading text-[26px] font-bold md:text-[34px]">
                  {item.value}
                  {item.suffix && <span className="text-lg opacity-60">{item.suffix}</span>}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="border-b border-[var(--color-line)] bg-[var(--color-accent-soft)] py-4 text-[var(--color-primary-deep)]">
        <div className="marquee">
          <div className="marquee-track font-mono text-[15px]" aria-label={`Stack: ${stack.join(', ')}`}>
            {[...stack, ...stack].map((s, i) => (
              <span key={i} className="flex items-center gap-10" aria-hidden={i >= stack.length}>
                {s} <span aria-hidden="true">◆</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
