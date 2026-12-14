import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  ShieldAlert,
  Target,
  Wrench,
} from 'lucide-react'
import { useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { GitHubIcon } from '../../assets/icons/BrandIcons'
import { ImageMaskReveal } from '../../components/animations/ImageMaskReveal'
import { PageTransition } from '../../components/animations/PageTransition'
import { RevealText } from '../../components/animations/RevealText'
import { Container } from '../../components/layout/Container'
import { ProjectBlueprintVisual } from '../../components/Projects/ProjectBlueprintVisual'
import { ProjectSystemPreview } from '../../components/Projects/ProjectSystemPreview'
import { getProjectBySlug, PROJECTS } from '../../data/projects'

export function ProjectDetailsPage() {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const project = slug ? getProjectBySlug(slug) : undefined

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [slug])

  useEffect(() => {
    if (project) {
      document.title = `${project.title} — Case Study | Vadla Sumanjali`
    } else {
      document.title = 'Project Not Found | Vadla Sumanjali'
    }
    return () => {
      document.title = 'Vadla Sumanjali — Java Full Stack Developer'
    }
  }, [project])

  if (!project) {
    return (
      <PageTransition>
        <main className="bg-white py-28">
          <Container>
            <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#2563EB]">
              404 / Project Not Found
            </span>
            <h1 className="font-display mt-4 text-4xl font-bold text-[#111827]">
              This project case study could not be found.
            </h1>
            <Link
              to="/"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Portfolio</span>
            </Link>
          </Container>
        </main>
      </PageTransition>
    )
  }

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug)
  const prevProject = PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length]
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length]

  return (
    <PageTransition>
      <main id="main-content" className="bg-white pb-20 pt-10 text-[#111827] sm:pt-14">
        <Container>
          {/* Consistent Breadcrumb Bar */}
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E7EB] pb-4">
            <button
              type="button"
              onClick={() => navigate('/', { state: { scrollTo: 'projects' } })}
              className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.14em] text-[#64748B] transition-colors hover:text-[#2563EB]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>All Projects</span>
            </button>

            <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-[#2563EB]">
              Case Study {project.index} / 0{PROJECTS.length}
            </span>
          </div>

          {/* Balanced Split Header + Controlled-Size Preview */}
          <header className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <div className="mb-4 inline-flex items-center rounded-full border border-[#2563EB]/25 bg-[#EFF6FF] px-3 py-1 font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[#2563EB]">
                {project.statusLabel}
              </div>

              <h1 className="font-anton text-4xl uppercase leading-[0.96] text-[#111827] sm:text-5xl">
                {project.title}
              </h1>
              <p className="mt-2 font-mono-tech text-xs font-medium uppercase tracking-wider text-[#2563EB]">
                {project.subtitle}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#64748B] sm:text-base">
                {project.conciseDescription}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                  >
                    <span>Open Live App</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-[#F8FAFC] px-5 py-2.5 text-xs font-semibold text-[#111827] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    <span>{project.githubLabel ?? 'GitHub'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                {project.backendUrl && (
                  <a
                    href={project.backendUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-5 py-2.5 text-xs font-semibold text-[#64748B] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
                  >
                    <span>Backend API</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              {project.coldStartNote && (
                <p className="mt-4 font-mono-tech text-[11px] text-[#64748B]">
                  Note: {project.coldStartNote}
                </p>
              )}
            </div>

            <figure className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] lg:col-span-6">
              <div className="aspect-[16/10] w-full overflow-hidden bg-white">
                {project.screenshot ? (
                  <ImageMaskReveal className="h-full w-full">
                    <img
                      src={project.screenshot}
                      alt={project.screenshotAlt ?? project.title}
                      className="h-full w-full object-cover object-top"
                    />
                  </ImageMaskReveal>
                ) : (
                  <ProjectSystemPreview type={project.previewType ?? 'civicsphere'} />
                )}
              </div>
              <figcaption className="border-t border-[#E5E7EB] bg-[#F8FAFC] px-4 py-2.5 font-mono-tech text-[10px] text-[#64748B]">
                {project.visualCaption}
              </figcaption>
            </figure>
          </header>

          {/* Problem & Objective */}
          <h2 className="sr-only">Case Study Breakdown</h2>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            <RevealText>
              <section className="h-full rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-6">
                <div className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
                  <ShieldAlert className="h-4 w-4" />
                  <span>Problem Being Solved</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:text-base">
                  {project.caseStudy.problem}
                </p>
              </section>
            </RevealText>

            <RevealText delay={0.05}>
              <section className="h-full rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-6">
                <div className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
                  <Target className="h-4 w-4" />
                  <span>Objective</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:text-base">
                  {project.caseStudy.objective}
                </p>
              </section>
            </RevealText>
          </div>

          {/* Architecture */}
          <RevealText>
            <section className="mt-8 rounded-xl border border-[#E5E7EB] bg-white p-6 sm:p-8">
              <div className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
                <Cpu className="h-4 w-4" />
                <span>Architecture</span>
              </div>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#64748B] sm:text-base">
                {project.caseStudy.architectureSummary}
              </p>

              <div className="mt-6">
                <ProjectBlueprintVisual
                  title={project.title}
                  nodes={project.caseStudy.architectureNodes}
                />
              </div>
            </section>
          </RevealText>

          {/* Technologies & Verified Features */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <section className="rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-6 lg:col-span-5">
              <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
                Technologies Used
              </span>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.caseStudy.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-[#E5E7EB] bg-white px-3 py-1.5 font-mono-tech text-xs font-medium text-[#111827]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>

            <section className="rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-6 lg:col-span-7">
              <div className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
                <CheckCircle2 className="h-4 w-4" />
                <span>Verified Features</span>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#64748B]">
                {project.caseStudy.verifiedFeatures.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Challenges & Status */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <section className="rounded-xl border border-[#E5E7EB] bg-white p-6 lg:col-span-7">
              <div className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
                <Wrench className="h-4 w-4" />
                <span>Challenges &amp; Solutions</span>
              </div>
              <div className="mt-4 space-y-4">
                {project.caseStudy.challengesAndSolutions.map((item) => (
                  <div
                    key={item.challenge}
                    className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-4"
                  >
                    <p className="text-xs font-semibold text-[#111827]">
                      Challenge:{' '}
                      <span className="font-normal text-[#64748B]">{item.challenge}</span>
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#111827]">
                      <span className="font-mono-tech text-xs font-semibold text-[#2563EB]">
                        Solution →{' '}
                      </span>
                      {item.solution}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="flex flex-col justify-between rounded-xl border border-[#2563EB]/25 bg-[#EFF6FF] p-6 lg:col-span-5">
              <div>
                <span className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-[#2563EB]">
                  Project Status
                </span>
                <h2 className="font-display mt-2 text-2xl font-bold text-[#111827]">
                  {project.statusLabel}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                  {project.caseStudy.currentStatus}
                </p>
              </div>

              <div className="mt-6 border-t border-[#E5E7EB] pt-4">
                <Link
                  to="/"
                  state={{ scrollTo: 'contact' }}
                  className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold text-[#2563EB] transition-colors hover:text-[#111827]"
                >
                  <span>Discuss this project</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </section>
          </div>

          <nav
            aria-label="Project case study navigation"
            className="mt-12 grid grid-cols-1 gap-4 border-t border-[#E5E7EB] pt-8 sm:grid-cols-2"
          >
            <Link
              to={`/projects/${prevProject.slug}`}
              className="group rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-5 transition-colors hover:border-[#2563EB]"
            >
              <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-wider text-[#64748B] group-hover:text-[#2563EB]">
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Previous Project</span>
              </span>
              <p className="font-display mt-1.5 text-lg font-bold text-[#111827]">
                {prevProject.title}
              </p>
            </Link>

            <Link
              to={`/projects/${nextProject.slug}`}
              className="group rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-5 text-right transition-colors hover:border-[#2563EB]"
            >
              <span className="inline-flex items-center justify-end gap-1.5 font-mono-tech text-[11px] uppercase tracking-wider text-[#64748B] group-hover:text-[#2563EB]">
                <span>Next Project</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
              <p className="font-display mt-1.5 text-lg font-bold text-[#111827]">
                {nextProject.title}
              </p>
            </Link>
          </nav>
        </Container>
      </main>
    </PageTransition>
  )
}
