'use client'

import Image from 'next/image'
import { useMemo, useState } from 'react'
import { ArrowUpRight, Code2, Search, X } from 'lucide-react'
import { isDownload } from '@/lib/format'

type Project = {
  id: number
  title: string
  description: string
  type: string[]
  language: string[]
  tools: string[]
  date: string
  image: string
  liveUrl: string
  githubUrl: string
  featured: boolean
}

const FILTERS = ['All', 'Full Stack', 'Backend', 'Frontend', 'Mobile', 'Library', 'Systems', 'Robotics']

/* Designed posters for projects that have no screenshot yet */
const POSTERS: Record<string, string> = {
  Arete: 'RANK  F  E  D  C  B  A  S\n      ▮▮▮▮▮▮▮▮▮▮▮▯▯▯  SSS\nquest.spiritual  ✓\nquest.physical   ✓\nquest.mental     …',
  'BTP (Big Tech Prep)': 'coach> what does the loop\n       visit on pass two?\nyou>   every node left of mid\ncoach> good. and the cost?',
  'Skeleton-Based Fall Detection': 'video → 13 joints → 1 s window\n\nt=2.0s  standing\nt=2.5s  falling   ▮▮▮▮▮▮▯\nt=3.0s  fall detected',
  'HTTP Server from Scratch': '$ curl -i localhost:8080/\nHTTP/1.1 200 OK\nContent-Type: text/plain\n\nhello, prime.',
  'ROS Navigation & Sensor Integration': '/cmd_vel\n  linear.x:  0.20\n  angular.z: -0.35\n/scan  → obstacle ahead',
  'Project Management System': 'TODO      DOING     DONE\n▭ api     ▭ cache   ▭ auth\n▭ docs              ▭ dnd',
  'NodeJS Database Backup Utility': '$ db-backup restore --db postgres\n    --name shop --from shop.dump\nRestoring into postgres database \"shop\"...\nRestore complete',
}

const partNo = (i: number) => `P-${String(i + 1).padStart(2, '0')}`

