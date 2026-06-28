import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Skills } from '@/components/skills'
import { Projects } from '@/components/projects'
import { Education } from '@/components/education'
import { GithubSection } from '@/components/github-section'
import { Certifications } from '@/components/certifications'
import { Contact } from '@/components/contact'

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Certifications />
      <GithubSection />
      <Contact />
    </>
  )
}