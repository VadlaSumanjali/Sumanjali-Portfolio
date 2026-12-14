import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'framer-motion'
import { useRef, useState } from 'react'
import { SKILL_CHAPTERS, type SkillChapter, type SkillChapterId, type SkillItem } from '../../data/skills'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { Container } from '../layout/Container'

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

const CLOSING_LINE_1 = ['FROM', 'CODE']
const CLOSING_LINE_2 = [
  { word: 'TO', accent: false },
  { word: 'COMPLETE', accent: true },
  { word: 'SYSTEMS.', accent: true },
]

interface ChapterHeaderProps {
  index: string
  categoryLabel: string
  heroWord: string
  isActive: boolean
  prefersReduced: boolean
  align?: 'left' | 'right'
  heroSizeClass?: string
}

function ChapterHeader({
  index,
  categoryLabel,
  heroWord,
  isActive,
  prefersReduced,
  align = 'left',
  heroSizeClass = 'text-[clamp(4rem,8.5vw,7rem)]',
}: ChapterHeaderProps) {
  const headerRef = useRef<HTMLDivElement>(null)
  const inView = useInView(headerRef, { once: true, amount: 0.25 })
  const isRight = align === 'right'

  return (
    <div ref={headerRef} className={isRight ? 'lg:text-right' : 'text-left'}>
      <div
        className={`flex items-baseline gap-3 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.18em] ${
          isRight ? 'lg:justify-end' : ''
        }`}
      >
        <span className="inline-block h-[1.25em] overflow-hidden align-bottom">
          <motion.span
            initial={prefersReduced ? false : { y: '115%' }}
            animate={prefersReduced || inView ? { y: '0%' } : undefined}
            transition={prefersReduced ? { duration: 0 } : { duration: 0.6, ease: EASE }}
            className={`inline-block transition-colors duration-300 ${
              isActive ? 'text-[#2563EB]' : 'text-[#64748B]'
            }`}
          >
            {index}
          </motion.span>
        </span>
        <span aria-hidden="true" className="text-[#CBD5E1]">
          —
        </span>
        <span className="text-[#64748B]">{categoryLabel}</span>
      </div>

      <h3 className="mt-3 overflow-hidden">
        <motion.span
          initial={prefersReduced ? false : { clipPath: 'inset(0 100% 0 0)', y: 12 }}
          animate={
            prefersReduced || inView
              ? { clipPath: 'inset(0 0% 0 0)', y: 0 }
              : undefined
          }
          transition={
            prefersReduced ? { duration: 0 } : { duration: 0.72, delay: 0.08, ease: EASE }
          }
          className={`font-anton block uppercase leading-[0.88] transition-colors duration-500 ${heroSizeClass} ${
            isActive ? 'text-[#111827]' : 'text-[#111827]/70'
          }`}
        >
          {heroWord}
        </motion.span>
      </h3>
    </div>
  )
}

interface SkillListProps {
  chapter: SkillChapter
  activeSkill: SkillItem | null
  prefersReduced: boolean
  sizeClass?: string
  onHoverStart: (skill: SkillItem) => void
  onHoverEnd: () => void
  onFocusSkill: (skill: SkillItem) => void
  onBlurChapter: () => void
  onToggleTap: (skill: SkillItem) => void
}

