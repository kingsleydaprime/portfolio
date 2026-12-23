'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import { EMAIL } from '@/constants'
import projects from '@/data/projects.json'
import experience from '@/data/experience.json'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Work', href: '/projects' },
  { label: 'Experience', href: '/experience' },
  { label: 'Volunteering', href: '/volunteering' },
]

const moreLinks = [
  { label: 'Kaizen', href: '/kaizen', meta: 'Growth group' },
  { label: 'Podcast', href: '/podcast', meta: 'The Growth Podcast' },
  { label: 'Education', href: '/education', meta: 'UNILAG' },
]

const menuLinks = [
  { label: 'Home', href: '/', meta: '' },
  { label: 'About', href: '/about', meta: 'Story' },
  { label: 'Work', href: '/projects', meta: String(projects.length) },
  { label: 'Experience', href: '/experience', meta: String(experience.length) },
  { label: 'Education', href: '/education', meta: 'UNILAG' },
  { label: 'Volunteering', href: '/volunteering', meta: '' },
  { label: 'Kaizen', href: '/kaizen', meta: '改善' },
  { label: 'Podcast', href: '/podcast', meta: '' },
  { label: 'Contact', href: '/contact', meta: '' },
]

function MoreMenu({ isActive }: { isActive: (href: string) => boolean }) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const current = moreLinks.some((l) => isActive(l.href))

  useEffect(() => {
    if (!open) return
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      trigger.current?.focus()
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div
      ref={root}
      className="relative"
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
    >
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls="more-menu"
        onClick={() => setOpen(!open)}
        className={`flex items-center gap-1 rounded-full px-3.5 py-2 text-sm transition-colors ${
          current ? 'bg-[oklch(0.97_0.01_95)] text-[var(--color-primary-deep)]' : open ? 'bg-white/10 text-white' : 'text-white/75 hover:text-white'
        }`}
      >
        More
        <ChevronDown size={15} strokeWidth={2} aria-hidden="true" className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <ul id="more-menu" className="absolute right-0 top-[calc(100%+14px)] w-64 rounded-2xl border border-[var(--color-line-on-dark)] bg-[var(--color-primary-deep)] p-2 shadow-[0_24px_40px_-20px_oklch(0.15_0.05_258/.8)]">
          {moreLinks.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(l.href) ? 'page' : undefined}
                className={`block rounded-xl px-3.5 py-2.5 transition-colors hover:bg-white/10 ${isActive(l.href) ? 'text-[var(--color-accent)]' : 'text-white'}`}
              >
                <span className="block text-[15px] font-semibold">{l.label}</span>
                <span className="block text-[13px] text-white/65">{l.meta}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))

  return (
    <>
      <header className="on-dark sticky top-0 z-50 border-b border-[var(--color-line-on-dark)] bg-[var(--color-primary)]/95 backdrop-blur">
        <nav aria-label="Main" className="mx-auto flex h-16 max-w-[80rem] items-center justify-between gap-6 px-5 md:h-[72px] md:px-10">
          <Link href="/" className="font-heading text-xl font-bold tracking-tight md:text-[22px]">
            kingsleydaprime<span className="text-[var(--color-accent)]">.</span>
          </Link>

          <div className="hidden items-center gap-1 rounded-full border border-[var(--color-line-on-dark)] bg-white/5 p-[5px] lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? 'page' : undefined}
                className={`rounded-full px-3.5 py-2 text-sm transition-colors ${
                  isActive(link.href)
                    ? 'bg-[oklch(0.97_0.01_95)] text-[var(--color-primary-deep)]'
                    : 'text-white/75 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <MoreMenu isActive={isActive} />
          </div>

          <Link href="/contact" className="btn btn-gold hidden min-h-11 whitespace-nowrap lg:inline-flex">
            Let&apos;s talk <ArrowUpRight size={18} strokeWidth={2} />
          </Link>

          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className={`grid size-11 place-items-center rounded-xl border lg:hidden ${
              open ? 'border-transparent bg-[var(--color-accent)] text-[oklch(0.2_0.03_70)]' : 'border-[var(--color-line-on-dark)]'
            }`}
          >
            <span className="swap">
              {open ? <X size={20} strokeWidth={1.75} /> : <Menu size={20} strokeWidth={1.75} />}
            </span>
          </button>
        </nav>
      </header>

      {/* Outside the header: its backdrop-blur would make this fixed panel size to the header, not the screen */}
      {open && (
        <div className="on-dark blueprint fixed inset-x-0 bottom-0 top-16 z-50 flex flex-col overflow-y-auto px-5 pb-6 md:top-[72px] lg:hidden">
          <ul className="mt-4 flex flex-1 flex-col">
            {menuLinks.map((link, i) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                  className="flex items-baseline gap-3.5 border-b border-[var(--color-line-on-dark)] py-3"
                >
                  <span className="w-6 font-mono text-xs text-[var(--color-accent)]">{String(i + 1).padStart(2, '0')}</span>
                  <span className={`flex-1 font-heading text-[30px] font-bold leading-tight ${isActive(link.href) ? 'italic text-[var(--color-accent)]' : ''}`}>
                    {link.label}
                  </span>
                  <span className="font-mono text-[11px] uppercase opacity-60">{link.meta}</span>
                </Link>
              </li>
            ))}
          </ul>
          <a href={`mailto:${EMAIL}`} className="btn btn-gold mt-6">{EMAIL}</a>
        </div>
      )}
    </>
  )
}
