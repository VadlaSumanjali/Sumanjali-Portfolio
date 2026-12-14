import { Building2, LineChart, Lock, Mic, ShieldCheck, Workflow } from 'lucide-react'

interface ProjectSystemPreviewProps {
  type: 'finsight' | 'voxa' | 'civicsphere' | 'bank'
}

export function ProjectSystemPreview({ type }: ProjectSystemPreviewProps) {
  if (type === 'finsight') {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#F8FAFC] p-4 sm:p-5">
        <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-2.5">
          <div className="flex items-center gap-2">
            <LineChart className="h-3.5 w-3.5 text-[#2563EB]" />
            <span className="font-mono-tech text-[11px] font-semibold text-[#111827]">
              FinSightAI · Multi-Agent Pipeline
            </span>
          </div>
          <span className="rounded-full border border-[#2563EB]/25 bg-[#EFF6FF] px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold text-[#2563EB]">
            Runnable MVP
          </span>
        </div>

        <div className="my-auto grid grid-cols-3 gap-2.5 py-3">
          <div className="rounded-xl border border-[#E5E7EB] bg-white p-3">
            <span className="font-mono-tech text-[10px] font-medium text-[#2563EB]">PARSE</span>
            <p className="mt-1 text-xs font-semibold text-[#111827]">PyMuPDF + RAG</p>
          </div>
          <div className="rounded-xl border border-[#E5E7EB] bg-white p-3">
            <span className="font-mono-tech text-[10px] font-medium text-[#2563EB]">AGENTS</span>
            <p className="mt-1 text-xs font-semibold text-[#111827]">Metrics &amp; Risks</p>
          </div>
          <div className="rounded-xl border border-[#E5E7EB] bg-white p-3">
            <span className="font-mono-tech text-[10px] font-medium text-[#2563EB]">EXPORT</span>
            <p className="mt-1 text-xs font-semibold text-[#111827]">PDF Reports</p>
          </div>
        </div>

        <div className="border-t border-[#E5E7EB] pt-2.5 font-mono-tech text-[10px] text-[#64748B]">
          Architecture schematic — FastAPI · React · MongoDB · Docker
        </div>
      </div>
    )
  }

  if (type === 'voxa') {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#F8FAFC] p-4 sm:p-5">
        <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-2.5">
          <div className="flex items-center gap-2">
            <Mic className="h-3.5 w-3.5 text-[#2563EB]" />
            <span className="font-mono-tech text-[11px] font-semibold text-[#111827]">
              Voxa Desktop Prototype
            </span>
          </div>
          <span className="rounded-full bg-[#2563EB] px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold text-white">
            In Development
          </span>
        </div>

        <div className="my-auto grid grid-cols-3 gap-2.5 py-3">
          <div className="rounded-xl border border-[#E5E7EB] bg-white p-3">
            <span className="font-mono-tech text-[10px] font-medium text-[#2563EB]">UI</span>
            <p className="mt-1 text-xs font-semibold text-[#111827]">React + JS</p>
          </div>
          <div className="rounded-xl border border-[#E5E7EB] bg-white p-3">
            <span className="font-mono-tech text-[10px] font-medium text-[#2563EB]">SHELL</span>
            <p className="mt-1 text-xs font-semibold text-[#111827]">Electron</p>
          </div>
          <div className="rounded-xl border border-[#E5E7EB] bg-white p-3">
            <span className="font-mono-tech text-[10px] font-medium text-[#2563EB]">FOCUS</span>
            <p className="mt-1 text-xs font-semibold text-[#111827]">Voice Tasks</p>
          </div>
        </div>

        <div className="border-t border-[#E5E7EB] pt-2.5 font-mono-tech text-[10px] text-[#64748B]">
          Prototype architecture diagram — active development
        </div>
      </div>
    )
  }

  if (type === 'bank') {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#F8FAFC] p-4 sm:p-5">
        <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-2.5">
          <div className="flex items-center gap-2">
            <Lock className="h-3.5 w-3.5 text-[#2563EB]" />
            <span className="font-mono-tech text-[11px] font-semibold text-[#111827]">
              BankAccount.java · BankProcessor
            </span>
          </div>
          <span className="rounded-full border border-[#E5E7EB] bg-white px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold text-[#64748B]">
            Core Java · OOP
          </span>
        </div>

        <div className="my-auto grid grid-cols-2 gap-2.5 py-3">
          <div className="rounded-xl border border-[#E5E7EB] bg-white p-3">
            <span className="font-mono-tech text-[10px] font-medium text-[#2563EB]">STATE</span>
            <p className="mt-1 font-mono-tech text-[11px] text-[#64748B]">
              private accountNumber, balance
            </p>
          </div>
          <div className="rounded-xl border border-[#E5E7EB] bg-white p-3">
            <span className="font-mono-tech text-[10px] font-medium text-[#2563EB]">METHODS</span>
            <p className="mt-1 font-mono-tech text-[11px] text-[#64748B]">
              deposit(), withDraw(), getBalance()
            </p>
          </div>
        </div>

        <div className="border-t border-[#E5E7EB] pt-2.5 font-mono-tech text-[10px] text-[#64748B]">
          Verified Core Java OOP classes — VadlaSumanjali/javaEclipse
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#F8FAFC] p-4 sm:p-5">
      <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-2.5">
        <div className="flex items-center gap-2">
          <Building2 className="h-3.5 w-3.5 text-[#2563EB]" />
          <span className="font-mono-tech text-[11px] font-semibold text-[#111827]">
            CivicSphere · Spring Boot 3.3.5
          </span>
        </div>
        <span className="rounded-full border border-[#2563EB]/25 bg-[#EFF6FF] px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold text-[#2563EB]">
          Java 21 · REST API
        </span>
      </div>

      <div className="my-auto grid grid-cols-2 gap-2.5 py-3">
        <div className="rounded-xl border border-[#E5E7EB] bg-white p-3">
          <div className="flex items-center gap-1 font-mono-tech text-[10px] font-medium text-[#2563EB]">
            <ShieldCheck className="h-3 w-3" />
            <span>Citizen &amp; Admin</span>
          </div>
          <p className="mt-1 font-mono-tech text-[11px] text-[#64748B]">
            RBAC workflows &amp; complaint tracking
          </p>
        </div>

        <div className="rounded-xl border border-[#E5E7EB] bg-white p-3">
          <div className="flex items-center gap-1 font-mono-tech text-[10px] font-medium text-[#2563EB]">
            <Workflow className="h-3 w-3" />
            <span>Recurrence Engine</span>
          </div>
          <p className="mt-1 font-mono-tech text-[11px] text-[#64748B]">
            Category, GPS proximity &amp; similarity
          </p>
        </div>
      </div>

      <div className="border-t border-[#E5E7EB] pt-2.5 font-mono-tech text-[10px] text-[#64748B]">
        Verified source architecture — JSON file storage &amp; Render Dockerfile
      </div>
    </div>
  )
}
