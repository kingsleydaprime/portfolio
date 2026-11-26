import { Download } from 'lucide-react'
import ExperienceClient, { ExperienceGantt } from '@/components/experience/experience-client'
import PageHeader from '@/components/ui/page-header'
import { SITE_URL } from '@/constants'
import experiences from '@/data/experience.json'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Experience',
  description:
    'Professional experience of Kingsley Ihemelandu — Software Engineer at Nextvibe, Founder of Spectroniq Limited, and more.',
  openGraph: {
    title: 'Experience | kingsleydaprime',
    description:
      'Professional experience of Kingsley Ihemelandu — Software Engineer at Nextvibe, Founder of Spectroniq Limited, and more.',
    url: `${SITE_URL}/experience`,
    // TODO: Implement OG Image
    images: [{ url: '/og-image.webp', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Experience | kingsleydaprime',
    description: 'Professional experience of Kingsley Ihemelandu.',
    images: ['/og-image.webp'],
  },
}

export default function ExperiencePage() {
  const first = Math.min(...experiences.map((e) => Number(e.startDate.slice(0, 4))))
  return (
    <main>
      <PageHeader
        eyebrow={`Experience · ${first} → now`}
        title="Where I've"
        accent="worked."
        aside={
          <a href="/kingsley-ihemelandu-cv.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            <Download size={18} strokeWidth={2} /> Download CV
          </a>
        }
      >
        <ExperienceGantt experiences={experiences} />
      </PageHeader>
      <section className="py-16 md:py-20">
        <div className="wrap">
          <ExperienceClient experiences={experiences} />
        </div>
      </section>
    </main>
  )
}
