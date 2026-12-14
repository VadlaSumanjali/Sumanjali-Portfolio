import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export function CustomCursor() {
  const prefersReduced = useReducedMotion()
  const targetRef = useRef({ x: -120, y: -120 })
  const currentRef = useRef({ x: -120, y: -120 })
  const nodeRef = useRef<HTMLDivElement>(null)

  const [visible, setVisible] = useState(false)
  const [label, setLabel] = useState<string | null>(null)
  const [hoverInteractive, setHoverInteractive] = useState(false)

  const isCoarsePointer =
    typeof window !== 'undefined' &&
    Boolean(window.matchMedia?.('(pointer: coarse)').matches)
  const active = !prefersReduced && !isCoarsePointer

  useEffect(() => {
    if (!active) return

    let rafId = 0

    const animate = () => {
      const curr = currentRef.current
      const tgt = targetRef.current
      curr.x += (tgt.x - curr.x) * 0.22
      curr.y += (tgt.y - curr.y) * 0.22

      if (nodeRef.current) {
        const offset = label ? 14 : -9
        nodeRef.current.style.transform = `translate3d(${curr.x + offset}px, ${curr.y + offset}px, 0)`
      }

      rafId = window.requestAnimationFrame(animate)
    }

    const onMove = (e: MouseEvent) => {
      if (!visible) setVisible(true)
      targetRef.current = { x: e.clientX, y: e.clientY }
      const target = e.target as HTMLElement | null
      const cursorTarget = target?.closest<HTMLElement>('[data-cursor]')
      const linkOrBtn = target?.closest('a, button')
      setLabel(cursorTarget ? cursorTarget.getAttribute('data-cursor') : null)
      setHoverInteractive(Boolean(cursorTarget || linkOrBtn))
    }

    const onLeave = () => {
      setVisible(false)
      setLabel(null)
      setHoverInteractive(false)
    }

    rafId = window.requestAnimationFrame(animate)
    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [active, label, visible])

  if (!active || !visible) return null

  return (
    <div
      ref={nodeRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[80]"
    >
      {label ? (
        <div className="rounded-full bg-[#2563EB] px-3 py-1 font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-white shadow-md">
          {label}
        </div>
      ) : (
        <div
          className={`h-[18px] w-[18px] rounded-full border border-[#2563EB]/70 bg-[#2563EB]/5 transition-transform duration-150 ease-out ${
            hoverInteractive ? 'scale-[1.75] bg-[#2563EB]/15' : 'scale-100'
          }`}
        />
      )}
    </div>
  )
}
