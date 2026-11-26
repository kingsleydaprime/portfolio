import AboutSnippet from '@/components/home/about-snippet'
import ExperiencePreview from '@/components/home/experience-preview'
import Hero from '@/components/home/hero'
import Others from '@/components/home/others'
import ProjectsPreview from '@/components/home/projects-preview'
import Services from '@/components/home/services'
import Testimonials from '@/components/home/testimonials'

export default function Home() {
  return (
    <main>
      <Hero />
      <AboutSnippet />
      <ProjectsPreview />
      <ExperiencePreview />
      <Services />
      <Others />
      <Testimonials />
    </main>
  )
}
