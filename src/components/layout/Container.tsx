import type { ReactNode } from 'react'

interface ContainerProps {
  children: ReactNode
  className?: string
}

/**
 * Shared maximum content width (max-w-6xl / 1152px) and consistent
 * horizontal margins across every section, header, footer, and page.
 */
export function Container({ children, className = '' }: ContainerProps) {
  return (
    <div data-layout-container="true" className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  )
}
