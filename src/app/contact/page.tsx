import { Suspense } from 'react'
import { ArrowUpRight } from 'lucide-react'
import ContactForm from '@/components/contact/contact-form'
import { CopyEmail } from '@/components/layout/footer'
import { SITE_URL, SOCIAL_LINKS } from '@/constants'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact | kingsleydaprime',
  description: 'Get in touch with Kingsley Ihemelandu — open to hiring, collaboration, or just a conversation worth having.',
  openGraph: {
    title: 'Contact | kingsleydaprime',
    description: 'Get in touch with Kingsley Ihemelandu — open to hiring, collaboration, or just a conversation worth having.',
    url: `${SITE_URL}/contact`,
    images: [{ url: '/og-image.webp', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact | kingsleydaprime',
    description: 'Get in touch with Kingsley Ihemelandu.',
    images: ['/og-image.webp'],
  },
}

const socials = [
  { name: 'GitHub', handle: '@kingsleydaprime', href: SOCIAL_LINKS.github },
  { name: 'LinkedIn', handle: 'in/kingsleydaprime', href: SOCIAL_LINKS.linkedin },
  { name: 'X', handle: '@kingsleydaprime', href: SOCIAL_LINKS.twitter },
  { name: 'Instagram', handle: '@kingsleydaprime', href: SOCIAL_LINKS.instagram },
  { name: 'Medium', handle: '@kingsleydaprime', href: SOCIAL_LINKS.medium },
  { name: 'Linktree', handle: 'linktr.ee/kingsleydaprime', href: SOCIAL_LINKS.linktree },
]

export default function ContactPage() {
  return (
    <main className="on-dark blueprint">
      <div className="wrap grid items-start gap-14 pb-20 pt-14 md:pb-24 md:pt-20 lg:grid-cols-[1fr_1.05fr]">
        <div className="flex flex-col gap-6">
          <p className="eyebrow">Contact · Lagos, WAT (UTC+1)</p>
          <h1 className="h-xl">Let&apos;s <span className="italic text-[var(--color-accent)]">talk.</span></h1>
          <p className="max-w-[48ch] text-lg opacity-75">
            Hiring, collaborating, a podcast idea, or just a conversation worth having. I respond to every message.
          </p>
          <CopyEmail />
          <ul className="grid overflow-hidden rounded-[20px] border border-[var(--color-line-on-dark)] sm:grid-cols-2">
            {socials.map((s) => (
              <li key={s.name} className="border-b border-[var(--color-line-on-dark)] sm:odd:border-r">
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between px-[18px] py-4 transition-colors hover:bg-white/[.06]">
                  <span>
                    <span className="block font-semibold">{s.name}</span>
                    <span className="block font-mono text-xs opacity-60">{s.handle}</span>
                  </span>
                  <ArrowUpRight size={20} strokeWidth={1.75} className="opacity-70" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <Suspense fallback={<div className="h-[560px] rounded-[28px] bg-[var(--color-card)]" />}>
          <ContactForm />
        </Suspense>
      </div>
    </main>
  )
}
