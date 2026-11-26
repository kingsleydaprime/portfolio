'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { EMAIL, SOCIAL_LINKS } from '@/constants'

const socials = [
  { label: 'GitHub', href: SOCIAL_LINKS.github },
  { label: 'LinkedIn', href: SOCIAL_LINKS.linkedin },
  { label: 'X', href: SOCIAL_LINKS.twitter },
  { label: 'Instagram', href: SOCIAL_LINKS.instagram },
  { label: 'Medium', href: SOCIAL_LINKS.medium },
  { label: 'Dev.to', href: 'https://dev.to/kingsleydaprime' },
]

export function CopyEmail({ compact = false }: { compact?: boolean }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }
  return (
    <div className="flex items-center gap-2 rounded-[20px] border border-[var(--color-line-on-dark)] bg-white/[.07] p-2">
      <a href={`mailto:${EMAIL}`} className="min-w-0 flex-1 truncate px-2 font-mono text-[13px] hover:underline sm:px-3 sm:text-[15px]">
        {EMAIL}
      </a>
      <button type="button" onClick={copy} className="btn btn-gold rounded-xl" aria-live="polite">
        <span className="swap">
          <Copy size={18} strokeWidth={2} className={copied ? 'opacity-0 blur-[4px]' : ''} />
          <Check size={18} strokeWidth={2} className={copied ? '' : 'opacity-0 blur-[4px]'} />
        </span>
        {compact ? null : <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy email'}</span>}
        <span className="sr-only sm:hidden">{copied ? 'Copied' : 'Copy email'}</span>
      </button>
    </div>
  )
}

export default function Footer() {
  const pathname = usePathname()
  const showCta = pathname !== '/contact'

  return (
    <footer className="on-dark blueprint mt-auto">
      <div className="wrap flex flex-col gap-14 pb-9 pt-20 md:pt-28">
        {showCta && (
          <div className="grid items-end gap-10 md:grid-cols-[1.4fr_1fr]">
            <div className="flex flex-col gap-5">
              <p className="eyebrow">Get in touch</p>
              <h2 className="h-xl" style={{ fontSize: 'clamp(2.75rem, 6vw, 5.25rem)' }}>
                Have something in mind?
                <br />
                <span className="italic text-[var(--color-accent)]">Let&apos;s build it.</span>
              </h2>
            </div>
            <div className="flex flex-col gap-3.5">
              <CopyEmail />
              <p className="text-[15px] opacity-75">
                Hiring, collaborating, or a conversation worth having. I respond to every message.{' '}
                <Link href="/contact" className="underline underline-offset-4">Use the form</Link>
              </p>
            </div>
          </div>
        )}
        <div className="h-px bg-[var(--color-line-on-dark)]" />
        <div className="flex flex-wrap items-center justify-between gap-6 text-sm">
          <Link href="/" className="font-heading text-[22px] font-bold">
            kingsleydaprime<span className="text-[var(--color-accent)]">.</span>
          </Link>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 opacity-85">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--color-accent)]">{s.label}</a>
              </li>
            ))}
          </ul>
          <span className="font-mono text-xs opacity-60">© {new Date().getFullYear()} Kingsley Ihemelandu · Lagos</span>
        </div>
      </div>
    </footer>
  )
}
