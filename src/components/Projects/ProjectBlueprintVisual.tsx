import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'
import type { ArchitectureNode } from '../../data/projects'
import { useReducedMotion } from '../../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

interface ProjectBlueprintVisualProps {
  title: string
  nodes: ArchitectureNode[]
}

export function ProjectBlueprintVisual({ title, nodes }: ProjectBlueprintVisualProps) {
  const prefersReduced = useReducedMotion()

  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-4">
        <div>
          <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.16em] text-[#2563EB]">
            Architecture Diagram
          </span>
          <p className="font-display mt-1 text-lg font-bold text-[#111827]">
            {title} — Component Flow
          </p>
        </div>
        <span className="rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-1 font-mono-tech text-[10px] font-medium text-[#2563EB]">
          Verified Stack
        </span>
      </div>

      <div
        className={`mt-5 grid gap-4 ${
          nodes.length === 4 ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4' : 'grid-cols-1 md:grid-cols-3'
        }`}
      >
        {nodes.map((node, index) => (
          <motion.div
            key={node.id}
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={
              prefersReduced
                ? { duration: 0 }
                : { duration: 0.42, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }
            }
            whileHover={prefersReduced ? undefined : { y: -3 }}
            className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-white p-4 transition-colors hover:border-[#2563EB]/45"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#2563EB]">
                0{index + 1} · {node.layer}
              </span>
              {index < nodes.length - 1 && (
                <ArrowRight className="hidden h-3.5 w-3.5 text-[#2563EB]/70 sm:block" />
              )}
            </div>
            <h3 className="mt-2 text-sm font-bold text-[#111827]">{node.label}</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">{node.detail}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
