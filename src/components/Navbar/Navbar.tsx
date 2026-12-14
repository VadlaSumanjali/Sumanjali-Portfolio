import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ChevronDown, Download, Mail, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { GitHubIcon, LinkedInIcon } from '../../assets/icons/BrandIcons'
import { PROFILE } from '../../data/profile'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { Container } from '../layout/Container'

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Work' },
  { id: 'experience', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
]

interface NavbarProps {
  onNavigateSection: (sectionId: string) => void
  onScrollTop: () => void
}

export function Navbar({ onNavigateSection, onScrollTop }: NavbarProps) {
  const location = useLocation()
  const navigate = useNavigate()
  const prefersReduced = useReducedMotion()
  const [mobileOpenForPath, setMobileOpenForPath] = useState<string | null>(null)

  const mobileOpen = mobileOpenForPath === location.pathname
  const isHome = location.pathname === '/'
  const activeSection = useActiveSection(NAV_ITEMS.map((item) => item.id))

  useEffect(() => {
    if (!mobileOpen) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpenForPath(null)
    }
    window.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const handleLinkClick = (id: string) => {
    setMobileOpenForPath(null)
    if (!isHome) {
      navigate('/', { state: { scrollTo: id } })
      return
    }
    if (id === 'home') {
      onScrollTop()
      return
    }
    onNavigateSection(id)
  }

  return (
    <>
      <motion.header
        initial={prefersReduced ? false : { y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="sticky top-0 z-50 w-full py-3.5 sm:py-4"
      >
        <Container>
          <nav
            aria-label="Primary navigation"
            className="flex items-center justify-between gap-4"
          >
            {/* Brand Wordmark (No Trademark Symbol) */}
            <button
              type="button"
              onClick={() => handleLinkClick('home')}
              aria-label={`${PROFILE.name} — Scroll to top`}
              className="group inline-flex items-baseline rounded-full bg-white/90 px-3 py-1.5 shadow-xs backdrop-blur-sm transition-transform active:scale-98"
            >
              <span className="font-anton text-xl tracking-wide text-[#111827] sm:text-2xl">
                {PROFILE.wordmark}
              </span>
              <span className="font-anton text-xl text-[#2563EB] sm:text-2xl">.</span>
            </button>

            {/* Floating Pill Navigation (Desktop) */}
            <div className="hidden items-center gap-1 rounded-full border border-[#E5E7EB] bg-white/95 p-1.5 shadow-sm backdrop-blur-md lg:flex">
              {NAV_ITEMS.map((item) => {
                const isActive = isHome && activeSection === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleLinkClick(item.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200 ${
                      isActive ? 'text-white' : 'text-[#111827] hover:text-[#2563EB]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="reference-nav-pill"
                        transition={
                          prefersReduced
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 420, damping: 34 }
                        }
                        className="absolute inset-0 rounded-full bg-[#2563EB]"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                )
              })}
            </div>

            {/* Mobile Menu Pill Trigger */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                type="button"
                aria-expanded={mobileOpen}
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                onClick={() => setMobileOpenForPath(mobileOpen ? null : location.pathname)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-white/95 px-4 py-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#111827] shadow-xs backdrop-blur-sm transition-colors hover:border-[#2563EB]"
              >
                <span>{mobileOpen ? 'Close' : 'Menu'}</span>
                {mobileOpen ? (
                  <X className="h-3.5 w-3.5 text-[#2563EB]" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5 text-[#2563EB]" />
                )}
              </button>
            </div>
          </nav>
        </Container>
      </motion.header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-white px-6 pb-8 pt-6 lg:hidden"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-4">
                <span className="font-anton text-2xl tracking-wide text-[#111827]">
                  {PROFILE.wordmark}
                  <span className="text-[#2563EB]">.</span>
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpenForPath(null)}
                  aria-label="Close mobile menu"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] px-3.5 py-1.5 font-mono-tech text-xs font-medium text-[#111827]"
                >
                  <span>Close</span>
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="mt-6 flex flex-col divide-y divide-[#E5E7EB]">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleLinkClick(item.id)}
                    className="flex items-center justify-between py-4 text-left font-display text-2xl font-bold text-[#111827] transition-colors hover:text-[#2563EB]"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-5 w-5 text-[#2563EB]" />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 border-t border-[#E5E7EB] pt-5">
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={PROFILE.contact.emailHref}
                  onClick={() => setMobileOpenForPath(null)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white"
                >
                  <Mail className="h-4 w-4" />
                  <span>Email Me</span>
                </a>
                <a
                  href={PROFILE.resumeUrl}
                  download
                  onClick={() => setMobileOpenForPath(null)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#E5E7EB] px-5 py-3 text-sm font-semibold text-[#111827]"
                >
                  <Download className="h-4 w-4 text-[#2563EB]" />
                  <span>Résumé</span>
                </a>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={PROFILE.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E5E7EB] bg-[#F8FAFC] px-4 py-2.5 text-xs font-semibold text-[#111827]"
                >
                  <LinkedInIcon className="h-3.5 w-3.5 text-[#2563EB]" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E5E7EB] bg-[#F8FAFC] px-4 py-2.5 text-xs font-semibold text-[#111827]"
                >
                  <GitHubIcon className="h-3.5 w-3.5 text-[#111827]" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
