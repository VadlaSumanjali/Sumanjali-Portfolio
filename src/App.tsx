import { AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { lazy, Suspense, useCallback, useEffect, useRef } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { CustomCursor } from './components/animations/CustomCursor'
import { ScrollProgress } from './components/animations/ScrollProgress'
import { Footer } from './components/Footer/Footer'
import { Navbar } from './components/Navbar/Navbar'
import { useReducedMotion } from './hooks/useReducedMotion'
import { HomePage } from './pages/Home/HomePage'

gsap.registerPlugin(ScrollTrigger)

const ProjectDetailsPage = lazy(() =>
  import('./pages/ProjectDetails/ProjectDetailsPage').then((mod) => ({
    default: mod.ProjectDetailsPage,
  }))
)

function PortfolioShell() {
  const lenisRef = useRef<Lenis | null>(null)
  const prefersReduced = useReducedMotion()
  const location = useLocation()

  useEffect(() => {
    if (prefersReduced) {
      lenisRef.current = null
      return
    }

    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)

    const rafCallback = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(rafCallback)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(rafCallback)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [prefersReduced])

  const scrollToSection = useCallback(
    (sectionId: string) => {
      const target = document.getElementById(sectionId)
      if (!target) return

      if (lenisRef.current && !prefersReduced) {
        lenisRef.current.scrollTo(target, { offset: -64 })
      } else {
        target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' })
      }
    },
    [prefersReduced]
  )

  const scrollToTop = useCallback(() => {
    if (lenisRef.current && !prefersReduced) {
      lenisRef.current.scrollTo(0)
    } else {
      window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' })
    }
  }, [prefersReduced])

  return (
    <div className="relative min-h-screen bg-white text-[#111827]">
      <ScrollProgress />
      <CustomCursor />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar onNavigateSection={scrollToSection} onScrollTop={scrollToTop} />

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={<HomePage onNavigateSection={scrollToSection} />}
          />
          <Route
            path="/projects/:slug"
            element={
              <Suspense
                fallback={
                  <div className="flex min-h-[70vh] items-center justify-center bg-white pt-24 font-mono-tech text-xs uppercase tracking-widest text-[#64748B]">
                    Loading Case Study...
                  </div>
                }
              >
                <ProjectDetailsPage />
              </Suspense>
            }
          />
          <Route
            path="*"
            element={<HomePage onNavigateSection={scrollToSection} />}
          />
        </Routes>
      </AnimatePresence>

      <Footer onBackToTop={scrollToTop} />
    </div>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <PortfolioShell />
    </BrowserRouter>
  )
}

export default App
