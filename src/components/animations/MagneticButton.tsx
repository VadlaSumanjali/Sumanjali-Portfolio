import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { useRef, useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

interface BaseMagneticProps {
  children: ReactNode
  className?: string
  strength?: number
}

type MagneticButtonProps = BaseMagneticProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    as?: 'button'
  }

type MagneticAnchorProps = BaseMagneticProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    as: 'a'
  }

export function MagneticButton(props: MagneticButtonProps | MagneticAnchorProps) {
  const { children, className = '', strength = 0.16, ...rest } = props
  const ref = useRef<HTMLElement>(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const prefersReduced = useReducedMotion()

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced || !ref.current) return
    if (window.matchMedia?.('(pointer: coarse)').matches) return
    const rect = ref.current.getBoundingClientRect()
    const relX = e.clientX - (rect.left + rect.width / 2)
    const relY = e.clientY - (rect.top + rect.height / 2)
    setOffset({ x: relX * strength, y: relY * strength })
  }

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 })
  }

  const style = prefersReduced
    ? undefined
    : {
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition:
          offset.x === 0 && offset.y === 0
            ? 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)'
            : 'transform 0.12s ease-out',
      }

  const interactiveClasses = `active:scale-[0.98] ${className}`

  if (props.as === 'a') {
    const { as: _as, ...anchorProps } = rest as MagneticAnchorProps
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={style}
        className={interactiveClasses}
        {...anchorProps}
      >
        {children}
      </a>
    )
  }

  const { as: _as, ...buttonProps } = rest as MagneticButtonProps
  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      className={interactiveClasses}
      {...buttonProps}
    >
      {children}
    </button>
  )
}
