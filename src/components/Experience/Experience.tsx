import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Briefcase, Code2, GraduationCap, MapPin } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { PROFILE } from '../../data/profile'
import { DEVELOPMENT_MILESTONES, EXPERIENCE_HIGHLIGHTS } from '../../data/timeline'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { RevealText } from '../animations/RevealText'
import { Container } from '../layout/Container'

gsap.registerPlugin(ScrollTrigger)

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const railRef = useRef<HTMLDivElement>(null)
  const yearBackdropRef = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    const section = sectionRef.current
    const container = containerRef.current
    const rail = railRef.current
    if (!section || !container || !rail || prefersReduced) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        rail,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top 78%',
            end: 'bottom 80%',
            scrub: true,
          },
        }
      )

      if (yearBackdropRef.current) {
        gsap.fromTo(
          yearBackdropRef.current,
          { x: 40 },
          {
            x: -24,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [prefersReduced])

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative scroll-mt-20 overflow-hidden border-b border-[#E5E7EB] bg-[#F8FAFC] py-20 sm:py-28"
    >
      {/* Scroll-Scrubbed Outline Year Backdrop */}
      <div
        ref={yearBackdropRef}
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 top-12 hidden select-none lg:block"
      >
        <span className="font-anton text-outline-blue text-[12rem] leading-none">
          {PROFILE.education.expectedGraduation}
        </span>
      </div>

      <Container className="relative z-10">
        <RevealText>
          <div className="mb-12 border-b border-[#E5E7EB] pb-8">
            <p className="font-mono-tech text-xs font-medium uppercase tracking-[0.16em] text-[#64748B]">
              (04) — EDUCATION, INTERNSHIPS &amp; DEVELOPMENT JOURNEY
            </p>
            <h2 className="font-anton mt-3 text-4xl uppercase leading-[0.95] text-[#111827] sm:text-5xl lg:text-6xl">
              LEARNING <span className="text-[#2563EB]">THROUGH BUILDING.</span>
            </h2>
          </div>
        </RevealText>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Formal Education + Separate Experience / Internship Highlights */}
          <div className="space-y-6 lg:col-span-5">
            <RevealText>
              <motion.div
                whileHover={prefersReduced ? undefined : { y: -4 }}
                transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                className="rounded-3xl border border-[#E5E7EB] bg-white p-7 shadow-xs transition-colors duration-200 hover:border-[#2563EB]/45 sm:p-8"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
                    <GraduationCap className="h-4 w-4" />
                    <span>Education</span>
                  </span>
                  <span className="rounded-full border border-[#2563EB]/25 bg-[#EFF6FF] px-3 py-1 font-mono-tech text-[11px] font-semibold text-[#2563EB]">
                    Expected {PROFILE.education.expectedGraduation}
                  </span>
                </div>

                <h3 className="font-display mt-5 text-2xl font-bold leading-snug text-[#111827]">
                  {PROFILE.education.degree}
                </h3>

                <p className="mt-2 text-sm font-semibold text-[#111827]">
                  {PROFILE.education.institution}
                </p>

                <p className="mt-1 inline-flex items-center gap-1.5 font-mono-tech text-xs text-[#64748B]">
                  <MapPin className="h-3.5 w-3.5 text-[#2563EB]" />
                  <span>{PROFILE.education.location}</span>
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#64748B]">
                  Undergraduate Computer Science and Engineering curriculum focused on Core Java,
                  object-oriented design, data structures, relational SQL databases, and full-stack
                  software engineering fundamentals.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {['Core Java', 'DSA', 'OOP', 'DBMS', 'SQL'].map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#E5E7EB] bg-[#F8FAFC] px-3 py-1 font-mono-tech text-[11px] text-[#111827]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            </RevealText>

            {/* Visually Separate Experience & Internships Card */}
            <RevealText delay={0.06}>
              <div className="rounded-3xl border border-[#2563EB]/20 bg-white p-7 shadow-xs sm:p-8">
                <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-4">
                  <span className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
                    <Briefcase className="h-4 w-4" />
                    <span>Experience &amp; Internships</span>
                  </span>
                  <span className="font-mono-tech text-[11px] text-[#64748B]">
                    Separate from Dev Journey
                  </span>
                </div>

                <div className="mt-5 space-y-4">
                  {EXPERIENCE_HIGHLIGHTS.map((exp) => (
                    <div
                      key={exp.id}
                      className="rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-5 transition-colors hover:border-[#2563EB]/45"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono-tech text-[11px] font-semibold text-[#2563EB]">
                          {exp.index} · {exp.organization}
                        </span>
                        <span className="rounded-full border border-[#E5E7EB] bg-white px-2.5 py-0.5 font-mono-tech text-[10px] font-medium text-[#64748B]">
                          {exp.type}
                        </span>
                      </div>
                      <h4 className="font-display mt-2 text-base font-bold text-[#111827]">
                        {exp.role}
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
                        {exp.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </RevealText>
          </div>

          {/* Right Column: Self-Directed Development Timeline */}
          <div className="lg:col-span-7">
            <div className="mb-5 pl-8 sm:pl-10">
              <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.16em] text-[#64748B]">
                Development Timeline · Technical Progression
              </span>
            </div>

            <div ref={containerRef} className="relative pl-8 sm:pl-10">
              <div
                aria-hidden="true"
                className="absolute bottom-2 left-2.5 top-2 w-px bg-[#E5E7EB] sm:left-3.5"
              />
              <div
                ref={railRef}
                aria-hidden="true"
                className="absolute bottom-2 left-2.5 top-2 w-px origin-top bg-[#2563EB] sm:left-3.5"
              />

              <div className="space-y-5">
                {DEVELOPMENT_MILESTONES.map((milestone, idx) => (
                  <div key={milestone.id} className="relative">
                    <motion.span
                      aria-hidden="true"
                      initial={
                        prefersReduced
                          ? { scale: 1, backgroundColor: '#2563EB' }
                          : { scale: 0.75, backgroundColor: '#FFFFFF' }
                      }
                      whileInView={{ scale: 1, backgroundColor: '#2563EB' }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={
                        prefersReduced ? { duration: 0 } : { duration: 0.3, delay: idx * 0.04 }
                      }
                      className="absolute -left-[27px] top-8 h-3 w-3 rounded-full border-2 border-[#2563EB] ring-4 ring-[#F8FAFC] sm:-left-[31px]"
                    />

                    <motion.article
                      initial={prefersReduced ? false : { opacity: 0, x: 16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { duration: 0.5, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }
                      }
                      whileHover={prefersReduced ? undefined : { x: 4 }}
                      className="relative rounded-3xl border border-[#E5E7EB] bg-white p-6 shadow-xs transition-colors duration-200 hover:border-[#2563EB]/45 sm:p-7"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
                          <Code2 className="h-3.5 w-3.5" />
                          <span>{milestone.stage}</span>
                        </span>
                        <span className="rounded-full bg-[#EFF6FF] px-3 py-0.5 font-mono-tech text-[11px] font-medium text-[#2563EB]">
                          {milestone.period}
                        </span>
                      </div>

                      <h3 className="font-display mt-3 text-xl font-bold text-[#111827]">
                        {milestone.title}
                      </h3>
                      <p className="mt-1 font-mono-tech text-xs text-[#64748B]">
                        {milestone.subtitle}
                      </p>

                      <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                        {milestone.summary}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#E5E7EB] pt-4">
                        {milestone.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-[#E5E7EB] bg-[#F8FAFC] px-2.5 py-0.5 font-mono-tech text-[11px] text-[#111827]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </motion.article>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
