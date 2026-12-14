import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { GraduationCap } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { PROFILE } from '../../data/profile'
import { PROJECTS } from '../../data/projects'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { RevealText } from '../animations/RevealText'
import { Container } from '../layout/Container'

gsap.registerPlugin(ScrollTrigger)

interface WordToken {
  text: string
  highlight: boolean
}

function buildLeadWordTokens(): WordToken[] {
  const segments = [
    { text: PROFILE.about.leadStatementPrefix, highlight: false },
    { text: PROFILE.about.leadStatementHighlight1, highlight: true },
  ]

  const tokens: WordToken[] = []
  segments.forEach((seg) => {
    seg.text
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .forEach((word) => {
        tokens.push({ text: word, highlight: seg.highlight })
      })
  })
  return tokens
}

const LEAD_WORDS = buildLeadWordTokens()

export function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const leadRef = useRef<HTMLHeadingElement>(null)
  const prefersReduced = useReducedMotion()

  const statCards = [
    ...PROFILE.about.highlights,
    {
      value: String(PROJECTS.length).padStart(2, '0'),
      label: 'PROJECTS',
    },
  ]

  useEffect(() => {
    const lead = leadRef.current
    if (!lead || prefersReduced) return

    const ctx = gsap.context(() => {
      const words = lead.querySelectorAll('.about-scrub-word')
      gsap.fromTo(
        words,
        { opacity: 0.28 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: lead,
            start: 'top 86%',
            end: 'top 48%',
            scrub: true,
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [prefersReduced])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="scroll-mt-20 border-b border-[#E5E7EB] bg-gradient-to-br from-[#EFF6FF]/75 via-white to-[#EFF6FF]/45 py-16 sm:py-24"
    >
      <Container>
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Simplified Education & Focus Area Card */}
          <div className="lg:col-span-4">
            <RevealText>
              <motion.div
                whileHover={prefersReduced ? undefined : { y: -4 }}
                transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                className="rounded-3xl border border-[#E5E7EB] bg-white p-6 shadow-xs transition-colors duration-200 hover:border-[#2563EB]/45 sm:p-7"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#2563EB]">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
                    Education
                  </p>
                </div>

                <div className="mt-4">
                  <p className="font-display text-base font-bold leading-snug text-[#111827]">
                    {PROFILE.education.degree}
                  </p>
                  <p className="mt-1.5 text-sm text-[#64748B]">
                    {PROFILE.education.institution}
                  </p>
                  <p className="mt-1 font-mono-tech text-xs font-medium text-[#2563EB]">
                    Hyderabad | Expected {PROFILE.education.expectedGraduation}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#E5E7EB] pt-5">
                  <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
                    Focus Area
                  </p>
                  <p className="mt-2 font-display text-base font-bold text-[#111827]">
                    {PROFILE.about.focusAreaTitle}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">
                    {PROFILE.about.focusAreaDescription}
                  </p>
                </div>
              </motion.div>
            </RevealText>
          </div>

          {/* Right Concise About Editorial Content & Three Stats */}
          <div className="lg:col-span-8">
            <RevealText>
              <p className="font-mono-tech text-xs font-medium uppercase tracking-[0.16em] text-[#64748B]">
                (01) — ABOUT ME
              </p>
            </RevealText>

            <h2
              ref={leadRef}
              className="mt-3 max-w-xl font-display text-xl font-bold leading-[1.3] tracking-tight sm:text-2xl lg:text-[1.85rem]"
            >
              {LEAD_WORDS.map((token, idx) => (
                <span
                  key={`${token.text}-${idx}`}
                  className={`about-scrub-word inline-block ${
                    token.highlight ? 'text-[#2563EB]' : 'text-[#111827]'
                  }`}
                >
                  {token.text}&nbsp;
                </span>
              ))}
            </h2>

            <RevealText delay={0.06}>
              <div className="mt-5 max-w-2xl space-y-3.5 text-sm leading-relaxed text-[#64748B] sm:text-base">
                {PROFILE.about.paragraphs.map((para) => (
                  <p key={para.slice(0, 24)}>{para}</p>
                ))}
              </div>
            </RevealText>

            {/* Three Factual Statistic Cards */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {statCards.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={prefersReduced ? false : { opacity: 0, y: 16, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={
                    prefersReduced
                      ? { duration: 0 }
                      : { duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }
                  }
                  whileHover={prefersReduced ? undefined : { y: -4 }}
                  className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-xs transition-colors duration-200 hover:border-[#2563EB]/60"
                >
                  <p className="font-anton text-3xl tracking-wide text-[#111827] sm:text-4xl">
                    {item.value}
                  </p>
                  <p className="mt-2 font-mono-tech text-[11px] font-medium uppercase tracking-wider text-[#64748B]">
                    {item.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
