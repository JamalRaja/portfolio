import { motion } from 'framer-motion'
import { portfolioData } from '../data/portfolio'
import { CLINICAL_EASE, MaskedReveal } from './MotionPrimitives'
import { useLenis } from './SmoothScrollProvider'

export function ResearchSection() {
  const lenis = useLenis()
  const { research } = portfolioData

  const handleJumpContact = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById('contact')
    if (!target) return
    event.preventDefault()
    if (lenis) {
      lenis.scrollTo(target)
    } else {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="research"
      aria-labelledby="heading-research"
      className="relative z-10 border-b border-white/[0.08] bg-[#070709] px-6 py-24 sm:px-10 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 flex flex-col items-center border-b border-white/[0.08] pb-7 text-center">
          <MaskedReveal>
            <p className="font-mono text-[11px] tracking-[0.22em] text-[#e2b96f]/85 uppercase tabular-nums">
              CH. 04 // SCHOLARSHIP &amp; ADVISORY LEDGER
            </p>
          </MaskedReveal>
          <MaskedReveal delay={0.08}>
            <h2
              id="heading-research"
              className="mt-2.5 font-serif text-4xl font-normal tracking-[-0.02em] text-[#f5f5f7] sm:text-5xl"
            >
              Academic Inquiry &amp; Clinical Outcomes
            </h2>
          </MaskedReveal>
          <MaskedReveal delay={0.14}>
            <a
              href="#contact"
              onClick={handleJumpContact}
              className="mt-5 inline-flex items-center gap-2.5 border border-white/[0.09] bg-[#111114] px-3.5 py-1.5 font-mono text-[10px] tracking-[0.18em] text-white/70 uppercase transition-colors hover:border-[#34d399]/45 hover:text-[#f5f5f7]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" />
              <span>Open to Research Opportunities · Cardiac EP &amp; MedEd</span>
            </a>
          </MaskedReveal>
        </div>

        <div className="divide-y divide-white/[0.08] border border-white/[0.08] bg-[#111114]">
          {research.map((entry, idx) => (
            <motion.article
              key={entry.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.58,
                delay: idx * 0.06,
                ease: CLINICAL_EASE,
              }}
              className="grid grid-cols-1 gap-4 p-6 transition-colors duration-300 hover:bg-[#151519] sm:p-8 lg:grid-cols-12 lg:gap-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 lg:col-span-3 lg:flex-col lg:items-start lg:justify-start">
                <div className="flex items-center gap-2.5 font-mono text-[10px] tracking-[0.2em] uppercase tabular-nums">
                  <span className="text-[#e2b96f]/85">{entry.index}</span>
                  <span className="text-white/20">/</span>
                  <span className="text-white/45">{entry.year}</span>
                </div>
                <span className="inline-flex items-center gap-1.5 border border-white/[0.08] bg-[#070709] px-2.5 py-1 font-mono text-[9.5px] tracking-[0.16em] text-[#34d399]/85 uppercase lg:mt-3">
                  <span className="h-1 w-1 rounded-full bg-[#34d399]" />
                  <span>{entry.status}</span>
                </span>
              </div>

              <div className="lg:col-span-9">
                <h3 className="font-serif text-2xl font-normal leading-snug tracking-[-0.015em] text-[#f5f5f7] sm:text-[1.75rem]">
                  {entry.title}
                </h3>
                <p className="mt-2 font-mono text-[11px] tracking-[0.06em] text-[#e2b96f]/75">
                  {entry.venue} · {entry.role}
                </p>
                <p className="mt-3.5 max-w-3xl text-sm leading-relaxed text-white/60">
                  {entry.abstract}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
