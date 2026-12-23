'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { EMAIL } from '@/constants'
import projects from '@/data/projects.json'
import experience from '@/data/experience.json'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Work', href: '/projects' },
  { label: 'Experience', href: '/experience' },
  { label: 'Kaizen', href: '/kaizen' },
  { label: 'Podcast', href: '/podcast' },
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

export default function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))

  return (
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
        </div>

        <Link href="/contact" className="btn btn-gold hidden min-h-11 lg:inline-flex">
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

      {open && (
        <div className="on-dark blueprint fixed inset-x-0 bottom-0 top-16 flex flex-col overflow-y-auto px-5 pb-6 lg:hidden">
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
    </header>
  )
}
