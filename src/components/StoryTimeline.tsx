import {
  AnimatePresence,
  motion,
  useScroll,
} from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { portfolioData, type StoryBeat } from '../data/portfolio'
import { CLINICAL_EASE, MaskedReveal } from './MotionPrimitives'
import { useLenis } from './SmoothScrollProvider'

function StoryHighlightVisual({ beatId }: { beatId: StoryBeat['id'] }) {
  switch (beatId) {
    case 'foundations':
      return (
        <svg viewBox="0 0 480 340" className="h-full w-full" fill="none">
          <defs>
            <linearGradient id="hemoArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#34d399" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* Subtle calibration grid */}
          <g stroke="rgba(255,255,255,0.05)" strokeWidth="1">
            <line x1="44" y1="60" x2="440" y2="60" />
            <line x1="44" y1="120" x2="440" y2="120" />
            <line x1="44" y1="180" x2="440" y2="180" />
            <line x1="44" y1="240" x2="440" y2="240" />
            <line x1="120" y1="48" x2="120" y2="270" />
            <line x1="220" y1="48" x2="220" y2="270" />
            <line x1="320" y1="48" x2="320" y2="270" />
            <line x1="420" y1="48" x2="420" y2="270" />
          </g>
          {/* Axes */}
          <path
            d="M 44 48 L 44 268 L 442 268"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="1.2"
          />
          {/* Postprandial arterial/hemodynamic curve */}
          <path
            d="M 48 232 C 88 228 112 132 152 96 C 184 68 206 144 238 148 C 272 152 308 188 358 214 C 392 230 416 234 438 236 L 438 268 L 48 268 Z"
            fill="url(#hemoArea)"
          />
          <path
            d="M 48 232 C 88 228 112 132 152 96 C 184 68 206 144 238 148 C 272 152 308 188 358 214 C 392 230 416 234 438 236"
            stroke="#34d399"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Control baseline curve */}
          <path
            d="M 48 238 C 110 232 162 178 216 176 C 276 174 342 216 438 242"
            stroke="rgba(226,185,111,0.65)"
            strokeWidth="1.35"
            strokeDasharray="4 4"
          />
          {/* Data sample nodes */}
          <g fill="#a7f3d0">
            <circle cx="152" cy="96" r="4" />
            <circle cx="238" cy="148" r="3.5" />
            <circle cx="358" cy="214" r="3.5" />
          </g>
          {/* Clinical lab annotations */}
          <g
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9.5"
            letterSpacing="0.14em"
          >
            <text x="56" y="34" fill="rgba(52,211,153,0.9)">
              POSTPRANDIAL HEMODYNAMICS · R / PYTHON
            </text>
            <text x="164" y="88" fill="#ededf0">
              PEAK Δ AUGMENTATION
            </text>
            <text x="56" y="302" fill="rgba(255,255,255,0.45)">
              YORK BSc 4.0 GPA
            </text>
            <text
              x="438"
              y="302"
              textAnchor="end"
              fill="rgba(226,185,111,0.8)"
            >
              UOFT · JENKINS LAB
            </text>
          </g>
        </svg>
      )

    case 'wards':
      return (
        <svg viewBox="0 0 480 340" className="h-full w-full" fill="none">
          {/* Clinical bedside telemetry monitor schematic */}
          <rect
            x="36"
            y="42"
            width="408"
            height="122"
            fill="rgba(255,255,255,0.02)"
            stroke="rgba(255,255,255,0.1)"
          />
          <text
            x="52"
            y="64"
            fill="rgba(52,211,153,0.88)"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9.5"
            letterSpacing="0.16em"
          >
            ST. JOSEPH&apos;S UMC // MS3 INPATIENT TELEMETRY
          </text>
          {/* Crisp telemetry waveform */}
          <path
            d="M 52 122 L 96 122 Q 106 112 116 122 L 128 122 L 133 128 L 139 82 L 145 138 L 151 122 L 172 122 Q 186 104 202 122 L 266 122 Q 276 112 286 122 L 298 122 L 303 128 L 309 82 L 315 138 L 321 122 L 342 122 Q 356 104 372 122 L 428 122"
            stroke="#34d399"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />

          {/* Three structured clinical synthesis pillars */}
          <g>
            <rect
              x="36"
              y="184"
              width="126"
              height="108"
              fill="#0c0c10"
              stroke="rgba(255,255,255,0.1)"
            />
            <circle cx="54" cy="204" r="3" fill="#34d399" />
            <text
              x="64"
              y="207"
              fill="rgba(255,255,255,0.5)"
              fontFamily="IBM Plex Mono, monospace"
              fontSize="8.5"
              letterSpacing="0.14em"
            >
              CLERKSHIPS
            </text>
            <text
              x="50"
              y="238"
              fill="#f5f5f7"
              fontFamily="IBM Plex Mono, monospace"
              fontSize="11"
            >
              PATERSON, NJ
            </text>
            <text
              x="50"
              y="260"
              fill="rgba(255,255,255,0.42)"
              fontFamily="IBM Plex Mono, monospace"
              fontSize="9"
            >
              MS3 CORE ROTATIONS
            </text>

            <rect
              x="177"
              y="184"
              width="126"
              height="108"
              fill="#0c0c10"
              stroke="rgba(226,185,111,0.35)"
            />
            <circle cx="195" cy="204" r="3" fill="#e2b96f" />
            <text
              x="205"
              y="207"
              fill="rgba(226,185,111,0.85)"
              fontFamily="IBM Plex Mono, monospace"
              fontSize="8.5"
              letterSpacing="0.14em"
            >
              ADVISORY
            </text>
            <text
              x="191"
              y="238"
              fill="#f5f5f7"
              fontFamily="IBM Plex Mono, monospace"
              fontSize="11"
            >
              OPENEVIDENCE
            </text>
            <text
              x="191"
              y="260"
              fill="rgba(255,255,255,0.42)"
              fontFamily="IBM Plex Mono, monospace"
              fontSize="9"
            >
              LEARN ADVISORY GRP
            </text>

            <rect
              x="318"
              y="184"
              width="126"
              height="108"
              fill="#0c0c10"
              stroke="rgba(122,168,184,0.35)"
            />
            <circle cx="336" cy="204" r="3" fill="#7aa8b8" />
            <text
              x="346"
              y="207"
              fill="rgba(122,168,184,0.9)"
              fontFamily="IBM Plex Mono, monospace"
              fontSize="8.5"
              letterSpacing="0.14em"
            >
              RESEARCH
            </text>
            <text
              x="332"
              y="238"
              fill="#f5f5f7"
              fontFamily="IBM Plex Mono, monospace"
              fontSize="11"
            >
              SCS STUDY
            </text>
            <text
              x="332"
              y="260"
              fill="rgba(255,255,255,0.42)"
              fontFamily="IBM Plex Mono, monospace"
              fontSize="9"
            >
              DR. ANGELO SICA
            </text>
          </g>
        </svg>
      )

    case 'meded':
      return (
        <svg viewBox="0 0 480 340" className="h-full w-full" fill="none">
          {/* Dual spatial instrument schematic */}
          <rect
            x="32"
            y="42"
            width="200"
            height="248"
            fill="#0c0c10"
            stroke="rgba(255,255,255,0.1)"
          />
          <text
            x="46"
            y="66"
            fill="#e2b96f"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9.5"
            letterSpacing="0.16em"
          >
            01 // EP SANDBOX
          </text>
          <circle
            cx="132"
            cy="168"
            r="68"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="1"
          />
          <circle
            cx="132"
            cy="168"
            r="46"
            stroke="rgba(52,211,153,0.35)"
            strokeDasharray="3 4"
          />
          <path
            d="M 102 238 C 114 198 124 166 132 146"
            stroke="#e2b96f"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M 94 238 C 108 206 136 184 176 178"
            stroke="#7aa8b8"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <circle cx="132" cy="146" r="4" fill="#f7e4b6" />
          <circle cx="176" cy="178" r="3.5" fill="#9bd0e0" />
          <text
            x="46"
            y="272"
            fill="rgba(255,255,255,0.45)"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.5"
            letterSpacing="0.14em"
          >
            3D→2D FLUORO + EGM
          </text>

          <rect
            x="248"
            y="42"
            width="200"
            height="248"
            fill="#0c0c10"
            stroke="rgba(255,255,255,0.1)"
          />
          <text
            x="262"
            y="66"
            fill="#34d399"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9.5"
            letterSpacing="0.16em"
          >
            02 // BLADE &amp; BOARDS
          </text>
          {/* Decision tree + surgical vector */}
          <rect
            x="270"
            y="96"
            width="156"
            height="34"
            stroke="rgba(52,211,153,0.45)"
            fill="rgba(52,211,153,0.05)"
          />
          <text
            x="282"
            y="117"
            fill="#ededf0"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9"
          >
            CRITICAL VIEW SAFETY
          </text>
          <line
            x1="348"
            y1="130"
            x2="348"
            y2="154"
            stroke="rgba(52,211,153,0.45)"
          />
          <rect
            x="270"
            y="154"
            width="156"
            height="34"
            stroke="rgba(255,255,255,0.14)"
          />
          <text
            x="282"
            y="175"
            fill="rgba(255,255,255,0.75)"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9"
          >
            ANATOMY OVERLAYS
          </text>
          <line
            x1="348"
            y1="188"
            x2="348"
            y2="212"
            stroke="rgba(255,255,255,0.2)"
          />
          <rect
            x="270"
            y="212"
            width="156"
            height="34"
            stroke="rgba(226,185,111,0.4)"
          />
          <text
            x="282"
            y="233"
            fill="#f7e4b6"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9"
          >
            SHELF MASTERY GRAPH
          </text>
          <text
            x="262"
            y="272"
            fill="rgba(255,255,255,0.45)"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.5"
            letterSpacing="0.14em"
          >
            CLERKSHIP + OR PREP
          </text>
        </svg>
      )

    case 'next-chapter':
      return (
        <svg viewBox="0 0 480 340" className="h-full w-full" fill="none">
          {/* Top half: Pulsed-Field Ablation biphasic microsecond pulse train */}
          <text
            x="38"
            y="42"
            fill="rgba(52,211,153,0.9)"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9.5"
            letterSpacing="0.16em"
          >
            PFA // BIPHASIC MICROSECOND FIELD + HEMOLYSIS META-ANALYSIS
          </text>
          <rect
            x="38"
            y="56"
            width="404"
            height="100"
            fill="#0c0c10"
            stroke="rgba(255,255,255,0.1)"
          />
          <line
            x1="54"
            y1="106"
            x2="426"
            y2="106"
            stroke="rgba(255,255,255,0.1)"
          />
          {/* Biphasic square pulse bursts */}
          <path
            d="M 56 106 L 88 106 L 88 74 L 104 74 L 104 138 L 120 138 L 120 106 L 138 106 L 138 74 L 154 74 L 154 138 L 170 138 L 170 106 L 236 106 L 236 74 L 252 74 L 252 138 L 268 138 L 268 106 L 286 106 L 286 74 L 302 74 L 302 138 L 318 138 L 318 106 L 424 106"
            stroke="#34d399"
            strokeWidth="1.8"
            strokeLinejoin="miter"
          />
          <text
            x="414"
            y="74"
            textAnchor="end"
            fill="rgba(255,255,255,0.4)"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.5"
          >
            2.0 KV · μS TRAIN
          </text>

          {/* Bottom half: Meta-Analysis Forest Plot */}
          <rect
            x="38"
            y="174"
            width="404"
            height="128"
            fill="#0c0c10"
            stroke="rgba(255,255,255,0.1)"
          />
          {/* Line of no effect */}
          <line
            x1="240"
            y1="186"
            x2="240"
            y2="290"
            stroke="rgba(255,255,255,0.18)"
            strokeDasharray="3 3"
          />
          {/* Study CI bars */}
          <g stroke="rgba(255,255,255,0.5)" strokeWidth="1.2">
            <line x1="162" y1="204" x2="258" y2="204" />
            <rect x="205" y="200" width="8" height="8" fill="#ededf0" />

            <line x1="184" y1="226" x2="274" y2="226" />
            <rect x="224" y="222" width="9" height="9" fill="#ededf0" />

            <line x1="148" y1="248" x2="232" y2="248" />
            <rect x="186" y="244" width="10" height="10" fill="#7aa8b8" />
          </g>
          {/* Pooled effect diamond */}
          <polygon
            points="178,274 206,265 234,274 206,283"
            fill="rgba(52,211,153,0.28)"
            stroke="#34d399"
            strokeWidth="1.5"
          />
          <text
            x="54"
            y="277"
            fill="#34d399"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9"
            letterSpacing="0.14em"
          >
            POOLED EFFECT
          </text>
          <text
            x="426"
            y="277"
            textAnchor="end"
            fill="rgba(226,185,111,0.85)"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9"
            letterSpacing="0.14em"
          >
            2028 MATCH · IM → EP
          </text>
        </svg>
      )
  }
}

