import type { ReactNode } from 'react'

export default function PageHeader({
  eyebrow,
  title,
  accent,
  lede,
  aside,
  children,
}: {
  eyebrow: string
  title: ReactNode
  accent?: ReactNode
  lede?: ReactNode
  aside?: ReactNode
  children?: ReactNode
}) {
  return (
    <header className="on-dark blueprint">
      <div className="wrap flex flex-col gap-10 pb-16 pt-14 md:pb-20 md:pt-20">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="flex max-w-3xl flex-col gap-5">
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="h-xl" style={{ fontSize: 'clamp(3rem, 6.4vw, 5.75rem)' }}>
              {title} {accent && <span className="italic text-[var(--color-accent)]">{accent}</span>}
            </h1>
            {lede && <p className="max-w-[56ch] text-lg leading-relaxed opacity-75">{lede}</p>}
          </div>
          {aside}
        </div>
        {children}
      </div>
    </header>
  )
}
