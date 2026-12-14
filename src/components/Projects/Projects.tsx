import { AnimatePresence, motion, type PanInfo } from 'framer-motion'
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Layers,
  Server,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { GitHubIcon } from '../../assets/icons/BrandIcons'
import { PROJECTS, type ProjectItem } from '../../data/projects'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { RevealText } from '../animations/RevealText'
import { Container } from '../layout/Container'
import { ProjectSystemPreview } from './ProjectSystemPreview'

function ProjectStatusPill({ status, label }: { status: ProjectItem['status']; label: string }) {
  const classes =
    status === 'Live'
      ? 'border-[#2563EB]/25 bg-[#EFF6FF] text-[#2563EB]'
      : status === 'In Development'
        ? 'border-[#2563EB] bg-[#2563EB] text-white'
        : 'border-[#E5E7EB] bg-[#F8FAFC] text-[#64748B]'

  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 font-mono-tech text-[10px] font-semibold uppercase tracking-wider ${classes}`}
    >
      {label}
    </span>
  )
}

export function Projects() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const prefersReduced = useReducedMotion()

  const activeProject = PROJECTS[activeIndex]
  const total = PROJECTS.length
  const progressRatio = (activeIndex + 1) / total

  const handleStep = (delta: number) => {
    setDirection(delta)
    setActiveIndex((prev) => (prev + delta + total) % total)
  }

  const handleSelect = (idx: number) => {
    setDirection(idx >= activeIndex ? 1 : -1)
    setActiveIndex(idx)
  }

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -55 || info.velocity.x < -350) {
      handleStep(1)
    } else if (info.offset.x > 55 || info.velocity.x > 350) {
      handleStep(-1)
    }
  }

  return (
    <section
      id="projects"
      className="work-floor-grid relative scroll-mt-20 overflow-hidden border-b border-[#E5E7EB] bg-white py-20 sm:py-28"
    >
      <Container>
        <h2 className="sr-only">Selected Work</h2>

        {/* Top Counter & Controls Bar */}
        <RevealText>
          <div className="mb-10 flex flex-wrap items-center justify-between gap-6">
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <span className="font-mono-tech text-xs font-medium uppercase tracking-[0.16em] text-[#64748B]">
                (03) — SELECTED WORK
              </span>

              <div className="flex items-baseline gap-1 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeProject.index}
                    initial={prefersReduced ? { opacity: 1 } : { y: direction > 0 ? 18 : -18, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={prefersReduced ? { opacity: 0 } : { y: direction > 0 ? -18 : 18, opacity: 0 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="font-anton inline-block text-4xl leading-none text-[#111827] sm:text-5xl"
                  >
                    {activeProject.index}
                  </motion.span>
                </AnimatePresence>
                <span className="font-mono-tech text-sm font-semibold text-[#64748B]">
                  / 0{total}
                </span>
              </div>

              <div
                aria-hidden="true"
                className="hidden h-[2px] w-28 overflow-hidden rounded-full bg-[#E5E7EB] sm:block"
              >
                <motion.div
                  className="h-full origin-left bg-[#2563EB]"
                  animate={{ scaleX: progressRatio }}
                  transition={prefersReduced ? { duration: 0 } : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>

              <div className="flex items-center gap-2">
                <motion.button
                  type="button"
                  onClick={() => handleStep(-1)}
                  whileTap={prefersReduced ? undefined : { scale: 0.9 }}
                  aria-label="Previous project"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#111827] transition-colors hover:border-[#2563EB] hover:bg-[#EFF6FF] hover:text-[#2563EB]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </motion.button>
                <motion.button
                  type="button"
                  onClick={() => handleStep(1)}
                  whileTap={prefersReduced ? undefined : { scale: 0.9 }}
                  aria-label="Next project"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#111827] transition-colors hover:border-[#2563EB] hover:bg-[#EFF6FF] hover:text-[#2563EB]"
                >
                  <ChevronRight className="h-4 w-4" />
                </motion.button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {PROJECTS.map((proj, idx) => {
                const isActive = idx === activeIndex
                return (
                  <button
                    key={proj.slug}
                    type="button"
                    onClick={() => handleSelect(idx)}
                    aria-pressed={isActive}
                    className={`rounded-full border px-3.5 py-1.5 font-mono-tech text-[11px] font-medium transition-colors ${
                      isActive
                        ? 'border-[#2563EB] bg-[#2563EB] text-white'
                        : 'border-[#E5E7EB] bg-white text-[#64748B] hover:border-[#2563EB] hover:text-[#2563EB]'
                    }`}
                  >
                    {proj.index} · {proj.title}
                  </button>
                )
              })}
            </div>
          </div>
        </RevealText>

        {/* Interactive Drag-Swipe Stacked Card Deck */}
        <div className="relative pb-6">
          <motion.div
            key={`deck-back-1-${activeIndex}`}
            aria-hidden="true"
            initial={prefersReduced ? false : { y: 5, scale: 0.985, opacity: 0.6 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-x-4 bottom-3 top-3 hidden rounded-3xl border border-[#E5E7EB] bg-[#F8FAFC] sm:block"
          />
          <motion.div
            key={`deck-back-2-${activeIndex}`}
            aria-hidden="true"
            initial={prefersReduced ? false : { y: 9, scale: 0.97, opacity: 0.45 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute inset-x-8 bottom-0 top-6 hidden rounded-3xl border border-[#E5E7EB] bg-[#EFF6FF]/50 sm:block"
          />

          <AnimatePresence mode="wait" custom={direction}>
            <motion.article
              key={activeProject.slug}
              custom={direction}
              drag={prefersReduced ? false : 'x'}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.22}
              onDragEnd={handleDragEnd}
              whileDrag={prefersReduced ? undefined : { scale: 0.99 }}
              initial={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 0, x: direction > 0 ? 44 : -44, scale: 0.98 }
              }
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, x: direction > 0 ? -44 : 44, scale: 0.98 }
              }
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="group relative z-10 cursor-grab rounded-3xl border border-[#E5E7EB] bg-white p-6 shadow-[0_24px_60px_-30px_rgba(17,24,39,0.16)] transition-shadow duration-300 hover:shadow-[0_28px_68px_-28px_rgba(37,99,235,0.22)] active:cursor-grabbing sm:p-10"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB] pb-5">
                <div className="flex items-center gap-4">
                  <span className="font-mono-tech text-xs font-semibold text-[#2563EB]">
                    {activeProject.index}
                  </span>
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#64748B]">
                    {activeProject.categoryTag}
                  </span>
                </div>
                <ProjectStatusPill status={activeProject.status} label={activeProject.statusLabel} />
              </div>

              <div className="mt-7 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
                {/* Left Details Column */}
                <div className="flex flex-col justify-between lg:col-span-6">
                  <div>
                    <h3 className="font-anton text-4xl uppercase leading-[0.98] text-[#111827] sm:text-5xl">
                      {activeProject.title}
                    </h3>

                    <p className="mt-2 font-mono-tech text-xs font-medium text-[#2563EB]">
                      {activeProject.subtitle}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-[#64748B] sm:text-base">
                      {activeProject.conciseDescription}
                    </p>

                    {activeProject.highlights.length > 0 && (
                      <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-[#111827]">
                        {activeProject.highlights.map((item) => (
                          <li key={item} className="inline-flex items-center gap-1.5">
                            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="mt-5 flex flex-wrap gap-2">
                      {activeProject.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#E5E7EB] bg-[#F8FAFC] px-3 py-1 font-mono-tech text-xs font-medium text-[#111827] transition-colors hover:border-[#2563EB]/45 hover:bg-[#EFF6FF]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {activeProject.coldStartNote && (
                      <p
                        title={activeProject.coldStartNote}
                        className="mt-4 inline-flex items-start gap-1.5 font-mono-tech text-[11px] leading-relaxed text-[#64748B]"
                      >
                        <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]" />
                        <span>{activeProject.coldStartNote}</span>
                      </p>
                    )}
                  </div>

                  {/* Verified Interactive Actions */}
                  <div className="mt-7 flex flex-wrap items-center gap-3 pt-2">
                    {activeProject.liveUrl && (
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-5 py-2.5 text-xs font-semibold text-white transition-all duration-200 hover:bg-[#1D4ED8] active:scale-97"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}

                    <Link
                      to={`/projects/${activeProject.slug}`}
                      className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-all duration-200 active:scale-97 ${
                        activeProject.liveUrl
                          ? 'border border-[#2563EB]/25 bg-[#EFF6FF] text-[#2563EB] hover:border-[#2563EB] hover:bg-white'
                          : 'bg-[#2563EB] text-white hover:bg-[#1D4ED8]'
                      }`}
                    >
                      <Layers className="h-3.5 w-3.5" />
                      <span>Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>

                    {activeProject.githubUrl && (
                      <a
                        href={activeProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-link inline-flex items-center gap-1.5 px-2 py-2 font-mono-tech text-xs font-medium text-[#111827] transition-colors hover:text-[#2563EB]"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>{activeProject.githubLabel ?? 'View on GitHub'}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#64748B]" />
                      </a>
                    )}

                    {activeProject.backendUrl && (
                      <a
                        href={activeProject.backendUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${activeProject.title} Backend API endpoint (opens in a new tab)`}
                        className="editorial-link inline-flex items-center gap-1.5 px-2 py-2 font-mono-tech text-xs font-medium text-[#64748B] transition-colors hover:text-[#2563EB]"
                      >
                        <Server className="h-3.5 w-3.5" />
                        <span>Backend API</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Right Compact 16:10 Project Visual Frame */}
                <div className="lg:col-span-6">
                  <motion.div
                    initial={
                      prefersReduced
                        ? false
                        : { clipPath: 'inset(6% 0% 6% 0% round 16px)', opacity: 0.65 }
                    }
                    animate={{ clipPath: 'inset(0% 0% 0% 0% round 16px)', opacity: 1 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] shadow-xs"
                  >
                    <div className="flex items-center justify-between border-b border-[#E5E7EB] bg-white px-3.5 py-2">
                      <div aria-hidden="true" className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-[#E5E7EB]" />
                        <span className="h-2 w-2 rounded-full bg-[#E5E7EB]" />
                        <span className="h-2 w-2 rounded-full bg-[#E5E7EB]" />
                      </div>
                      <span className="truncate font-mono-tech text-[10px] text-[#64748B]">
                        {activeProject.visualCaption}
                      </span>
                    </div>

                    <Link
                      to={`/projects/${activeProject.slug}`}
                      data-cursor="CASE STUDY ↗"
                      aria-label={`Open ${activeProject.title} case study`}
                      className="block aspect-[16/10] w-full overflow-hidden bg-white"
                    >
                      {activeProject.screenshot ? (
                        <img
                          src={activeProject.screenshot}
                          alt={activeProject.screenshotAlt ?? activeProject.title}
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      ) : (
                        <ProjectSystemPreview type={activeProject.previewType ?? 'civicsphere'} />
                      )}
                    </Link>
                  </motion.div>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        {/* All Projects Compact Quick-Scan Index (6 projects cleanly balanced in 3x2 grid on desktop) */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((proj, idx) => {
            const isSelected = idx === activeIndex
            return (
              <motion.button
                key={proj.slug}
                type="button"
                onClick={() => handleSelect(idx)}
                aria-pressed={isSelected}
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={
                  prefersReduced
                    ? { duration: 0 }
                    : { duration: 0.44, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }
                }
                whileHover={prefersReduced ? undefined : { y: -4 }}
                whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                className={`group flex flex-col justify-between rounded-2xl border p-5 text-left transition-colors duration-200 ${
                  isSelected
                    ? 'border-[#2563EB] bg-[#EFF6FF]/65 shadow-xs'
                    : 'border-[#E5E7EB] bg-white hover:border-[#2563EB]/45'
                }`}
              >
                <div>
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="font-mono-tech text-xs font-semibold text-[#2563EB]">
                        {proj.index}
                      </span>
                      <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#64748B]">
                        {proj.statusLabel}
                      </span>
                    </div>
                  <h4 className="font-display mt-2.5 text-base font-bold text-[#111827]">
                    {proj.title}
                  </h4>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#64748B]">
                    {proj.conciseDescription}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#E5E7EB] pt-3 font-mono-tech text-[11px] font-medium text-[#2563EB]">
                  <span>{isSelected ? 'Viewing in Deck' : 'Inspect Project'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </motion.button>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