export function StoryTimeline() {
  const lenis = useLenis()
  const { storyBeats } = portfolioData
  const timelineRef = useRef<HTMLDivElement>(null)
  const beatRefs = useRef<(HTMLElement | null)[]>([])
  const [activeIndex, setActiveIndex] = useState(0)

  const { scrollY } = useScroll()
  const { scrollYProgress: railProgress } = useScroll({
    target: timelineRef,
    offset: ['start 58%', 'end 65%'],
  })

  // Track which chapter beat is centered in the viewport as the user scrolls
  useEffect(() => {
    const updateActiveBeat = () => {
      const triggerY = window.innerHeight * 0.46
      let nextIndex = 0

      beatRefs.current.forEach((node, idx) => {
        if (!node) return
        const rect = node.getBoundingClientRect()
        if (rect.top <= triggerY) {
          nextIndex = idx
        }
      })

      setActiveIndex((prev) => (prev === nextIndex ? prev : nextIndex))
    }

    updateActiveBeat()
    const unsubscribe = scrollY.on('change', updateActiveBeat)
    window.addEventListener('resize', updateActiveBeat, { passive: true })

    return () => {
      unsubscribe()
      window.removeEventListener('resize', updateActiveBeat)
    }
  }, [scrollY])

  const activeBeat = storyBeats[activeIndex] ?? storyBeats[0]

  const jumpToBeat = (index: number) => {
    const target = beatRefs.current[index]
    if (!target) return
    if (lenis) {
      lenis.scrollTo(target, { offset: -120 })
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  return (
    <section
      id="story"
      aria-labelledby="heading-story"
      className="relative z-10 border-b border-white/[0.08] bg-[#070709] px-6 py-24 sm:px-10 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header with Staggered Mask-Reveal Typography */}
        <div className="mb-14 flex flex-col justify-between gap-5 border-b border-white/[0.08] pb-7 md:flex-row md:items-end">
          <div>
            <MaskedReveal>
              <p className="font-mono text-[11px] tracking-[0.22em] text-[#34d399]/85 uppercase tabular-nums">
                CH. 03 // CLINICAL &amp; RESEARCH JOURNEY
              </p>
            </MaskedReveal>
            <MaskedReveal delay={0.08}>
              <h2
                id="heading-story"
                className="mt-2.5 font-serif text-4xl font-normal tracking-[-0.02em] text-[#f5f5f7] sm:text-5xl"
              >
                From Bench Hemodynamics to Intracardiac Mapping
              </h2>
            </MaskedReveal>
          </div>
          <MaskedReveal delay={0.14}>
            <p className="max-w-sm text-sm leading-relaxed text-white/55">
              Four chapters tracing quantitative physiology, inpatient
              clerkships, browser-native MedEd software, and the road to Cardiac
              Electrophysiology.
            </p>
          </MaskedReveal>
        </div>

        {/* Sticky 2-Column Scrollytelling Grid (Desktop Sticky / Mobile Clean Stack) */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* LEFT COLUMN (Desktop Sticky Visual & Large Editorial Chapter Numeral) */}
          <div className="hidden lg:col-span-5 lg:block">
            <div
              data-testid="story-sticky-panel"
              data-active-chapter={activeBeat.index}
              className="sticky top-24 space-y-5"
            >
              {/* Dynamic Editorial Chapter Number + Metadata */}
              <div className="border border-white/[0.08] bg-[#111114] p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeBeat.index}
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -20, opacity: 0 }}
                        transition={{ duration: 0.5, ease: CLINICAL_EASE }}
                        className="font-serif text-[5.25rem] leading-[0.88] tracking-[-0.04em] text-[#f5f5f7] tabular-nums"
                      >
                        {activeBeat.index}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <div className="text-right font-mono text-[10px] tracking-[0.18em] uppercase tabular-nums">
                    <div className="inline-flex items-center gap-2 text-[#34d399]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" />
                      <span>CHAPTER {activeBeat.index} / 04</span>
                    </div>
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={activeBeat.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.5, ease: CLINICAL_EASE }}
                        className="mt-2 text-white/55"
                      >
                        {activeBeat.title}
                      </motion.p>
                    </AnimatePresence>
                  </div>
                </div>

                {/* Cross-fading Clinical/Research Highlight Visual */}
                <div className="mt-5 overflow-hidden border border-white/[0.08] bg-[#09090c]">
                  <div className="flex items-center justify-between border-b border-white/[0.06] px-3.5 py-2 font-mono text-[9.5px] tracking-[0.16em] text-white/45 uppercase">
                    <span className="truncate">{activeBeat.visualTag}</span>
                    <span className="shrink-0 text-[#34d399]/80">LIVE</span>
                  </div>
                  <div className="relative aspect-[4/3] w-full">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeBeat.id}
                        initial={{ opacity: 0, scale: 0.985 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.015 }}
                        transition={{ duration: 0.55, ease: CLINICAL_EASE }}
                        className="absolute inset-0 will-change-transform"
                      >
                        <StoryHighlightVisual beatId={activeBeat.id} />
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.p
                    key={`${activeBeat.id}-caption`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.5, ease: CLINICAL_EASE }}
                    className="mt-3.5 font-mono text-[10px] leading-relaxed tracking-[0.06em] text-white/45"
                  >
                    {activeBeat.visualCaption}
                  </motion.p>
                </AnimatePresence>

                {/* Quick Chapter Selector Strip */}
                <div className="mt-5 grid grid-cols-4 gap-1.5 border-t border-white/[0.08] pt-4">
                  {storyBeats.map((beat, idx) => {
                    const isCurrent = idx === activeIndex
                    const isPast = idx < activeIndex
                    return (
                      <button
                        key={beat.id}
                        type="button"
                        onClick={() => jumpToBeat(idx)}
                        className={`cursor-pointer border px-2 py-1.5 text-left font-mono text-[10px] tracking-[0.14em] uppercase tabular-nums transition-colors duration-300 ${
                          isCurrent
                            ? 'border-[#34d399]/60 bg-[#34d399]/10 text-[#f5f5f7]'
                            : isPast
                              ? 'border-[#34d399]/25 bg-[#09090c] text-[#34d399]/75 hover:border-[#34d399]/45'
                              : 'border-white/[0.06] bg-[#09090c] text-white/38 hover:border-white/[0.16] hover:text-white/70'
                        }`}
                      >
                        {beat.index}
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (Scrolling Narrative Beats + Vertical 1px Phosphor Green Progress Rail) */}
          <div ref={timelineRef} className="relative lg:col-span-7">
            {/* Base 1px vertical timeline track */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-4 bottom-4 left-[7px] w-px bg-white/[0.09]"
            >
              {/* Phosphor green scroll-illuminated progress rail (GPU scaleY only) */}
              <motion.div
                data-testid="story-progress-rail"
                style={{ scaleY: railProgress }}
                className="h-full w-full origin-top bg-[#34d399] shadow-[0_0_12px_rgba(52,211,153,0.55)] will-change-transform"
              />
            </div>

            <div className="space-y-8 lg:space-y-20">
              {storyBeats.map((beat, idx) => {
                const isReached = idx <= activeIndex
                const isCurrent = idx === activeIndex

                return (
                  <article
                    key={beat.id}
                    ref={(el) => {
                      beatRefs.current[idx] = el
                    }}
                    data-testid={`story-beat-${beat.id}`}
                    className="relative pl-9 sm:pl-12 lg:min-h-[42vh]"
                  >
                    {/* Milestone Node Marker on Rail */}
                    <div
                      aria-hidden="true"
                      className={`absolute top-6 left-0 flex h-[15px] w-[15px] items-center justify-center rounded-full border bg-[#070709] transition-colors duration-500 ${
                        isReached
                          ? 'border-[#34d399]'
                          : 'border-white/[0.22]'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full transition-all duration-500 ${
                          isReached
                            ? 'scale-100 bg-[#34d399] shadow-[0_0_8px_rgba(52,211,153,0.75)]'
                            : 'scale-75 bg-white/25'
                        }`}
                      />
                    </div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.6, ease: CLINICAL_EASE }}
                      className={`border bg-[#111114] p-6 transition-colors duration-500 sm:p-8 ${
                        isCurrent
                          ? 'border-white/[0.16]'
                          : 'border-white/[0.08]'
                      }`}
                    >
                      {/* Beat Header */}
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.2em] uppercase tabular-nums">
                        <span
                          className={
                            isReached ? 'text-[#34d399]' : 'text-white/45'
                          }
                        >
                          {beat.index} // {beat.era}
                        </span>
                        <span className="text-white/40">
                          {beat.institution}
                        </span>
                      </div>

                      <h3 className="mt-4 font-serif text-3xl font-normal tracking-[-0.02em] text-[#f5f5f7] sm:text-4xl">
                        {beat.title}
                      </h3>

                      {/* Mobile-only inline visual preview (graceful stack, zero sticky overlap) */}
                      <div className="mt-5 overflow-hidden border border-white/[0.08] bg-[#09090c] lg:hidden">
                        <div className="aspect-[16/10] w-full">
                          <StoryHighlightVisual beatId={beat.id} />
                        </div>
                      </div>

                      <p className="mt-4 text-[15px] leading-[1.78] text-white/70">
                        {beat.narrative}
                      </p>

                      {/* Structured Milestone Tags */}
                      <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.08] pt-5">
                        {beat.highlights.map((item) => (
                          <span
                            key={item}
                            className="border border-white/[0.08] bg-[#070709] px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-white/58"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </article>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
