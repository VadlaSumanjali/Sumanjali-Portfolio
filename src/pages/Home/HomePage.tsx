import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { About } from '../../components/About/About'
import { PageTransition } from '../../components/animations/PageTransition'
import { Contact } from '../../components/Contact/Contact'
import { Experience } from '../../components/Experience/Experience'
import { Hero } from '../../components/Hero/Hero'
import { Projects } from '../../components/Projects/Projects'
import { Skills } from '../../components/Skills/Skills'

interface HomePageProps {
  onNavigateSection: (sectionId: string) => void
}

export function HomePage({ onNavigateSection }: HomePageProps) {
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const state = location.state as { scrollTo?: string } | null
    if (state?.scrollTo) {
      const target = state.scrollTo
      const timer = window.setTimeout(() => {
        if (target === 'home') {
          window.scrollTo({ top: 0, behavior: 'auto' })
        } else {
          onNavigateSection(target)
        }
        navigate(location.pathname, { replace: true, state: null })
      }, 80)
      return () => window.clearTimeout(timer)
    }
  }, [location.pathname, location.state, navigate, onNavigateSection])

  return (
    <PageTransition>
      <main id="main-content">
        <Hero
          onExploreWork={() => onNavigateSection('projects')}
          onContactMe={() => onNavigateSection('contact')}
        />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
    </PageTransition>
  )
}