function SkillList({
  chapter,
  activeSkill,
  prefersReduced,
  sizeClass = 'text-xl sm:text-2xl lg:text-[1.65rem]',
  onHoverStart,
  onHoverEnd,
  onFocusSkill,
  onBlurChapter,
  onToggleTap,
}: SkillListProps) {
  return (
    <div
      onMouseLeave={onHoverEnd}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          onBlurChapter()
        }
      }}
    >
      <ul
        aria-label={`${chapter.categoryLabel} technologies`}
        className="flex flex-wrap items-baseline gap-y-2.5 sm:gap-y-3"
      >
        {chapter.skills.map((skill, idx) => {
          const isSelected = activeSkill?.id === skill.id
          const isLast = idx === chapter.skills.length - 1

          return (
            <li key={skill.id} className="inline-flex items-baseline">
              <button
                type="button"
                onMouseEnter={() => onHoverStart(skill)}
                onFocus={() => onFocusSkill(skill)}
                onClick={() => onToggleTap(skill)}
                aria-pressed={isSelected}
                className={`group relative cursor-pointer py-0.5 text-left font-display font-semibold tracking-[-0.015em] transition-[color,letter-spacing] duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] ${sizeClass} ${
                  isSelected
                    ? 'tracking-[0.025em] text-[#2563EB]'
                    : 'text-[#111827] hover:tracking-[0.025em] hover:text-[#2563EB]'
                }`}
              >
                <span>{skill.name}</span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-[#2563EB] transition-transform duration-300 ease-out ${
                    isSelected ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </button>

              {!isLast && (
                <span
                  aria-hidden="true"
                  className="mx-2.5 select-none font-mono-tech text-sm font-normal text-[#CBD5E1] sm:mx-3.5"
                >
                  /
                </span>
              )}
            </li>
          )
        })}
      </ul>

      {/* Reserved annotation line below list — zero layout shift on hover/focus/tap */}
      <div
        aria-live="polite"
        className="mt-4 flex min-h-[3.25rem] items-start sm:min-h-[1.75rem]"
      >
        <AnimatePresence mode="wait">
          {activeSkill && (
            <motion.p
              key={activeSkill.id}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -3 }}
              transition={prefersReduced ? { duration: 0 } : { duration: 0.18, ease: EASE }}
              className="text-sm leading-relaxed text-[#64748B]"
            >
              <span className="font-semibold text-[#2563EB]">{activeSkill.name}</span>
              {' '}
              <span aria-hidden="true" className="mx-1 text-[#CBD5E1]">
                —
              </span>
              {' '}
              <span>{activeSkill.explanation}</span>
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLElement>(null)
  const chaptersRef = useRef<HTMLDivElement>(null)
  const closingRef = useRef<HTMLDivElement>(null)

  const prefersReduced = useReducedMotion()
  const headerInView = useInView(headerRef, { once: true, amount: 0.15 })
  const closingInView = useInView(closingRef, { once: true, amount: 0.25 })

  const [activeChapterIdx, setActiveChapterIdx] = useState(0)
  const [hoveredByChapter, setHoveredByChapter] = useState<Partial<Record<SkillChapterId, SkillItem | null>>>({})
  const [pinnedByChapter, setPinnedByChapter] = useState<Partial<Record<SkillChapterId, SkillItem | null>>>({})

  const { scrollYProgress } = useScroll({
    target: chaptersRef,
    offset: ['start 72%', 'end 52%'],
  })

  const dividerIndicatorLeft = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  const dividerIndicatorX = useTransform(scrollYProgress, [0, 1], ['0%', '-100%'])

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (prefersReduced) return
    const nextIdx = latest < 0.25 ? 0 : latest < 0.5 ? 1 : latest < 0.75 ? 2 : 3
    setActiveChapterIdx((prev) => (prev === nextIdx ? prev : nextIdx))
  })

  const getActiveSkill = (chapterId: SkillChapterId): SkillItem | null => {
    return hoveredByChapter[chapterId] ?? pinnedByChapter[chapterId] ?? null
  }

  const handleHoverStart = (chapterId: SkillChapterId, skill: SkillItem) => {
    setHoveredByChapter((prev) => ({ ...prev, [chapterId]: skill }))
  }

  const handleHoverEnd = (chapterId: SkillChapterId) => {
    setHoveredByChapter((prev) => ({ ...prev, [chapterId]: null }))
  }

  const handleFocusSkill = (chapterId: SkillChapterId, skill: SkillItem) => {
    setHoveredByChapter((prev) => ({ ...prev, [chapterId]: skill }))
  }

  const handleBlurChapter = (chapterId: SkillChapterId) => {
    setHoveredByChapter((prev) => ({ ...prev, [chapterId]: null }))
  }

  const handleToggleTap = (chapterId: SkillChapterId, skill: SkillItem) => {
    setPinnedByChapter((prev) => ({
      ...prev,
      [chapterId]: prev[chapterId]?.id === skill.id ? null : skill,
    }))
  }

  const [backend, frontend, databases, aiTools] = SKILL_CHAPTERS

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="scroll-mt-20 border-b border-[#E5E7EB] bg-white py-24 sm:py-32"
    >
      <Container>
        {/* 02 / TECHNICAL SKILLS — Curtain Reveal Section Header */}
        <header ref={headerRef}>
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 8 }}
            animate={prefersReduced || headerInView ? { opacity: 1, y: 0 } : undefined}
            transition={prefersReduced ? { duration: 0 } : { duration: 0.45, ease: EASE }}
            className="font-mono-tech text-xs font-medium uppercase tracking-[0.18em] text-[#64748B]"
          >
            02 / TECHNICAL SKILLS
          </motion.p>

          <div className="mt-5 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <h2 className="font-anton text-[2.65rem] uppercase leading-[0.94] text-[#111827] sm:text-6xl lg:col-span-8 lg:text-[4.65rem]">
              <span className="block overflow-hidden">
                <motion.span
                  initial={prefersReduced ? false : { clipPath: 'inset(0 100% 0 0)', x: -14 }}
                  animate={
                    prefersReduced || headerInView
                      ? { clipPath: 'inset(0 0% 0 0)', x: 0 }
                      : undefined
                  }
                  transition={prefersReduced ? { duration: 0 } : { duration: 0.78, ease: EASE }}
                  className="block"
                >
                  THE TECHNOLOGIES
                </motion.span>
              </span>
              <span className="mt-1 block overflow-hidden">
                <motion.span
                  initial={prefersReduced ? false : { clipPath: 'inset(0 100% 0 0)', x: -14 }}
                  animate={
                    prefersReduced || headerInView
                      ? { clipPath: 'inset(0 0% 0 0)', x: 0 }
                      : undefined
                  }
                  transition={
                    prefersReduced ? { duration: 0 } : { duration: 0.82, delay: 0.14, ease: EASE }
                  }
                  className="block"
                >
                  BEHIND <span className="text-[#2563EB]">MY WORK.</span>
                </motion.span>
              </span>
            </h2>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={prefersReduced || headerInView ? { opacity: 1, y: 0 } : undefined}
              transition={prefersReduced ? { duration: 0 } : { duration: 0.55, delay: 0.24, ease: EASE }}
              className="max-w-md text-sm leading-relaxed text-[#64748B] sm:text-base lg:col-span-4 lg:pb-1"
            >
              An interconnected engineering skill set spanning backend development, frontend
              interfaces, relational databases, and applied AI.
            </motion.p>
          </div>

          {/* Section Divider with Scroll-Driven Moving Thin Blue Indicator */}
          <div
            aria-hidden="true"
            className="relative mt-10 h-[1px] w-full overflow-hidden bg-[#E5E7EB] sm:mt-12"
          >
            {prefersReduced ? (
              <div className="h-[2px] w-24 bg-[#2563EB]" />
            ) : (
              <motion.div
                style={{ left: dividerIndicatorLeft, x: dividerIndicatorX }}
                className="absolute top-0 h-[1.5px] w-20 bg-[#2563EB] sm:w-32"
              />
            )}
          </div>
        </header>

        {/* Four Editorial Chapters with Alternating Asymmetric Composition */}
        <div ref={chaptersRef} className="space-y-14 pt-12 sm:space-y-20 sm:pt-16">
          {/* CHAPTER 01 — BACKEND ENGINEERING (Monumental Left Anchor + Flowing Right Stack) */}
          <article>
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <ChapterHeader
                  index={backend.index}
                  categoryLabel={backend.categoryLabel}
                  heroWord={backend.heroWord}
                  isActive={prefersReduced || activeChapterIdx === 0}
                  prefersReduced={prefersReduced}
                  heroSizeClass="text-[clamp(4.25rem,8.5vw,7.5rem)]"
                />
              </div>

              <div className="lg:col-span-7 lg:pt-6">
                <SkillList
                  chapter={backend}
                  activeSkill={getActiveSkill(backend.id)}
                  prefersReduced={prefersReduced}
                  onHoverStart={(s) => handleHoverStart(backend.id, s)}
                  onHoverEnd={() => handleHoverEnd(backend.id)}
                  onFocusSkill={(s) => handleFocusSkill(backend.id, s)}
                  onBlurChapter={() => handleBlurChapter(backend.id)}
                  onToggleTap={(s) => handleToggleTap(backend.id, s)}
                />
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#64748B]">
                  {backend.description}
                </p>
              </div>
            </div>
          </article>

          {/* CHAPTER 02 — FRONTEND DEVELOPMENT (Oversized Foreground Skills Left + Right Counterpoint) */}
          <article className="relative border-t border-[#E5E7EB] pt-14 sm:pt-20">
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -top-[1px] right-0 h-[2px] transition-all duration-500 ${
                activeChapterIdx === 1 ? 'w-28 bg-[#2563EB]' : 'w-0 bg-transparent'
              }`}
            />
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="order-2 lg:order-1 lg:col-span-7 lg:pt-4">
                <SkillList
                  chapter={frontend}
                  activeSkill={getActiveSkill(frontend.id)}
                  prefersReduced={prefersReduced}
                  sizeClass="text-2xl sm:text-3xl lg:text-[2.15rem]"
                  onHoverStart={(s) => handleHoverStart(frontend.id, s)}
                  onHoverEnd={() => handleHoverEnd(frontend.id)}
                  onFocusSkill={(s) => handleFocusSkill(frontend.id, s)}
                  onBlurChapter={() => handleBlurChapter(frontend.id)}
                  onToggleTap={(s) => handleToggleTap(frontend.id, s)}
                />
                <p className="mt-2 max-w-md text-sm leading-relaxed text-[#64748B]">
                  {frontend.description}
                </p>
              </div>

              <div className="order-1 lg:order-2 lg:col-span-5">
                <ChapterHeader
                  index={frontend.index}
                  categoryLabel={frontend.categoryLabel}
                  heroWord={frontend.heroWord}
                  isActive={prefersReduced || activeChapterIdx === 1}
                  prefersReduced={prefersReduced}
                  align="right"
                  heroSizeClass="text-[clamp(3.75rem,7.5vw,6.4rem)]"
                />
              </div>
            </div>
          </article>

          {/* CHAPTER 03 — DATABASES & STORAGE (Inset Editorial Spread with Intentional Negative Space) */}
          <article className="relative border-t border-[#E5E7EB] pt-14 sm:pt-20">
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -top-[1px] left-1/4 h-[2px] transition-all duration-500 ${
                activeChapterIdx === 2 ? 'w-28 bg-[#2563EB]' : 'w-0 bg-transparent'
              }`}
            />
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4 lg:col-start-2">
                <ChapterHeader
                  index={databases.index}
                  categoryLabel={databases.categoryLabel}
                  heroWord={databases.heroWord}
                  isActive={prefersReduced || activeChapterIdx === 2}
                  prefersReduced={prefersReduced}
                  heroSizeClass="text-[clamp(4rem,8vw,6.85rem)]"
                />
              </div>

              <div className="lg:col-span-6 lg:col-start-7 lg:pt-6">
                <SkillList
                  chapter={databases}
                  activeSkill={getActiveSkill(databases.id)}
                  prefersReduced={prefersReduced}
                  onHoverStart={(s) => handleHoverStart(databases.id, s)}
                  onHoverEnd={() => handleHoverEnd(databases.id)}
                  onFocusSkill={(s) => handleFocusSkill(databases.id, s)}
                  onBlurChapter={() => handleBlurChapter(databases.id)}
                  onToggleTap={(s) => handleToggleTap(databases.id, s)}
                />
                <p className="mt-2 max-w-md text-sm leading-relaxed text-[#64748B]">
                  {databases.description}
                </p>
              </div>
            </div>
          </article>

          {/* CHAPTER 04 — AI & DEVELOPMENT TOOLS (Broad Editorial Horizon) */}
          <article className="relative border-t border-[#E5E7EB] pt-14 sm:pt-20">
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -top-[1px] right-12 h-[2px] transition-all duration-500 ${
                activeChapterIdx === 3 ? 'w-28 bg-[#2563EB]' : 'w-0 bg-transparent'
              }`}
            />
            <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-8">
                <ChapterHeader
                  index={aiTools.index}
                  categoryLabel={aiTools.categoryLabel}
                  heroWord={aiTools.heroWord}
                  isActive={prefersReduced || activeChapterIdx === 3}
                  prefersReduced={prefersReduced}
                  heroSizeClass="text-[clamp(3.6rem,7.2vw,6.5rem)]"
                />
              </div>

              <p className="max-w-sm text-sm leading-relaxed text-[#64748B] lg:col-span-4 lg:pb-2">
                {aiTools.description}
              </p>
            </div>

            <div className="mt-8 lg:mt-10 lg:max-w-5xl">
              <SkillList
                chapter={aiTools}
                activeSkill={getActiveSkill(aiTools.id)}
                prefersReduced={prefersReduced}
                sizeClass="text-xl sm:text-2xl lg:text-[1.75rem]"
                onHoverStart={(s) => handleHoverStart(aiTools.id, s)}
                onHoverEnd={() => handleHoverEnd(aiTools.id)}
                onFocusSkill={(s) => handleFocusSkill(aiTools.id, s)}
                onBlurChapter={() => handleBlurChapter(aiTools.id)}
                onToggleTap={(s) => handleToggleTap(aiTools.id, s)}
              />
            </div>
          </article>
        </div>

        {/* Closing Editorial Statement — Staggered Horizontal Reveal */}
        <div
          ref={closingRef}
          className="mt-16 border-t border-[#E5E7EB] pt-14 sm:mt-20 sm:pt-20"
        >
          <p className="font-anton text-4xl uppercase leading-[0.95] text-[#111827] sm:text-5xl lg:text-6xl">
            <span className="flex flex-wrap gap-x-3.5">
              {CLOSING_LINE_1.map((word, idx) => (
                <span key={word} className="inline-block overflow-hidden">
                  <motion.span
                    initial={prefersReduced ? false : { clipPath: 'inset(0 100% 0 0)', x: -16 }}
                    animate={
                      prefersReduced || closingInView
                        ? { clipPath: 'inset(0 0% 0 0)', x: 0 }
                        : undefined
                    }
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : { duration: 0.68, delay: idx * 0.08, ease: EASE }
                    }
                    className="inline-block"
                  >
                    {word}
                  </motion.span>
                  {idx < CLOSING_LINE_1.length - 1 ? <span className="sr-only"> </span> : null}
                </span>
              ))}
            </span>

            <span className="mt-1.5 flex flex-wrap gap-x-3.5">
              {CLOSING_LINE_2.map((item, idx) => (
                <span key={item.word} className="inline-block overflow-hidden">
                  <motion.span
                    initial={prefersReduced ? false : { clipPath: 'inset(0 100% 0 0)', x: -16 }}
                    animate={
                      prefersReduced || closingInView
                        ? { clipPath: 'inset(0 0% 0 0)', x: 0 }
                        : undefined
                    }
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : {
                            duration: 0.68,
                            delay: (CLOSING_LINE_1.length + idx) * 0.08,
                            ease: EASE,
                          }
                    }
                    className={`inline-block ${item.accent ? 'text-[#2563EB]' : 'text-[#111827]'}`}
                  >
                    {item.word}
                  </motion.span>
                  {idx < CLOSING_LINE_2.length - 1 ? <span className="sr-only"> </span> : null}
                </span>
              ))}
            </span>
          </p>
        </div>
      </Container>
    </section>
  )
}
