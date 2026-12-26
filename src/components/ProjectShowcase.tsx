import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useScroll,
  useTransform,
} from 'framer-motion'
import {
  ArrowUpRight,
  Code2,
  ExternalLink,
  Layers,
  Minimize2,
  MonitorPlay,
  Plus,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { portfolioData, type ProjectEntry } from '../data/portfolio'
import { Magnetic, MaskedReveal } from './MotionPrimitives'
import { useLenis } from './SmoothScrollProvider'

const WEIGHTED_SPRING = {
  type: 'spring' as const,
  stiffness: 255,
  damping: 32,
  mass: 0.92,
}

interface ProjectCardProps {
  project: ProjectEntry
  index: number
  isSelected: boolean
  onSelect: (project: ProjectEntry) => void
}

function ProjectCard({
  project,
  index,
  isSelected,
  onSelect,
}: ProjectCardProps) {
  const frameRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  })

  // GPU-only vertical parallax inside the 16:9 viewport frame
  const imageY = useTransform(scrollYProgress, [0, 1], ['-6.5%', '6.5%'])
  const isReversed = index % 2 === 1

  return (
    <motion.article
      layoutId={`project-card-${project.id}`}
      transition={WEIGHTED_SPRING}
      role="button"
      tabIndex={0}
      data-testid={`project-card-${project.id}`}
      aria-label={`Open ${project.title} case study`}
      onClick={() => onSelect(project)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onSelect(project)
        }
      }}
      className={`group relative cursor-pointer border border-white/[0.08] bg-[#111114] transition-colors duration-300 hover:border-white/[0.18] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#e2b96f]/70 ${
        isSelected ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* 16:9 Parallax Preview Frame */}
        <div
          ref={frameRef}
          className={`relative border-b border-white/[0.08] bg-[#09090c] lg:col-span-7 lg:border-b-0 ${
            isReversed
              ? 'lg:order-2 lg:border-l lg:border-white/[0.08]'
              : 'lg:order-1 lg:border-r lg:border-white/[0.08]'
          }`}
        >
          <motion.div
            layoutId={`project-media-${project.id}`}
            transition={WEIGHTED_SPRING}
            className="relative aspect-video w-full overflow-hidden bg-[#09090c]"
          >
            <motion.div
              style={{ y: imageY }}
              className="h-full w-full scale-[1.14] will-change-transform"
            >
              <img
                src={project.previewImage}
                alt={`${project.title} clinical interface preview`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
            </motion.div>

            {/* Restrained vignette & corner metadata overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709]/55 via-transparent to-transparent"
            />
            <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-2 border border-white/[0.09] bg-[#070709]/80 px-2.5 py-1 font-mono text-[10px] tracking-[0.18em] text-white/75 uppercase backdrop-blur-sm tabular-nums">
              <span className="h-1.5 w-1.5 rounded-full bg-[#e2b96f]" />
              <span>{project.status}</span>
            </div>
            <div className="pointer-events-none absolute right-3 bottom-3 border border-white/[0.08] bg-[#070709]/80 px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-white/55 uppercase backdrop-blur-sm tabular-nums">
              MOD {project.index} // {project.year}
            </div>
          </motion.div>
        </div>

        {/* Editorial Clinical Briefing Column */}
        <div
          className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-9 ${
            isReversed ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          <div>
            <div className="flex items-center justify-between gap-3 font-mono text-[10px] tracking-[0.2em] text-[#e2b96f]/85 uppercase tabular-nums">
              <span>{project.specialty}</span>
              <span className="text-white/35">{project.year}</span>
            </div>

            <motion.h3
              layoutId={`project-title-${project.id}`}
              transition={WEIGHTED_SPRING}
              className="mt-4 font-serif text-3xl font-normal tracking-[-0.02em] text-[#f5f5f7] sm:text-4xl"
            >
              {project.title}
            </motion.h3>

            <p className="mt-2.5 text-sm leading-relaxed text-white/72 sm:text-[15px]">
              {project.subtitle}
            </p>

            <p className="mt-5 border-t border-white/[0.08] pt-5 text-[13px] leading-relaxed text-white/52 line-clamp-3">
              {project.theProblem}
            </p>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="border border-white/[0.08] bg-[#070709] px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-white/50 uppercase"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
            <Magnetic>
              <span className="inline-flex items-center gap-2 border border-white/[0.1] bg-[#070709] px-3.5 py-2 font-mono text-[11px] tracking-[0.18em] text-[#f5f5f7] uppercase transition-colors group-hover:border-[#e2b96f]/55 group-hover:text-[#e2b96f]">
                <span>Dive Deeper</span>
                <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.75] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Magnetic>

            <div className="flex items-center gap-2">
              <Magnetic strength={0.14}>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(event) => event.stopPropagation()}
                  className="inline-flex items-center gap-1.5 border border-white/[0.08] bg-[#070709]/60 px-2.5 py-2 font-mono text-[10px] tracking-[0.16em] text-white/48 uppercase transition-colors hover:border-white/[0.2] hover:text-white/90"
                >
                  <Code2 className="h-3 w-3 stroke-[1.5]" />
                  <span>Source</span>
                </a>
              </Magnetic>

              <Magnetic strength={0.14}>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(event) => event.stopPropagation()}
                  className="inline-flex items-center gap-1.5 border border-white/[0.08] bg-[#070709]/60 px-2.5 py-2 font-mono text-[10px] tracking-[0.16em] text-white/48 uppercase transition-colors hover:border-[#e2b96f]/45 hover:text-[#f7e4b6]"
                >
                  <span>Live</span>
                  <ExternalLink className="h-3 w-3 stroke-[1.5]" />
                </a>
              </Magnetic>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  )
}

export function ProjectShowcase() {
  const lenis = useLenis()
  const [selectedProject, setSelectedProject] = useState<ProjectEntry | null>(
    null,
  )
  const [showLiveEmbed, setShowLiveEmbed] = useState(false)
  const [iframeLoaded, setIframeLoaded] = useState(false)

  // Pause Lenis smooth scrolling & lock body scroll cleanly while modal is open
  useEffect(() => {
    if (!selectedProject) return

    lenis?.stop()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      lenis?.start()
    }
  }, [selectedProject, lenis])

  const handleOpenProject = (project: ProjectEntry) => {
    setShowLiveEmbed(false)
    setIframeLoaded(false)
    setSelectedProject(project)
  }

  const handleCloseProject = () => {
    setSelectedProject(null)
  }

  return (
    <section
      id="tools"
      aria-labelledby="heading-tools"
      className="relative z-10 border-t border-b border-white/[0.08] bg-[#070709] px-6 py-24 sm:px-10 md:py-32"
    >
      <LayoutGroup>
        <div className="mx-auto max-w-6xl">
          {/* Section Header */}
          <div className="mb-14 flex flex-col justify-between gap-5 border-b border-white/[0.08] pb-7 md:flex-row md:items-end">
            <div>
              <MaskedReveal>
                <p className="font-mono text-[11px] tracking-[0.22em] text-[#e2b96f]/85 uppercase tabular-nums">
                  CH. 02 // CLINICAL TOOLS &amp; SIMULATORS
                </p>
              </MaskedReveal>
              <MaskedReveal delay={0.08}>
                <h2
                  id="heading-tools"
                  className="mt-2.5 font-serif text-4xl font-normal tracking-[-0.02em] text-[#f5f5f7] sm:text-5xl"
                >
                  Spatial Instruments for Modern Medical Training
                </h2>
              </MaskedReveal>
            </div>
            <MaskedReveal delay={0.14}>
              <p className="max-w-sm font-sans text-sm leading-relaxed text-white/55">
                Select any module to expand its clinical rationale, underlying
                simulation architecture, and live interactive environment.
              </p>
            </MaskedReveal>
          </div>

          {/* Editorial Split-Screen Project Cards */}
          <div className="flex flex-col gap-10 md:gap-12">
            {portfolioData.projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                isSelected={selectedProject?.id === project.id}
                onSelect={handleOpenProject}
              />
            ))}

            {/* Next Module in Development — Extensible Ghost Card */}
            <div
              aria-label="Next module in development"
              className="grid grid-cols-1 border border-dashed border-white/[0.12] bg-[#111114]/35 lg:grid-cols-12"
            >
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-9">
                <div>
                  <div className="flex items-center gap-2.5 font-mono text-[10px] tracking-[0.22em] text-white/40 uppercase tabular-nums">
                    <span className="inline-flex h-4 w-4 items-center justify-center border border-white/[0.14] text-white/45">
                      <Plus className="h-2.5 w-2.5 stroke-[1.75]" />
                    </span>
                    <span>MODULE 03 // PIPELINE SLOT</span>
                  </div>

                  <h3 className="mt-4 font-serif text-3xl font-normal tracking-[-0.02em] text-white/75">
                    Next Module in Development
                  </h3>
                  <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-white/45">
                    Additional electrophysiology mapping visualizations and
                    bedside clinical simulators are currently in active
                    prototyping—engineered to plug directly into this showcase.
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3 font-mono text-[10px] tracking-[0.16em] text-white/35 uppercase tabular-nums">
                  <span>STATUS: SCOPING</span>
                  <span className="text-white/15">·</span>
                  <span>TARGET: 12-LEAD VECTORCARDIOGRAPHY</span>
                </div>
              </div>

              <div className="hidden items-center justify-center border-l border-dashed border-white/[0.08] bg-[#09090c]/55 p-8 lg:col-span-5 lg:flex">
                <div className="flex h-full min-h-[168px] w-full flex-col items-center justify-center border border-white/[0.05] px-6 text-center">
                  <div className="h-10 w-10 rounded-full border border-dashed border-white/[0.14] p-2.5 text-white/30">
                    <Layers className="h-full w-full stroke-[1.25]" />
                  </div>
                  <p className="mt-3 font-mono text-[10px] tracking-[0.2em] text-white/32 uppercase">
                    AWAITING CLINICAL DEPLOYMENT
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Screen Shared-Element Case Study Drawer/Modal */}
        <AnimatePresence>
          {selectedProject && (
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby={`modal-title-${selectedProject.id}`}
              data-testid="case-study-modal"
              className="fixed inset-0 z-[70] flex items-center justify-center p-0 sm:p-4 md:p-6"
            >
              {/* Dimmed obsidian backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                onClick={handleCloseProject}
                className="absolute inset-0 bg-[#070709]/88 backdrop-blur-md"
              />

              {/* Expanded Shared-Element Case Study Container */}
              <motion.article
                layoutId={`project-card-${selectedProject.id}`}
                transition={WEIGHTED_SPRING}
                className="relative z-10 flex h-full w-full max-w-6xl flex-col overflow-hidden border border-white/[0.1] bg-[#0d0d11] shadow-[0_32px_96px_rgba(0,0,0,0.8)] sm:max-h-[92vh]"
              >
                {/* Sticky Modal Header */}
                <div className="flex shrink-0 items-center justify-between gap-4 border-b border-white/[0.08] bg-[#111114]/95 px-5 py-3.5 backdrop-blur-md sm:px-7">
                  <div className="flex min-w-0 items-center gap-3 font-mono text-[10px] tracking-[0.18em] uppercase tabular-nums sm:text-[11px]">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#e2b96f]" />
                    <span className="truncate text-[#e2b96f]/90">
                      {selectedProject.specialty}
                    </span>
                    <span className="hidden text-white/20 sm:inline">·</span>
                    <span className="hidden text-white/45 sm:inline">
                      {selectedProject.year}
                    </span>
                    <span className="hidden text-white/20 md:inline">·</span>
                    <span className="hidden text-white/45 md:inline">
                      {selectedProject.status}
                    </span>
                  </div>

                  <div className="flex shrink-0 items-center gap-2.5">
                    <Magnetic strength={0.14}>
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hidden items-center gap-1.5 border border-white/[0.1] bg-[#070709] px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-white/65 uppercase transition-colors hover:border-white/[0.22] hover:text-[#f5f5f7] md:inline-flex"
                      >
                        <Code2 className="h-3.5 w-3.5 stroke-[1.5]" />
                        <span>Source</span>
                      </a>
                    </Magnetic>

                    <Magnetic strength={0.14}>
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hidden items-center gap-1.5 border border-white/[0.1] bg-[#070709] px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-white/75 uppercase transition-colors hover:border-[#e2b96f]/50 hover:text-[#f5f5f7] sm:inline-flex"
                      >
                        <span>Launch Live</span>
                        <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.6]" />
                      </a>
                    </Magnetic>

                    <Magnetic strength={0.14}>
                      <button
                        type="button"
                        data-testid="modal-close"
                        onClick={handleCloseProject}
                        className="inline-flex cursor-pointer items-center gap-2 border border-white/[0.14] bg-[#17171c] px-3 py-1.5 font-mono text-[10px] tracking-[0.18em] text-[#f5f5f7] uppercase transition-colors hover:border-[#e2b96f]/60 hover:bg-[#1e1e25]"
                      >
                        <Minimize2 className="h-3.5 w-3.5 stroke-[1.6] text-[#e2b96f]" />
                        <span>ESC / Zoom Out</span>
                      </button>
                    </Magnetic>
                  </div>
                </div>

                {/* Scrollable Deep-Dive Story Body (independent of paused Lenis) */}
                <div
                  data-lenis-prevent
                  data-testid="modal-scroll-container"
                  className="flex-1 overflow-y-auto overscroll-contain"
                >
                  <div className="mx-auto max-w-5xl px-5 py-8 sm:px-8 sm:py-10 md:px-10 md:py-12">
                    {/* Case Study Title Block */}
                    <div className="mb-8">
                      <motion.h3
                        id={`modal-title-${selectedProject.id}`}
                        layoutId={`project-title-${selectedProject.id}`}
                        transition={WEIGHTED_SPRING}
                        className="font-serif text-4xl font-normal tracking-[-0.02em] text-[#f5f5f7] sm:text-5xl md:text-6xl"
                      >
                        {selectedProject.title}
                      </motion.h3>
                      <p className="mt-3 max-w-3xl text-base leading-relaxed text-white/70 sm:text-lg">
                        {selectedProject.subtitle}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {selectedProject.stack.map((tech) => (
                          <span
                            key={tech}
                            className="border border-white/[0.08] bg-[#111114] px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-white/55 uppercase"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Shared-Element Expanded 16:9 Media Showcase */}
                    <motion.div
                      layoutId={`project-media-${selectedProject.id}`}
                      transition={WEIGHTED_SPRING}
                      className="overflow-hidden border border-white/[0.08] bg-[#09090c]"
                    >
                      <img
                        src={selectedProject.previewImage}
                        alt={`${selectedProject.title} workstation view`}
                        className="aspect-video w-full object-cover"
                      />
                    </motion.div>

                    {/* Story Content Fade-In */}
                    <motion.div
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{
                        duration: 0.36,
                        delay: 0.1,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="mt-12 space-y-12"
                    >
                      {/* Narrative Section 1: The Clinical Gap */}
                      <section className="grid grid-cols-1 gap-6 border-t border-white/[0.08] pt-10 md:grid-cols-12">
                        <div className="md:col-span-4">
                          <p className="font-mono text-[10px] tracking-[0.22em] text-[#e2b96f]/85 uppercase tabular-nums">
                            01 // CLINICAL BOTTLENECK
                          </p>
                          <h4 className="mt-2 font-serif text-3xl font-normal tracking-[-0.015em] text-[#f5f5f7]">
                            The Clinical Gap
                          </h4>
                        </div>
                        <div className="md:col-span-8">
                          <p className="text-[15px] leading-[1.8] text-white/75 sm:text-base">
                            {selectedProject.theProblem}
                          </p>
                        </div>
                      </section>

                      {/* Narrative Section 2: How It Works */}
                      <section className="grid grid-cols-1 gap-6 border-t border-white/[0.08] pt-10 md:grid-cols-12">
                        <div className="md:col-span-4">
                          <p className="font-mono text-[10px] tracking-[0.22em] text-[#e2b96f]/85 uppercase tabular-nums">
                            02 // SYSTEM ARCHITECTURE
                          </p>
                          <h4 className="mt-2 font-serif text-3xl font-normal tracking-[-0.015em] text-[#f5f5f7]">
                            How It Works
                          </h4>
                        </div>
                        <div className="space-y-6 md:col-span-8">
                          <p className="text-[15px] leading-[1.8] text-white/75 sm:text-base">
                            {selectedProject.theArchitecture}
                          </p>

                          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                            {selectedProject.keyFeatures.map((feature, idx) => (
                              <div
                                key={feature}
                                className="flex items-start gap-3 border border-white/[0.08] bg-[#111114] p-4"
                              >
                                <span className="mt-0.5 shrink-0 font-mono text-[10px] tracking-[0.18em] text-[#e2b96f]/85 tabular-nums">
                                  0{idx + 1}
                                </span>
                                <p className="text-[13px] leading-relaxed text-white/78">
                                  {feature}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </section>

                      {/* Narrative Section 3: Live Interactive Preview */}
                      <section className="border-t border-white/[0.08] pt-10">
                        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                          <div>
                            <p className="font-mono text-[10px] tracking-[0.22em] text-[#e2b96f]/85 uppercase tabular-nums">
                              03 // DEPLOYMENT SANDBOX
                            </p>
                            <h4 className="mt-2 font-serif text-3xl font-normal tracking-[-0.015em] text-[#f5f5f7]">
                              Live Interactive Preview
                            </h4>
                          </div>

                          <div className="flex flex-wrap items-center gap-2.5">
                            <Magnetic strength={0.14}>
                              <button
                                type="button"
                                data-testid="toggle-live-preview"
                                onClick={() => {
                                  setShowLiveEmbed((prev) => !prev)
                                  setIframeLoaded(false)
                                }}
                                className={`inline-flex cursor-pointer items-center gap-2 border px-3.5 py-2 font-mono text-[10px] tracking-[0.16em] uppercase transition-colors ${
                                  showLiveEmbed
                                    ? 'border-[#34d399]/50 bg-[#34d399]/10 text-[#34d399]'
                                    : 'border-[#e2b96f]/50 bg-[#e2b96f]/12 text-[#f7e4b6] hover:bg-[#e2b96f]/20'
                                }`}
                              >
                                <MonitorPlay className="h-3.5 w-3.5 stroke-[1.6]" />
                                <span>
                                  {showLiveEmbed
                                    ? 'Close Live Interactive App'
                                    : 'Load Live Interactive App'}
                                </span>
                              </button>
                            </Magnetic>

                            <Magnetic strength={0.14}>
                              <a
                                href={selectedProject.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 border border-white/[0.12] bg-[#111114] px-3.5 py-2 font-mono text-[10px] tracking-[0.16em] text-[#ededf0] uppercase transition-colors hover:border-[#e2b96f]/55 hover:text-white"
                              >
                                <span>Open Fullscreen</span>
                                <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.75]" />
                              </a>
                            </Magnetic>

                            <Magnetic strength={0.14}>
                              <a
                                href={selectedProject.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 border border-white/[0.1] bg-[#070709] px-3.5 py-2 font-mono text-[10px] tracking-[0.16em] text-white/65 uppercase transition-colors hover:border-white/[0.22] hover:text-white"
                              >
                                <Code2 className="h-3.5 w-3.5 stroke-[1.5]" />
                                <span>Source</span>
                              </a>
                            </Magnetic>
                          </div>
                        </div>

                        <div className="mt-6 border border-white/[0.08] bg-[#111114]">
                          {showLiveEmbed ? (
                            <div>
                              <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] bg-[#09090c] px-4 py-2 font-mono text-[10px] tracking-[0.14em]">
                                <div className="flex min-w-0 items-center gap-2.5">
                                  <span
                                    className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                                      iframeLoaded
                                        ? 'bg-[#34d399]'
                                        : 'bg-[#e2b96f] animate-pulse'
                                    }`}
                                  />
                                  <span className="truncate text-white/55">
                                    {selectedProject.liveUrl}
                                  </span>
                                </div>

                                <div className="flex shrink-0 items-center gap-3">
                                  <span className="hidden text-white/40 uppercase sm:inline">
                                    {iframeLoaded ? 'LIVE' : 'LOADING…'}
                                  </span>
                                  <a
                                    href={selectedProject.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    data-testid="iframe-open-fullscreen"
                                    className="inline-flex items-center gap-1 border border-white/[0.12] bg-[#111114] px-2.5 py-1 text-[10px] tracking-[0.14em] text-[#f5f5f7] uppercase transition-colors hover:border-[#e2b96f]/60 hover:text-[#f7e4b6]"
                                  >
                                    <span>Open Fullscreen</span>
                                    <ArrowUpRight className="h-3 w-3 stroke-[1.7]" />
                                  </a>
                                </div>
                              </div>

                              <div className="relative aspect-[16/10] w-full bg-[#070709]">
                                {!iframeLoaded && (
                                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 px-6 text-center font-mono text-[11px] tracking-[0.18em] text-white/45 uppercase">
                                    <span>
                                      Initializing {selectedProject.title}…
                                    </span>
                                    <span className="text-[10px] tracking-[0.12em] text-white/30 normal-case">
                                      If the embedded view is restricted by your
                                      browser, use Open Fullscreen above.
                                    </span>
                                  </div>
                                )}
                                <iframe
                                  src={selectedProject.liveUrl}
                                  title={`${selectedProject.title} live interactive app`}
                                  data-testid="live-app-iframe"
                                  onLoad={() => setIframeLoaded(true)}
                                  className="relative z-10 h-full w-full border-0 bg-[#070709]"
                                  loading="lazy"
                                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-downloads"
                                />
                              </div>

                              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] bg-[#09090c] px-4 py-2 font-mono text-[10px] tracking-[0.1em] text-white/40">
                                <span>
                                  Embedded 16:10 sandbox · Click inside to
                                  interact
                                </span>
                                <a
                                  href={selectedProject.liveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-white/60 underline decoration-white/20 underline-offset-4 transition-colors hover:text-[#f7e4b6]"
                                >
                                  Prefer full viewport? Open on Vercel ↗
                                </a>
                              </div>
                            </div>
                          ) : (
                            <div className="flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
                              <div>
                                <p className="font-mono text-[11px] tracking-[0.16em] text-white/75 uppercase">
                                  On-Demand Live Deployment Sandbox
                                </p>
                                <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-white/50 sm:text-[13px]">
                                  Click{' '}
                                  <span className="text-white/80">
                                    Load Live Interactive App
                                  </span>{' '}
                                  to mount {selectedProject.title} directly in a
                                  16:10 viewport, or open it fullscreen on
                                  Vercel.
                                </p>
                              </div>
                              <span className="shrink-0 font-mono text-[10px] tracking-[0.14em] text-white/40">
                                {selectedProject.liveUrl.replace('https://', '')}
                              </span>
                            </div>
                          )}
                        </div>
                      </section>

                      {/* Bottom Return Action */}
                      <div className="flex items-center justify-between border-t border-white/[0.08] pt-8">
                        <p className="font-mono text-[10px] tracking-[0.18em] text-white/35 uppercase tabular-nums">
                          MOD {selectedProject.index} // END OF CASE STUDY
                        </p>
                        <button
                          type="button"
                          onClick={handleCloseProject}
                          className="inline-flex cursor-pointer items-center gap-2 border border-white/[0.12] bg-[#111114] px-4 py-2 font-mono text-[10px] tracking-[0.18em] text-white/80 uppercase transition-colors hover:border-[#e2b96f]/55 hover:text-white"
                        >
                          <Minimize2 className="h-3.5 w-3.5 stroke-[1.6] text-[#e2b96f]" />
                          <span>Zoom Out to Showcase</span>
                        </button>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.article>
            </div>
          )}
        </AnimatePresence>
      </LayoutGroup>
    </section>
  )
}