export default function ProjectsClient({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')

  const numbered = useMemo(() => projects.map((p, i) => ({ ...p, part: partNo(i) })), [projects])
  const spotlight = numbered.find((p) => p.featured && p.image) ?? numbered[0]

  const matchesFilter = (p: Project, f: string) => f === 'All' || p.type.includes(f)
  const counts = Object.fromEntries(FILTERS.map((f) => [f, numbered.filter((p) => matchesFilter(p, f)).length]))

  const list = numbered.filter((p) => {
    if (p.id === spotlight.id && filter === 'All' && !search) return false
    const q = search.trim().toLowerCase()
    const matchesSearch =
      !q || p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.tools.some((t) => t.toLowerCase().includes(q))
    return matchesFilter(p, filter) && matchesSearch
  })

  return (
    <>
      {filter === 'All' && !search && (
        <section className="pt-16 md:pt-20">
          <div className="wrap">
            <article className="grid overflow-hidden rounded-[28px] border border-[var(--color-line)] bg-[var(--color-card)] p-2.5 lg:grid-cols-[1.4fr_1fr]">
              <div className="blueprint relative overflow-hidden rounded-[20px] bg-[var(--color-primary-deep)] px-6 pt-12 md:px-9">
                <span className="anno absolute left-5 top-4 text-[var(--color-accent)]">Spotlight · {spotlight.part}</span>
                <Image src={spotlight.image} alt={`${spotlight.title} screenshot`} width={1280} height={640} className="w-full rounded-t-[10px] shadow-[0_-10px_40px_-10px_oklch(0_0_0/.5)]" />
              </div>
              <div className="flex flex-col justify-center gap-4 p-6 md:p-8">
                <div className="flex gap-1.5">{spotlight.type.map((t) => <span key={t} className="tag">{t}</span>)}<span className="tag">{spotlight.date}</span></div>
                <h2 className="h-lg" style={{ fontSize: 'clamp(2rem, 3.4vw, 2.75rem)' }}>{spotlight.title}</h2>
                <p className="text-[var(--color-text-muted)]">{spotlight.description}</p>
                <ul className="flex flex-wrap gap-1.5">{spotlight.tools.map((t) => <li key={t} className="tag">{t}</li>)}</ul>
                <div className="flex flex-wrap gap-2.5">
                  {spotlight.liveUrl && (
                    <a href={spotlight.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-gold">{isDownload(spotlight.liveUrl) ? 'Download APK' : 'Open live demo'} <ArrowUpRight size={18} strokeWidth={2} /></a>
                  )}
                  {spotlight.githubUrl && (
                    <a href={spotlight.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><Code2 size={18} strokeWidth={2} /> Source</a>
                  )}
                </div>
              </div>
            </article>
          </div>
        </section>
      )}

      <section className="pb-24 pt-12 md:pb-28">
        <div className="wrap flex flex-col gap-7">
          <div className="sticky top-16 z-20 -mx-1 flex flex-wrap items-center justify-between gap-4 bg-[var(--color-background)]/90 px-1 py-3 backdrop-blur md:top-[72px]">
            <div className="carousel-fade -mr-5 min-w-0 flex-1 sm:mr-0 sm:flex-none sm:[mask:none]">
              <div role="group" aria-label="Filter projects" className="flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
                {FILTERS.filter((f) => counts[f] > 0).map((f) => (
                  <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)} className="chip flex-none">
                    {f} <span className="n">{counts[f]}</span>
                  </button>
                ))}
              </div>
            </div>
            <label className="flex h-11 w-full items-center gap-2.5 rounded-xl border border-[var(--color-line-strong)] bg-[var(--color-card)] px-3.5 sm:w-auto sm:min-w-[260px]">
              <Search size={18} strokeWidth={1.75} className="text-[var(--color-text-muted)]" />
              <span className="sr-only">Search projects</span>
              <input value={search} onChange={(e) => setSearch(e.target.value)} type="search" placeholder="Search by name or stack" className="flex-1 bg-transparent text-[15px] outline-none" />
              {search && (
                <button type="button" aria-label="Clear search" onClick={() => setSearch('')}><X size={16} strokeWidth={2} /></button>
              )}
            </label>
          </div>

          <p className="font-mono text-[13px] uppercase text-[var(--color-text-muted)]" aria-live="polite">
            Showing {list.length + (filter === 'All' && !search ? 1 : 0)} of {projects.length}
          </p>

          {list.length === 0 ? (
            <div className="rounded-3xl border-2 border-dashed border-[var(--color-line-strong)] p-12 text-center">
              <p className="font-heading text-2xl font-bold">No part matches that.</p>
              <button type="button" onClick={() => { setSearch(''); setFilter('All') }} className="btn btn-ghost mt-4">Reset filters</button>
            </div>
          ) : (
            <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {list.map((p) => (
                <li key={p.id} className="flex flex-col rounded-3xl border border-[var(--color-line)] bg-[var(--color-card)] p-2 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_24px_40px_-28px_oklch(0.26_0.07_258/.55)]">
                  <div className={`relative h-[200px] overflow-hidden rounded-2xl ${p.image ? 'bg-[var(--color-surface)]' : 'blueprint bg-[var(--color-primary-deep)]'}`}>
                    {p.image ? (
                      <Image src={p.image} alt={`${p.title} screenshot`} fill sizes="(max-width: 768px) 95vw, 400px" className="object-cover object-top" />
                    ) : (
                      <pre aria-hidden="true" className="absolute inset-0 m-0 flex items-center whitespace-pre-wrap p-5 font-mono text-[13px] leading-[1.7] text-[oklch(0.95_0.01_95)]">
                        {POSTERS[p.title] ?? p.tools.join('  ·  ')}
                      </pre>
                    )}
                    <span className="absolute left-3 top-3 rounded-md bg-[oklch(0.26_0.07_258/.85)] px-2 py-1 font-mono text-[11px] text-[var(--color-accent)]">{p.part}</span>
                  </div>
                  <div className="flex flex-1 flex-col gap-2.5 px-3 pb-3 pt-4">
                    <div className="flex justify-between gap-2"><span className="anno">{p.type.join(' · ')}</span><span className="font-mono text-xs text-[var(--color-text-muted)]">{p.date}</span></div>
                    <h3 className="font-heading text-[23px] font-bold leading-tight">{p.title}</h3>
                    <p className="flex-1 text-[14.5px] leading-relaxed text-[var(--color-text-muted)]">{p.description}</p>
                    <ul className="flex flex-wrap gap-1.5">{p.tools.slice(0, 5).map((t) => <li key={t} className="tag">{t}</li>)}</ul>
                    {(p.liveUrl || p.githubUrl) && (
                      <div className="flex gap-4 border-t border-[var(--color-line)] pt-3 text-sm font-semibold">
                        {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[var(--color-primary)] hover:underline">{isDownload(p.liveUrl) ? 'Download APK' : 'Live demo'} <ArrowUpRight size={16} strokeWidth={2} /></a>}
                        {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[var(--color-text-muted)] hover:underline">Source <Code2 size={16} strokeWidth={2} /></a>}
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  )
}
