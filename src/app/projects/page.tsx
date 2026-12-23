import ProjectsClient from '@/components/projects/projects-client'
import PageHeader from '@/components/ui/page-header'
import { SITE_URL } from '@/constants'
import { isDownload } from '@/lib/format'
import projects from '@/data/projects.json'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'A full portfolio of projects by Kingsley Ihemelandu — spanning backend systems, frontend interfaces, robotics, AI, and more.',
  openGraph: {
    title: 'Projects | kingsleydaprime',
    description:
      'A full portfolio of projects by Kingsley Ihemelandu — spanning backend systems, frontend interfaces, robotics, AI, and more.',
    url: `${SITE_URL}/projects`,
    // TODO: Implement OG Image
    images: [{ url: '/og-image.webp', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Projects | kingsleydaprime',
    description: 'A full portfolio of projects by Kingsley Ihemelandu.',
    images: ['/og-image.webp'],
  },
}

export default function ProjectsPage() {
  const live = projects.filter((p) => p.liveUrl && !isDownload(p.liveUrl)).length
  const libs = projects.filter((p) => p.type.includes('Library')).length
  return (
    <main>
      <PageHeader
        eyebrow="Portfolio · parts catalogue"
        title="Things I've"
        accent="built."
        lede={`Backend systems, interfaces, robots, libraries and data pipelines. ${projects.length} parts, each with a number.`}
        aside={
          <dl className="grid grid-cols-3 gap-7">
            {[
              [projects.length, 'Projects'],
              [live, 'Live demos'],
              [libs, 'Open-source libs'],
            ].map(([v, l]) => (
              <div key={l} className="flex flex-col-reverse">
                <dt className="anno">{l}</dt>
                <dd className="font-heading text-4xl font-bold">{v}</dd>
              </div>
            ))}
          </dl>
        }
      />
      <ProjectsClient projects={projects} />
    </main>
  )
}
