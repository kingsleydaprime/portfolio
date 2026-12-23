import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import projects from '@/data/projects.json'

const find = (title: string) => projects.find((p) => p.title.startsWith(title))!

export default function ProjectsPreview() {
  const socio = find('SocioBoom')
  const paddie = find('MyPaddie')
  const btp = find('BTP')
  const healer = find('json-healer')
  const pipeline = find('High-Volume')

  return (
    <section id="projects" className="bg-[var(--color-surface)] py-20 md:py-28">
      <div className="wrap flex flex-col gap-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-3.5">
            <p className="eyebrow">Selected work · 05 of {projects.length}</p>
            <h2 className="h-lg">Things I&apos;ve built.</h2>
          </div>
          <Link href="/projects" className="btn btn-ghost">Browse all {projects.length} projects</Link>
        </div>

        <div className="grid gap-4 lg:grid-cols-6">
          {/* SocioBoom */}
          <a href={socio.liveUrl} target="_blank" rel="noopener noreferrer" className="group flex flex-col rounded-3xl border border-[var(--color-line)] bg-[var(--color-card)] p-2.5 lg:col-span-4">
            <div className="blueprint h-56 overflow-hidden rounded-2xl bg-[var(--color-primary-deep)] px-5 pt-5 sm:h-[300px] sm:px-7 sm:pt-7">
              <Image src={socio.image} alt="SocioBoom dashboard" width={1280} height={640} className="w-full rounded-t-[10px] shadow-[0_-10px_40px_-10px_oklch(0_0_0/.5)] transition-transform duration-500 group-hover:-translate-y-1.5" />
            </div>
            <div className="flex items-start justify-between gap-4 px-3.5 pb-2.5 pt-5">
              <div>
                <p className="anno">P-01 · Full stack · {socio.date}</p>
                <h3 className="h-md mt-1.5">{socio.title}</h3>
                <p className="mt-1.5 max-w-[52ch] text-[15px] text-[var(--color-text-muted)]">
                  Social growth and scheduling on a shared content calendar, with three AI growth tools.
                </p>
              </div>
              <span className="btn btn-gold min-h-10 flex-none px-3.5 text-sm">Live demo <ArrowUpRight size={16} strokeWidth={2} /></span>
            </div>
          </a>

          {/* MyPaddie */}
          <a href={paddie.liveUrl} target="_blank" rel="noopener noreferrer" className="on-dark blueprint flex flex-col justify-between gap-5 rounded-3xl p-7 lg:col-span-2">
            <p className="anno">P-02 · Full stack · {paddie.date}</p>
            <ol className="flex flex-col gap-2 font-mono text-[13px]" aria-label="Example of today's three tasks">
              {['Finish the assignment', 'Call Mum', 'Gym, 6pm'].map((task, i) => (
                <li key={task} className={`flex items-center gap-3 rounded-lg px-3.5 py-2.5 ${i === 0 ? 'bg-[var(--color-accent)] font-semibold text-[oklch(0.2_0.03_70)]' : 'border border-[var(--color-line-on-dark)]'}`}>
                  <span className="opacity-60">{i + 1}</span>{task}
                </li>
              ))}
            </ol>
            <div>
              <h3 className="h-md">{paddie.title}</h3>
              <p className="mt-1.5 text-sm opacity-80">The 3 things that matter right now, through Claude, ChatGPT or your phone.</p>
              <span className="mt-3.5 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-accent)]">Live demo <ArrowUpRight size={16} strokeWidth={2} /></span>
            </div>
          </a>

          {/* BTP */}
          <a href={btp.githubUrl} target="_blank" rel="noopener noreferrer" className="flex flex-col gap-4 rounded-3xl bg-[var(--color-text)] p-7 text-[oklch(0.95_0.01_95)] lg:col-span-2">
            <p className="anno text-[var(--color-accent)]">P-03 · Open source · {btp.date}</p>
            <p className="rounded-xl border border-white/10 bg-white/[.06] p-3.5 font-mono text-[13px] leading-[1.7]">
              <span className="opacity-50">coach&gt;</span> What does the inner loop visit on its second pass?
              <br />
              <span className="text-[var(--color-accent)]">you&gt;</span> Every node left of mid…
              <br />
              <span className="opacity-50">coach&gt;</span> Good. And its cost?
            </p>
            <div>
              <h3 className="h-md">BTP · Big Tech Prep</h3>
              <p className="mt-1.5 text-sm opacity-75">Socratic AI coach, semantic job matching, live mock interviews.</p>
            </div>
          </a>

          {/* json-healer */}
          <a href={healer.githubUrl} target="_blank" rel="noopener noreferrer" className="flex flex-col gap-4 rounded-3xl border border-[var(--color-line)] bg-[var(--color-card)] p-7 lg:col-span-2">
            <p className="anno">P-04 · Library · {healer.date}</p>
            <div className="font-mono text-[13px] leading-relaxed">
              <p className="text-[oklch(0.5_0.15_30)] line-through">```json {'{"a": 1,}'}</p>
              <p className="font-semibold text-[var(--color-primary)]">{'{ "a": 1 }'}</p>
            </div>
            <div>
              <h3 className="h-md">{healer.title}</h3>
              <p className="mt-1.5 text-sm text-[var(--color-text-muted)]">Repairs malformed LLM JSON. Zero dependencies.</p>
            </div>
          </a>

          {/* Pipeline */}
          <a href={pipeline.githubUrl} target="_blank" rel="noopener noreferrer" className="flex flex-col gap-3.5 rounded-3xl border border-[var(--color-line)] bg-[var(--color-accent-soft)] p-7 lg:col-span-2">
            <p className="anno">P-05 · Data engineering · {pipeline.date}</p>
            <p className="font-heading text-[56px] font-extrabold leading-none text-[var(--color-primary-deep)]">5.8M</p>
            <div className="flex gap-1" aria-hidden="true">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <i key={i} className="h-6 flex-1 rounded-[5px]" style={{ background: i === 5 ? 'var(--color-accent)' : 'var(--color-primary)' }} />
              ))}
            </div>
            <div>
              <h3 className="h-md">{pipeline.title}</h3>
              <p className="mt-1.5 text-sm text-[var(--color-text-muted)]">CSV in, RabbitMQ to 6 consumers, batch inserts into MySQL.</p>
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}
