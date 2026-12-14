import { ArrowUp, ArrowUpRight, Mail } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from '../../assets/icons/BrandIcons'
import { PROFILE } from '../../data/profile'
import { Container } from '../layout/Container'

interface FooterProps {
  onBackToTop: () => void
}

export function Footer({ onBackToTop }: FooterProps) {
  return (
    <footer className="border-t border-white/15 bg-[#111827] py-7 text-white">
      <Container>
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-white/75">
            © 2026 {PROFILE.name} · {PROFILE.role}
          </div>

          <div className="flex flex-wrap items-center gap-5 md:pr-24">
            <a
              href={PROFILE.contact.emailHref}
              className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-white/80 transition-colors hover:text-white"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Email Me</span>
            </a>

            <a
              href={PROFILE.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Vadla Sumanjali LinkedIn profile (opens in a new tab)"
              className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-white/80 transition-colors hover:text-white"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>

            <a
              href={PROFILE.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Vadla Sumanjali GitHub profile (opens in a new tab)"
              className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-white/80 transition-colors hover:text-white"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>

            <button
              type="button"
              onClick={onBackToTop}
              className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#EFF6FF] transition-colors hover:text-white"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </Container>
    </footer>
  )
}
