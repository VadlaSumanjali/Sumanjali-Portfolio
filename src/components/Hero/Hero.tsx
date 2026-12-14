import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDownRight, ArrowUpRight, Mail } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { GitHubIcon, LinkedInIcon } from '../../assets/icons/BrandIcons'
import { PROFILE } from '../../data/profile'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { MagneticButton } from '../animations/MagneticButton'
import { Container } from '../layout/Container'

gsap.registerPlugin(ScrollTrigger)

interface HeroProps {
  onExploreWork: () => void
  onContactMe: () => void
}

const HERO_TICKER_ITEMS = [
  'JAVA 21',
  'SPRING BOOT',
  'REST APIS',
  'REACT',
  'POSTGRESQL',
  'SUPABASE',
  'FASTAPI',
  'CHROMADB',
  'GEMINI API',
]

export function Hero({ onExploreWork, onContactMe }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const watermarkRef = useRef<HTMLDivElement>(null)
  const portraitRef = useRef<HTMLDivElement>(null)
  const [imgError, setImgError] = useState(false)
  const prefersReduced = useReducedMotion()

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const smoothX = useSpring(pointerX, { stiffness: 220, damping: 24 })
  const smoothY = useSpring(pointerY, { stiffness: 220, damping: 24 })
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-6, 6])
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6])

  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || window.matchMedia?.('(pointer: coarse)').matches) return
    const rect = e.currentTarget.getBoundingClientRect()
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5)
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handlePortraitLeave = () => {
    pointerX.set(0)
    pointerY.set(0)
  }

  useEffect(() => {
    const section = sectionRef.current
    if (!section || prefersReduced) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.fromTo(
        '.hero-line-mask',
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.09,
          clearProps: 'transform',
        }
      )

      tl.fromTo(
        '.hero-reveal',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.06,
          clearProps: 'transform',
        },
        '-=0.4'
      )

      if (watermarkRef.current) {
        tl.fromTo(
          watermarkRef.current,
          { x: 28, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.7, clearProps: 'transform' },
          '-=0.5'
        )

        gsap.to(watermarkRef.current, {
          y: -36,
          x: 20,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }

      if (portraitRef.current) {
        tl.fromTo(
          portraitRef.current,
          { clipPath: 'inset(10% 0% 10% 0% round 24px)', opacity: 0, y: 16 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 24px)',
            opacity: 1,
            y: 0,
            duration: 0.72,
            clearProps: 'clipPath,transform',
          },
          '-=0.55'
        )

        gsap.to(portraitRef.current, {
          y: -16,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [prefersReduced])

  const showImage = Boolean(PROFILE.avatarUrl) && !imgError

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative overflow-hidden border-b border-[#E5E7EB] bg-white pt-6 sm:pt-10 lg:flex lg:min-h-[calc(100vh-5rem)] lg:flex-col lg:justify-between lg:pt-8"
    >
      <Container className="my-auto pb-12 sm:pb-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Editorial Identity Column */}
          <div className="relative z-10 lg:col-span-6">
            <p className="hero-reveal text-sm font-medium text-[#64748B] sm:text-base">
              Hi, I&rsquo;m{' '}
              <span className="font-semibold text-[#111827]">{PROFILE.name}</span> —
            </p>

            <h1 className="font-anton mt-3 text-[clamp(3rem,6.4vw,5.4rem)] uppercase leading-[0.94] text-[#111827]">
              <span className="block overflow-hidden">
                <span className="hero-line-mask block">{PROFILE.heroHeadlineLine1}</span>
              </span>
              <span className="block overflow-hidden text-[#2563EB]">
                <span className="hero-line-mask block">{PROFILE.heroHeadlineLine2}</span>
              </span>
            </h1>

            <div className="hero-reveal mt-5 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center rounded-full border border-[#2563EB]/20 bg-[#EFF6FF] px-3.5 py-1.5 font-mono-tech text-[11px] font-semibold text-[#2563EB]">
                {PROFILE.role}
              </span>
              <span className="font-mono-tech text-xs text-[#64748B]">
                {PROFILE.degreeLine}
              </span>
            </div>

            <p className="hero-reveal mt-5 max-w-lg text-base leading-relaxed text-[#64748B] sm:text-lg">
              {PROFILE.heroDescription}
            </p>

            {/* Reference Pill Actions */}
            <div className="hero-reveal mt-8 flex flex-wrap items-center gap-3.5">
              <MagneticButton
                type="button"
                onClick={onExploreWork}
                className="group inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(37,99,235,0.48)] transition-all duration-200 hover:bg-[#1D4ED8] hover:shadow-[0_16px_32px_-8px_rgba(37,99,235,0.55)] active:scale-97"
              >
                <span>View Projects</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                type="button"
                onClick={onContactMe}
                className="inline-flex items-center gap-2 rounded-full border border-[#111827]/20 bg-white px-6 py-3.5 text-sm font-semibold text-[#111827] transition-all duration-200 hover:border-[#2563EB] hover:bg-[#EFF6FF]/60 hover:text-[#2563EB] active:scale-97"
              >
                <Mail className="h-4 w-4 text-[#2563EB]" />
                <span>Contact Me</span>
              </MagneticButton>
            </div>

            {/* Verified Profile & Direct Resume Download Strip */}
            <div className="hero-reveal mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-[#E5E7EB] pt-5">
              <a
                href={PROFILE.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Vadla Sumanjali GitHub profile (opens in a new tab)"
                className="editorial-link inline-flex items-center gap-1.5 font-mono-tech text-xs font-medium text-[#111827] transition-colors hover:text-[#2563EB]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3 w-3 text-[#64748B]" />
              </a>

              <a
                href={PROFILE.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Vadla Sumanjali LinkedIn profile (opens in a new tab)"
                className="editorial-link inline-flex items-center gap-1.5 font-mono-tech text-xs font-medium text-[#111827] transition-colors hover:text-[#2563EB]"
              >
                <LinkedInIcon className="h-3.5 w-3.5 text-[#2563EB]" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3 w-3 text-[#64748B]" />
              </a>

              <a
                href={PROFILE.resumeUrl}
                download
                className="editorial-link font-mono-tech text-xs font-medium text-[#64748B] transition-colors hover:text-[#2563EB]"
              >
                Download Résumé
              </a>
            </div>
          </div>

          {/* Right Composition: Watermark Wordmark + Fallback-Ready Portrait Frame */}
          <div className="relative flex items-center justify-center lg:col-span-6 lg:justify-end">
            <div
              ref={watermarkRef}
              aria-hidden="true"
              className="pointer-events-none absolute -top-6 right-0 left-0 select-none text-center lg:-top-10 lg:left-auto lg:text-right"
            >
              <span className="font-anton block text-[clamp(4.4rem,10vw,8.6rem)] uppercase leading-none text-[#2563EB]/14">
                {PROFILE.wordmark}
              </span>
            </div>

            <div
              ref={portraitRef}
              onMouseMove={handlePortraitMove}
              onMouseLeave={handlePortraitLeave}
              style={{ perspective: 900 }}
              className="relative z-10 mt-8 w-full max-w-[370px] sm:mt-10 lg:mt-12"
            >
              <motion.div
                style={prefersReduced ? undefined : { rotateX, rotateY }}
                className="overflow-hidden rounded-3xl border border-[#2563EB]/20 bg-gradient-to-b from-[#EFF6FF]/75 via-white to-white p-3.5 shadow-[0_24px_48px_-24px_rgba(37,99,235,0.2)] transition-shadow duration-300 hover:shadow-[0_32px_64px_-22px_rgba(37,99,235,0.28)]"
              >
                {showImage ? (
                  <div className="aspect-[4/4.6] overflow-hidden rounded-2xl bg-[#EFF6FF]">
                    <img
                      src={PROFILE.avatarUrl}
                      alt={PROFILE.avatarAlt}
                      onError={() => setImgError(true)}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[4/4.6] flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-6">
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
                        {PROFILE.role}
                      </span>
                      <span className="rounded-full bg-[#EFF6FF] px-3 py-1 font-mono-tech text-[10px] font-semibold text-[#2563EB]">
                        {PROFILE.education.expectedGraduation}
                      </span>
                    </div>

                    <div className="my-auto flex flex-col items-center text-center">
                      <div
                        aria-label={`${PROFILE.name} monogram ${PROFILE.initials}`}
                        className="flex h-28 w-28 items-center justify-center rounded-full border border-[#2563EB]/20 bg-[#EFF6FF]"
                      >
                        <span className="font-anton text-5xl tracking-wide text-[#2563EB]">
                          {PROFILE.initials}
                        </span>
                      </div>
                      <p className="mt-5 font-display text-lg font-bold text-[#111827]">
                        {PROFILE.name}
                      </p>
                      <p className="mt-1 font-mono-tech text-xs text-[#64748B]">
                        {PROFILE.education.institution}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#E5E7EB] pt-3.5 font-mono-tech text-[11px]">
                      <span className="text-[#64748B]">B.Tech CSE</span>
                      <span className="font-semibold text-[#2563EB]">
                        {PROFILE.education.location}
                      </span>
                    </div>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </Container>

      {/* Bottom Decorative Kinetic Telemetry Ticker */}
      <div
        aria-hidden="true"
        className="marquee-pause-on-hover w-full overflow-hidden border-t border-[#E5E7EB] bg-[#F8FAFC]/80 py-3"
      >
        <div className="animate-marquee-left flex w-max items-center gap-8 whitespace-nowrap font-mono-tech text-[11px] font-medium uppercase tracking-[0.18em] text-[#64748B]">
          {[...HERO_TICKER_ITEMS, ...HERO_TICKER_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-8">
              <span className="transition-colors hover:text-[#2563EB]">{item}</span>
              <span className="text-[#2563EB]/45">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
