import { useEffect, useState } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export function ScrollProgress() {
  const [progress, setProgress] = useState(0)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      if (scrollable <= 0) {
        setProgress(0)
        return
      }
      setProgress(Math.min(1, Math.max(0, window.scrollY / scrollable)))
    }

    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress)
    return () => {
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
    }
  }, [])

  const percentNum = Math.round(progress * 100)
  const pct = String(percentNum).padStart(2, '0')

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] bg-transparent"
      >
        <div
          className={`h-full origin-left bg-[#2563EB] ${
            prefersReduced ? '' : 'transition-transform duration-100 ease-out'
          }`}
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <div
        role="progressbar"
        aria-label="Page reading scroll progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percentNum}
        className="pointer-events-none fixed bottom-5 right-5 z-40 hidden items-center gap-2.5 rounded-full border border-[#E5E7EB] bg-white/90 px-3 py-1.5 font-mono-tech text-[11px] font-medium text-[#111827] shadow-xs backdrop-blur-sm md:flex"
      >
        <span>{pct} %</span>
        <span
          aria-hidden="true"
          className="h-3.5 w-[2px] overflow-hidden rounded-full bg-[#E5E7EB]"
        >
          <span
            className="block w-full origin-top bg-[#2563EB]"
            style={{ height: `${Math.max(12, percentNum)}%` }}
          />
        </span>
      </div>
    </>
  )
}
