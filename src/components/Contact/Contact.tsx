import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { AlertCircle, ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { GitHubIcon, LinkedInIcon } from '../../assets/icons/BrandIcons'
import { PROFILE } from '../../data/profile'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { MagneticButton } from '../animations/MagneticButton'
import { RevealText } from '../animations/RevealText'
import { Container } from '../layout/Container'

gsap.registerPlugin(ScrollTrigger)

type CopyStatus = 'idle' | 'copied' | 'error'

export function Contact() {
  const [copyStatus, setCopyStatus] = useState<CopyStatus>('idle')
  const resetTimerRef = useRef<number | null>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const backdropRef = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current)
      }
    }
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    const backdrop = backdropRef.current
    if (!section || !backdrop || prefersReduced) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        backdrop,
        { scale: 0.88, y: 32 },
        {
          scale: 1.05,
          y: -20,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: true,
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [prefersReduced])

  const scheduleReset = () => {
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current)
    }
    resetTimerRef.current = window.setTimeout(() => {
      setCopyStatus('idle')
      resetTimerRef.current = null
    }, 2000)
  }

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(PROFILE.contact.email)
        setCopyStatus('copied')
        scheduleReset()
        return
      }
      throw new Error('Clipboard API unavailable')
    } catch {
      try {
        const input = document.createElement('input')
        input.value = PROFILE.contact.email
        document.body.appendChild(input)
        input.select()
        const ok = document.execCommand('copy')
        document.body.removeChild(input)
        if (ok) {
          setCopyStatus('copied')
          scheduleReset()
        } else {
          setCopyStatus('error')
          scheduleReset()
        }
      } catch {
        setCopyStatus('error')
        scheduleReset()
      }
    }
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative scroll-mt-20 overflow-hidden bg-[#2563EB] py-20 text-white sm:py-28"
    >
      {/* Scrubbed Oversized Background Display Type */}
      <div
        ref={backdropRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center"
      >
        <span className="font-anton block text-[clamp(5.5rem,19vw,15rem)] uppercase leading-[0.84] text-white/10">
          LET&rsquo;S TALK
        </span>
      </div>

      <Container className="relative z-10">
        <RevealText>
          <p className="font-mono-tech text-xs font-medium uppercase tracking-[0.16em] text-white/85">
            (05) — CONTACT
          </p>

          <h2 className="mt-4 max-w-3xl font-display text-2xl font-bold uppercase leading-snug tracking-tight text-white sm:text-4xl">
            OPEN TO JAVA FULL STACK &amp; SOFTWARE DEVELOPER OPPORTUNITIES.
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#EFF6FF] sm:text-base">
            Have an opportunity or want to discuss a project? Feel free to reach out.
          </p>
        </RevealText>

        <div className="mt-12 grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
          {/* Left: High-Contrast Email + Primary Email Me & Secondary Copy Email */}
          <div className="lg:col-span-7">
            <RevealText>
              <a
                href={PROFILE.contact.emailHref}
                className="group inline-block max-w-full pb-2 font-anton text-3xl uppercase tracking-wide text-white transition-opacity hover:opacity-90 sm:text-5xl lg:text-[3.35rem]"
              >
                <span>{PROFILE.contact.email.toUpperCase()}</span>
                <motion.span
                  aria-hidden="true"
                  initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={prefersReduced ? { duration: 0 } : { duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-1 block h-[2px] w-full origin-left bg-white"
                />
              </a>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <MagneticButton
                  as="a"
                  href={PROFILE.contact.gmailComposeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Email Me via Gmail (opens in a new tab)"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#111827] shadow-sm transition-colors hover:bg-[#EFF6FF] hover:text-[#2563EB]"
                >
                  <Mail className="h-4 w-4 text-[#2563EB]" />
                  <span>Email Me</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </MagneticButton>

                <motion.button
                  type="button"
                  onClick={handleCopyEmail}
                  whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                  aria-label="Copy email address sumanjali8324@gmail.com"
                  className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 px-6 py-3.5 font-mono-tech text-xs font-semibold text-white backdrop-blur-xs transition-colors duration-200 hover:bg-white/20"
                >
                  {copyStatus === 'copied' ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>Copied!</span>
                    </>
                  ) : copyStatus === 'error' ? (
                    <>
                      <AlertCircle className="h-4 w-4" />
                      <span>Copy failed</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy Email</span>
                    </>
                  )}
                </motion.button>
              </div>

              <div role="status" aria-live="polite" className="mt-3 min-h-5">
                {copyStatus === 'copied' && (
                  <p className="font-mono-tech text-xs font-medium text-[#EFF6FF]">
                    Copied {PROFILE.contact.email} to clipboard.
                  </p>
                )}
                {copyStatus === 'error' && (
                  <p className="font-mono-tech text-xs font-medium text-[#EFF6FF]">
                    Clipboard unavailable — please copy {PROFILE.contact.email} directly.
                  </p>
                )}
              </div>
            </RevealText>
          </div>

          {/* Right: Secondary Links (GitHub, LinkedIn, View Résumé) */}
          <div className="lg:col-span-5">
            <RevealText delay={0.06}>
              <div className="divide-y divide-white/25 border-b border-t border-white/25">
                <a
                  href={PROFILE.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Vadla Sumanjali GitHub profile (opens in a new tab)"
                  className="group flex items-center justify-between py-4 text-base font-semibold text-white transition-all duration-200 hover:pl-2 hover:text-[#EFF6FF]"
                >
                  <span className="inline-flex items-center gap-3">
                    <GitHubIcon className="h-4 w-4" />
                    <span>GitHub</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href={PROFILE.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Vadla Sumanjali LinkedIn profile (opens in a new tab)"
                  className="group flex items-center justify-between py-4 text-base font-semibold text-white transition-all duration-200 hover:pl-2 hover:text-[#EFF6FF]"
                >
                  <span className="inline-flex items-center gap-3">
                    <LinkedInIcon className="h-4 w-4" />
                    <span>LinkedIn</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </RevealText>
          </div>
        </div>
      </Container>
    </section>
  )
}
