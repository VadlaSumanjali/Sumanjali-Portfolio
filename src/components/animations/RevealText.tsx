import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { ReactNode } from 'react'
import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

interface RevealTextProps {
  children: ReactNode
  className?: string
  delay?: number
  yOffset?: number
  triggerOnScroll?: boolean
}

export function RevealText({
  children,
  className = '',
  delay = 0,
  yOffset = 22,
  triggerOnScroll = true,
}: RevealTextProps) {
  const ref = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReduced) return

    const ctx = gsap.context(() => {
      if (triggerOnScroll) {
        gsap.fromTo(
          el,
          { y: yOffset, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            delay,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 89%',
              once: true,
            },
          }
        )
      } else {
        gsap.fromTo(
          el,
          { y: yOffset, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            delay,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        )
      }
    }, ref)

    return () => ctx.revert()
  }, [delay, prefersReduced, triggerOnScroll, yOffset])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
