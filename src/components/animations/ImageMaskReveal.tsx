import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { ReactNode } from 'react'
import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

interface ImageMaskRevealProps {
  children: ReactNode
  className?: string
}

export function ImageMaskReveal({ children, className = '' }: ImageMaskRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    const container = containerRef.current
    if (!container || prefersReduced) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        container,
        { clipPath: 'inset(6% 0% 6% 0% round 10px)', opacity: 0.7 },
        {
          clipPath: 'inset(0% 0% 0% 0% round 10px)',
          opacity: 1,
          duration: 0.75,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: container,
            start: 'top 88%',
            once: true,
          },
        }
      )
    }, containerRef)

    return () => ctx.revert()
  }, [prefersReduced])

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      {children}
    </div>
  )
}
