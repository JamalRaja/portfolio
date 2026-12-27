import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { useRef } from 'react'
import { portfolioData } from '../data/portfolio'

const DEGREE_TICKS = Array.from({ length: 24 }, (_, index) => {
  const angle = index * 15
  const radians = ((angle - 90) * Math.PI) / 180
  const isMajor = angle % 90 === 0
  const isMid = angle % 45 === 0 && !isMajor
  const innerRadius = isMajor ? 304 : isMid ? 311 : 315
  const outerRadius = 324

  return {
    angle,
    isMajor,
    x1: 400 + innerRadius * Math.cos(radians),
    y1: 400 + innerRadius * Math.sin(radians),
    x2: 400 + outerRadius * Math.cos(radians),
    y2: 400 + outerRadius * Math.sin(radians),
  }
})

function StaticReducedHero() {
  const { hero } = portfolioData

  return (
    <section
      id="intro"
      data-reduced-motion="true"
      aria-label="Cardiac electrophysiology introduction"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#070709] px-6 pt-28 pb-20 sm:px-10 sm:pt-32 sm:pb-24"
    >
      {/* Subtle static radial fluoroscopy illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(122, 168, 184, 0.065) 0%, rgba(226, 185, 111, 0.028) 26%, rgba(7, 7, 9, 0) 64%)',
        }}
      />

      {/* Workstation perimeter hairline frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-16 bottom-4 z-10 flex flex-col justify-end border border-white/[0.06] sm:inset-x-6 sm:top-[68px] sm:bottom-6"
      >
        <div className="flex items-end justify-between px-4 py-3 sm:px-5 sm:py-3.5">
          <div className="hidden items-center gap-3 font-mono text-[10px] tracking-[0.18em] text-white/32 uppercase tabular-nums md:flex">
            <span>{hero.telemetry.conductionAxis}</span>
            <span className="text-white/15">·</span>
            <span>{hero.telemetry.sweepSpec}</span>
          </div>
        </div>
      </div>

      {/* Subtle static fluoroscopy rings behind copy */}
      <svg
        aria-hidden="true"
        viewBox="0 0 800 800"
        className="pointer-events-none absolute h-[min(78vh,82vw,680px)] w-[min(78vh,82vw,680px)] opacity-35"
        fill="none"
      >
        <circle
          cx="400"
          cy="400"
          r="324"
          stroke="rgba(255,255,255,0.09)"
          strokeWidth="1"
        />
        <circle
          cx="400"
          cy="400"
          r="254"
          stroke="rgba(122,168,184,0.16)"
          strokeWidth="0.9"
          strokeDasharray="3 7"
        />
        <circle
          cx="400"
          cy="400"
          r="182"
          stroke="rgba(226,185,111,0.14)"
          strokeWidth="0.85"
        />
      </svg>

      {/* Clean static editorial hero layout */}
      <div className="relative z-20 mx-auto flex max-w-3xl flex-col items-center text-center">
        <p className="font-mono text-[10px] tracking-[0.26em] text-[#e2b96f]/85 uppercase sm:text-[11px]">
          {hero.kicker}
        </p>
        <h1 className="mt-3 font-serif text-5xl font-normal tracking-[-0.02em] text-[#f5f5f7] sm:text-6xl md:text-[4.5rem] md:leading-none">
          {hero.name}
        </h1>
        <p className="mt-5 max-w-2xl font-serif text-2xl font-normal tracking-[-0.015em] text-[#ededf0]/92 sm:text-3xl md:text-[2.35rem] md:leading-[1.16]">
          {hero.headline}
        </p>

        <div className="my-8 h-px w-12 bg-[#e2b96f]/65" />

        <h2 className="font-serif text-2xl font-normal leading-[1.2] tracking-[-0.015em] text-[#f5f5f7]/95 sm:text-3xl md:text-4xl">
          Bridging surface ECGs,{' '}
          <span className="italic text-[#f2d69f]">intracardiac anatomy</span>,
          and clinical education.
        </h2>
        <p className="mt-6 border-t border-white/[0.08] pt-5 font-mono text-xs tracking-[0.18em] text-white/65 uppercase tabular-nums sm:text-[13px]">
          {hero.secondaryCredentials}
        </p>
      </div>
    </section>
  )
}

function InteractiveZoomHero() {
  const containerRef = useRef<HTMLElement>(null)
  const { hero } = portfolioData

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  // Perspective-weighted dolly-in curve: 1x -> 5.5x straight through the His bundle / septum
  const heartScale = useTransform(
    scrollYProgress,
    [0, 0.25, 0.55, 0.85, 1],
    [1, 1.45, 2.55, 4.35, 5.5],
  )
  const heartOpacity = useTransform(
    scrollYProgress,
    [0, 0.46, 0.7, 0.88],
    [1, 0.94, 0.2, 0],
  )

  // Clinical callout labels dissolve early during the dive so only pure anatomy zooms past
  const annotationsOpacity = useTransform(scrollYProgress, [0.16, 0.4], [1, 0])

  // Outer fluoroscopy collimator rings rotate subtly and expand at a parallax ratio
  const ringsScale = useTransform(
    scrollYProgress,
    [0, 0.45, 0.9],
    [1, 1.75, 3.4],
  )
  const ringsRotate = useTransform(scrollYProgress, [0, 1], [0, 20])
  const ringsOpacity = useTransform(
    scrollYProgress,
    [0, 0.45, 0.82],
    [0.9, 0.5, 0],
  )

  // Deep focal aperture ring passes quickly past the camera plane for physical Z-depth
  const apertureScale = useTransform(
    scrollYProgress,
    [0, 0.5, 0.95],
    [1, 2.8, 7.2],
  )
  const apertureOpacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.65, 0.88],
    [0.25, 0.7, 0.35, 0],
  )

  // Initial hero text splits cleanly outward (top name lifts, bottom thesis descends)
  const topTitleY = useTransform(scrollYProgress, [0.02, 0.36], [0, -76])
  const topTitleScale = useTransform(scrollYProgress, [0.02, 0.36], [1, 0.94])
  const topTitleOpacity = useTransform(scrollYProgress, [0.02, 0.32], [1, 0])

  const bottomTitleY = useTransform(scrollYProgress, [0.04, 0.4], [0, 82])
  const bottomTitleScale = useTransform(scrollYProgress, [0.04, 0.4], [1, 1.06])
  const bottomTitleOpacity = useTransform(scrollYProgress, [0.04, 0.36], [1, 0])

  // Scroll cue fades cleanly away on first movement
  const promptOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0])
  const promptY = useTransform(scrollYProgress, [0, 0.12], [0, 14])

  // Secondary editorial statement emerges from depth across 60% -> 100% scroll progress
  const statementScale = useTransform(scrollYProgress, [0.6, 0.96], [0.85, 1])
  const statementOpacity = useTransform(scrollYProgress, [0.6, 0.9], [0, 1])
  const statementY = useTransform(scrollYProgress, [0.6, 0.96], [22, 0])

  return (
    <section
      id="intro"
      ref={containerRef}
      aria-label="Cardiac electrophysiology introduction"
      className="relative h-[260vh] w-full bg-[#070709]"
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden bg-[#070709]">
        {/* Restrained obsidian fluoroscopy radial illumination (static, zero repaint) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(122, 168, 184, 0.065) 0%, rgba(226, 185, 111, 0.028) 26%, rgba(7, 7, 9, 0) 64%)',
          }}
        />

        {/* Workstation perimeter hairline frame & clinical telemetry HUD (cleared below fixed top bar) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-16 bottom-4 z-20 flex flex-col justify-end border border-white/[0.06] sm:inset-x-6 sm:top-[68px] sm:bottom-6"
        >
          <div className="flex items-end justify-between px-4 py-3 sm:px-5 sm:py-3.5">
            <div className="hidden items-center gap-3 font-mono text-[10px] tracking-[0.18em] text-white/32 uppercase tabular-nums md:flex">
              <span>{hero.telemetry.conductionAxis}</span>
              <span className="text-white/15">·</span>
              <span>{hero.telemetry.sweepSpec}</span>
            </div>
          </div>
        </div>

        {/* GPU-composited vertical depth progress rail (scaleY only) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-7 z-20 hidden h-28 w-px -translate-y-1/2 bg-white/[0.08] sm:right-10 sm:block"
        >
          <motion.div
            style={{ scaleY: scrollYProgress }}
            className="h-full w-full origin-top bg-gradient-to-b from-[#e2b96f]/80 via-[#ededf0]/75 to-white/90 will-change-transform"
          />
        </div>

        {/* LAYER 1: Outer Radial Fluoroscopy Rings & Cath-Lab Degree Reticle */}
        <motion.div
          aria-hidden="true"
          style={{
            scale: ringsScale,
            rotate: ringsRotate,
            opacity: ringsOpacity,
          }}
          className="pointer-events-none absolute inset-0 flex items-center justify-center will-change-transform"
        >
          <svg
            viewBox="0 0 800 800"
            className="h-[min(86vh,86vw,780px)] w-[min(86vh,86vw,780px)] overflow-visible"
            fill="none"
          >
            {/* Outer fluoroscopy boundary */}
            <circle
              cx="400"
              cy="400"
              r="374"
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="1"
            />
            <circle
              cx="400"
              cy="400"
              r="324"
              stroke="rgba(255,255,255,0.09)"
              strokeWidth="1"
            />
            <circle
              cx="400"
              cy="400"
              r="254"
              stroke="rgba(122,168,184,0.14)"
              strokeWidth="0.9"
              strokeDasharray="3 7"
            />
            <circle
              cx="400"
              cy="400"
              r="182"
              stroke="rgba(255,255,255,0.055)"
              strokeWidth="0.85"
            />

            {/* 15-degree radial collimator ticks */}
            {DEGREE_TICKS.map((tick) => (
              <line
                key={tick.angle}
                x1={tick.x1}
                y1={tick.y1}
                x2={tick.x2}
                y2={tick.y2}
                stroke={
                  tick.isMajor
                    ? 'rgba(255,255,255,0.24)'
                    : 'rgba(255,255,255,0.1)'
                }
                strokeWidth={tick.isMajor ? 1.1 : 0.75}
              />
            ))}

            {/* Cardinal crosshair hairlines (split cleanly around central chamber) */}
            <line
              x1="400"
              y1="26"
              x2="400"
              y2="128"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="0.8"
            />
            <line
              x1="400"
              y1="672"
              x2="400"
              y2="774"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="0.8"
            />
            <line
              x1="26"
              y1="400"
              x2="138"
              y2="400"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="0.8"
            />
            <line
              x1="662"
              y1="400"
              x2="774"
              y2="400"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="0.8"
            />

            {/* Horizontal & diagonal degree indices (kept clear of top/bottom typography) */}
            <text
              x="746"
              y="403"
              textAnchor="middle"
              fill="rgba(255,255,255,0.26)"
              fontSize="9"
              fontFamily="IBM Plex Mono, monospace"
              letterSpacing="0.16em"
            >
              090°
            </text>
            <text
              x="54"
              y="403"
              textAnchor="middle"
              fill="rgba(255,255,255,0.26)"
              fontSize="9"
              fontFamily="IBM Plex Mono, monospace"
              letterSpacing="0.16em"
            >
              270°
            </text>
            <text
              x="646"
              y="158"
              textAnchor="middle"
              fill="rgba(255,255,255,0.18)"
              fontSize="8.5"
              fontFamily="IBM Plex Mono, monospace"
              letterSpacing="0.16em"
            >
              045°
            </text>
            <text
              x="154"
              y="158"
              textAnchor="middle"
              fill="rgba(255,255,255,0.18)"
              fontSize="8.5"
              fontFamily="IBM Plex Mono, monospace"
              letterSpacing="0.16em"
            >
              315°
            </text>
          </svg>
        </motion.div>

        {/* LAYER 2: High-Precision Anatomical Cardiac Silhouette & Conduction System (1x -> 5.5x) */}
        <motion.div
          aria-hidden="true"
          style={{
            scale: heartScale,
            opacity: heartOpacity,
          }}
          className="pointer-events-none absolute inset-0 flex items-center justify-center will-change-transform"
        >
          <svg
            viewBox="0 0 800 800"
            className="h-[min(78vh,84vw,720px)] w-[min(78vh,84vw,720px)] overflow-visible"
            fill="none"
          >
            <defs>
              <radialGradient id="hisGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#f6dfaa" stopOpacity="0.48" />
                <stop offset="45%" stopColor="#e2b96f" stopOpacity="0.14" />
                <stop offset="100%" stopColor="#e2b96f" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="saGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#f6dfaa" stopOpacity="0.58" />
                <stop offset="50%" stopColor="#e2b96f" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#e2b96f" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="chamberTint" cx="52%" cy="48%" r="52%">
                <stop offset="0%" stopColor="#7aa8b8" stopOpacity="0.06" />
                <stop offset="65%" stopColor="#14161c" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#070709" stopOpacity="0" />
              </radialGradient>
              <linearGradient
                id="conductionMain"
                x1="295"
                y1="280"
                x2="530"
                y2="600"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#f7e4b6" stopOpacity="0.95" />
                <stop offset="48%" stopColor="#e2b96f" stopOpacity="0.92" />
                <stop offset="100%" stopColor="#c7954b" stopOpacity="0.78" />
              </linearGradient>
              <linearGradient
                id="purkinjeGrad"
                x1="280"
                y1="460"
                x2="550"
                y2="610"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#e2b96f" stopOpacity="0.72" />
                <stop offset="100%" stopColor="#7aa8b8" stopOpacity="0.52" />
              </linearGradient>
            </defs>

            {/* Subtle internal volume fill */}
            <path
              d="M 326 254 C 266 266 232 322 238 386 C 244 452 276 516 334 566 C 388 612 454 646 498 638 C 538 630 564 574 568 506 C 572 440 558 378 530 330 C 510 296 474 274 434 268 Z"
              fill="url(#chamberTint)"
            />

            {/* GREAT VESSELS: SVC, IVC, Aortic Arch, Pulmonary Trunk */}
            <g stroke="rgba(255,255,255,0.16)" strokeWidth="1.05" strokeLinecap="round">
              {/* Superior Vena Cava */}
              <path d="M 294 148 C 294 196 294 234 288 272" />
              <path d="M 332 148 C 332 192 332 224 342 256" />
              {/* Inferior Vena Cava */}
              <path
                d="M 274 470 C 272 496 270 518 268 538"
                strokeOpacity="0.65"
              />
              <path
                d="M 312 496 C 310 514 308 530 306 544"
                strokeOpacity="0.65"
              />

              {/* Ascending Aorta & Arch */}
              <path d="M 366 266 C 362 214 384 166 432 166 C 478 166 502 204 494 256" />
              <path d="M 398 258 C 398 224 410 200 434 200 C 458 200 468 220 464 250" />
              {/* Arch branches (brachiocephalic, L common carotid, L subclavian) */}
              <path d="M 404 170 L 398 134" strokeOpacity="0.7" />
              <path d="M 420 166 L 418 132" strokeOpacity="0.7" />
              <path d="M 442 167 L 444 134" strokeOpacity="0.7" />
              <path d="M 456 171 L 460 138" strokeOpacity="0.7" />

              {/* Pulmonary Artery Trunk & Left Branch */}
              <path
                d="M 382 326 C 392 276 426 244 476 242 C 504 241 526 248 544 258"
                stroke="rgba(122,168,184,0.28)"
              />
              <path
                d="M 412 330 C 420 294 444 274 480 272 C 502 271 522 276 538 284"
                stroke="rgba(122,168,184,0.22)"
              />
            </g>

            {/* OUTER EPICARDIAL CONTOUR */}
            <path
              d="M 288 272 C 248 302 230 356 238 416 C 246 478 282 534 344 578 C 398 616 460 644 498 636 C 538 628 564 570 568 502 C 572 436 558 370 526 322 C 506 292 478 274 446 266"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.25"
              strokeLinecap="round"
            />

            {/* INNER ENDOCARDIAL CHAMBER CONTOURS & SEPTA */}
            <g stroke="rgba(255,255,255,0.11)" strokeWidth="0.95" strokeLinecap="round">
              {/* Right Atrium endocardium */}
              <path d="M 304 278 C 266 300 252 348 258 394 C 264 432 290 452 330 444 C 362 438 380 412 384 378 C 388 338 370 292 336 276" />
              {/* Left Atrium endocardium */}
              <path d="M 424 300 C 464 290 508 308 524 344 C 536 372 524 404 494 412 C 464 420 432 404 418 378 C 408 358 410 322 424 300 Z" />

              {/* Interatrial Septum */}
              <path
                d="M 384 304 C 394 334 396 364 392 390"
                stroke="rgba(255,255,255,0.14)"
              />

              {/* Right Ventricle cavity */}
              <path d="M 272 444 C 270 494 304 544 358 574 C 398 596 436 604 444 584 C 450 566 434 510 420 456 C 414 434 402 418 382 416" />

              {/* Left Ventricle cavity (thicker lateral myocardial wall) */}
              <path d="M 454 426 C 492 422 532 444 538 492 C 544 542 526 592 496 608 C 476 618 462 590 454 550 C 446 508 438 462 432 436" />

              {/* Muscular Interventricular Septum centerline contour */}
              <path
                d="M 402 406 C 418 450 434 504 450 564 C 456 586 462 604 470 616"
                stroke="rgba(255,255,255,0.16)"
                strokeDasharray="2 4"
              />

              {/* Fibrous Valve Annuli (Tricuspid & Mitral planes) */}
              <ellipse
                cx="326"
                cy="434"
                rx="46"
                ry="11"
                transform="rotate(-16 326 434)"
                stroke="rgba(122,168,184,0.2)"
                strokeDasharray="3 4"
              />
              <ellipse
                cx="472"
                cy="412"
                rx="42"
                ry="11"
                transform="rotate(14 472 412)"
                stroke="rgba(122,168,184,0.2)"
                strokeDasharray="3 4"
              />
            </g>

            {/* ELECTRICAL CONDUCTION SYSTEM — CLINICAL PHOSPHOR VECTOR */}
            <g strokeLinecap="round" strokeLinejoin="round">
              {/* Soft static radial phosphor halos (GPU-safe, no filter repaint) */}
              <circle cx="298" cy="288" r="28" fill="url(#saGlow)" />
              <circle cx="384" cy="384" r="30" fill="url(#hisGlow)" />
              <circle cx="400" cy="400" r="46" fill="url(#hisGlow)" opacity="0.65" />

              {/* Internodal Pathways: Anterior, Middle (Wenckebach), Posterior (Thorel) */}
              <path
                d="M 298 288 C 334 286 368 318 384 384"
                stroke="url(#conductionMain)"
                strokeWidth="1.45"
                strokeOpacity="0.82"
              />
              <path
                d="M 298 288 C 318 328 346 358 384 384"
                stroke="url(#conductionMain)"
                strokeWidth="1.25"
                strokeOpacity="0.66"
              />
              <path
                d="M 298 288 C 266 332 272 396 318 416 C 344 426 368 412 384 384"
                stroke="url(#conductionMain)"
                strokeWidth="1.25"
                strokeOpacity="0.64"
              />

              {/* Bachmann's Bundle -> Left Atrium */}
              <path
                d="M 328 294 C 374 288 432 302 476 328"
                stroke="url(#conductionMain)"
                strokeWidth="1.15"
                strokeOpacity="0.58"
                strokeDasharray="4 3"
              />
              <path
                d="M 446 314 C 470 326 490 344 504 364"
                stroke="url(#conductionMain)"
                strokeWidth="0.95"
                strokeOpacity="0.45"
              />

              {/* Bundle of His — penetrating central fibrous body right through (400, 400) */}
              <path
                d="M 384 384 L 400 400 L 420 426"
                stroke="#f7e4b6"
                strokeWidth="2.6"
              />

              {/* Right Bundle Branch (RBB) & RV Moderator Band -> Purkinje Network */}
              <path
                d="M 420 426 C 426 462 434 506 438 552 C 440 572 424 584 398 576 C 354 562 316 530 292 486 C 282 468 278 452 280 436"
                stroke="url(#conductionMain)"
                strokeWidth="1.8"
              />
              {/* RBB Purkinje arborizations */}
              <g stroke="url(#purkinjeGrad)" strokeWidth="1.05" strokeOpacity="0.82">
                <path d="M 412 578 C 394 592 374 590 356 578" />
                <path d="M 372 566 C 356 574 338 568 326 554" />
                <path d="M 336 544 C 318 544 304 532 296 516" />
                <path d="M 308 514 C 292 508 282 496 278 480" />
                <path d="M 290 480 C 278 470 274 456 274 442" />
                <path d="M 434 522 C 420 532 406 536 392 534" />
              </g>

              {/* Left Bundle Branch (LBB) -> Anterior & Posterior Fascicles -> LV Purkinje */}
              <path
                d="M 420 426 C 434 438 446 448 456 462"
                stroke="#f7e4b6"
                strokeWidth="2.15"
              />
              {/* Left Anterior Fascicle (LAF) */}
              <path
                d="M 456 462 C 482 466 508 462 528 444 C 538 434 544 422 544 410"
                stroke="url(#conductionMain)"
                strokeWidth="1.55"
              />
              {/* Left Posterior Fascicle (LPF) */}
              <path
                d="M 456 462 C 464 504 474 552 488 588 C 496 606 516 600 530 572 C 544 544 550 506 546 468"
                stroke="url(#conductionMain)"
                strokeWidth="1.7"
              />
              {/* Mid-septal fascicle */}
              <path
                d="M 448 454 C 452 486 456 518 462 548"
                stroke="url(#conductionMain)"
                strokeWidth="1.15"
                strokeOpacity="0.72"
              />
              {/* LV Purkinje fine endocardial terminal arborizations */}
              <g stroke="url(#purkinjeGrad)" strokeWidth="1.05" strokeOpacity="0.86">
                <path d="M 484 580 C 498 594 514 590 524 574" />
                <path d="M 476 544 C 494 554 512 552 526 538" />
                <path d="M 520 582 C 536 574 546 558 550 538" />
                <path d="M 538 548 C 550 536 556 518 554 498" />
                <path d="M 544 508 C 554 494 556 476 550 458" />
                <path d="M 510 458 C 524 468 538 464 548 450" />
                <path d="M 494 464 C 506 448 518 436 530 426" />
                <path d="M 468 512 C 482 518 496 516 508 506" />
              </g>

              {/* SA Node Precision Marker */}
              <circle
                cx="298"
                cy="288"
                r="9.5"
                stroke="#e2b96f"
                strokeOpacity="0.48"
                strokeWidth="1"
              />
              <circle cx="298" cy="288" r="3.8" fill="#f7e4b6" />

              {/* AV Node Precision Marker */}
              <circle
                cx="384"
                cy="384"
                r="10"
                stroke="#e2b96f"
                strokeOpacity="0.52"
                strokeWidth="1"
              />
              <circle cx="384" cy="384" r="4" fill="#f7e4b6" />

              {/* His Bundle Central Origin Marker (exact zoom axis 400, 400) */}
              <circle
                cx="400"
                cy="400"
                r="15"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="0.75"
                strokeDasharray="2 3"
              />
              <circle cx="400" cy="400" r="2.6" fill="#ffffff" />
            </g>

            {/* CLINICAL ANATOMICAL MICRO-ANNOTATIONS */}
            <motion.g
              style={{ opacity: annotationsOpacity }}
              fontFamily="IBM Plex Mono, monospace"
              fontSize="9"
              letterSpacing="0.16em"
              fill="rgba(255,255,255,0.44)"
            >
              {/* SA Node */}
              <line
                x1="286"
                y1="284"
                x2="226"
                y2="262"
                stroke="rgba(226,185,111,0.34)"
                strokeWidth="0.75"
              />
              <text x="218" y="264" textAnchor="end" fill="rgba(247,228,182,0.78)">
                SA NODE
              </text>

              {/* AV Node */}
              <line
                x1="373"
                y1="380"
                x2="206"
                y2="366"
                stroke="rgba(255,255,255,0.2)"
                strokeWidth="0.75"
              />
              <text x="198" y="369" textAnchor="end">
                AV NODE
              </text>

              {/* Bundle of His */}
              <line
                x1="414"
                y1="396"
                x2="588"
                y2="362"
                stroke="rgba(226,185,111,0.34)"
                strokeWidth="0.75"
              />
              <text x="596" y="365" textAnchor="start" fill="rgba(247,228,182,0.78)">
                HIS BUNDLE
              </text>

              {/* LBB / Purkinje */}
              <line
                x1="544"
                y1="528"
                x2="606"
                y2="546"
                stroke="rgba(255,255,255,0.2)"
                strokeWidth="0.75"
              />
              <text x="614" y="549" textAnchor="start">
                LBB · PURKINJE
              </text>

              {/* RBB */}
              <line
                x1="286"
                y1="504"
                x2="218"
                y2="526"
                stroke="rgba(255,255,255,0.2)"
                strokeWidth="0.75"
              />
              <text x="210" y="529" textAnchor="end">
                RBB
              </text>
            </motion.g>
          </svg>
        </motion.div>

        {/* LAYER 3: Deep Focal Aperture Ring passing through camera plane */}
        <motion.div
          aria-hidden="true"
          style={{
            scale: apertureScale,
            opacity: apertureOpacity,
          }}
          className="pointer-events-none absolute inset-0 flex items-center justify-center will-change-transform"
        >
          <div className="h-36 w-36 rounded-full border border-[#e2b96f]/30 sm:h-44 sm:w-44" />
        </motion.div>

        {/* LAYER 4: Initial Editorial Hero Typography (Splits Cleanly Out of the Way) */}
        <div className="pointer-events-none relative z-10 flex h-full w-full max-w-5xl flex-col items-center justify-between px-6 pt-28 pb-20 text-center sm:px-10 sm:pt-32 sm:pb-24">
          {/* Upper Lockup: Identity & Discipline */}
          <motion.div
            style={{
              y: topTitleY,
              scale: topTitleScale,
              opacity: topTitleOpacity,
            }}
            className="flex flex-col items-center gap-3 will-change-transform"
          >
            <p className="font-mono text-[10px] tracking-[0.26em] text-[#e2b96f]/85 uppercase sm:text-[11px]">
              {hero.kicker}
            </p>
            <h1 className="font-serif text-5xl font-normal tracking-[-0.02em] text-[#f5f5f7] sm:text-6xl md:text-[4.25rem] md:leading-none">
              {hero.name}
            </h1>
          </motion.div>

          {/* Lower Lockup: Opening Thesis */}
          <motion.div
            style={{
              y: bottomTitleY,
              scale: bottomTitleScale,
              opacity: bottomTitleOpacity,
            }}
            className="mb-10 max-w-3xl will-change-transform sm:mb-12"
          >
            <p
              className="font-serif text-2xl font-normal tracking-[-0.015em] text-[#ededf0]/95 sm:text-3xl md:text-[2.6rem] md:leading-[1.14]"
              style={{
                textShadow: '0 2px 24px rgba(7, 7, 9, 0.92)',
              }}
            >
              {hero.headline}
            </p>
          </motion.div>
        </div>

        {/* LAYER 5: Second Editorial Statement Emerging from Intracardiac Depth (60% -> 100%) */}
        <motion.div
          style={{
            scale: statementScale,
            opacity: statementOpacity,
            y: statementY,
          }}
          className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-6 sm:px-10 will-change-transform"
        >
          <div className="flex max-w-3xl flex-col items-center text-center">
            <div className="mb-7 h-px w-12 bg-[#e2b96f]/65" />
            <h2 className="font-serif text-3xl font-normal leading-[1.14] tracking-[-0.02em] text-[#f5f5f7] sm:text-5xl md:text-[3.65rem]">
              Bridging surface ECGs,{' '}
              <span className="italic text-[#f2d69f]">
                intracardiac anatomy
              </span>
              , and clinical education.
            </h2>
            <p className="mt-7 border-t border-white/[0.08] pt-5 font-mono text-xs tracking-[0.2em] text-white/65 uppercase tabular-nums sm:text-[13px]">
              {hero.secondaryCredentials}
            </p>
          </div>
        </motion.div>

        {/* LAYER 6: Subtle Scroll Prompt */}
        <motion.div
          style={{
            opacity: promptOpacity,
            y: promptY,
          }}
          className="pointer-events-none absolute bottom-8 left-1/2 z-20 -translate-x-1/2 will-change-transform sm:bottom-10"
        >
          <div className="flex items-center gap-2.5 font-mono text-[10px] tracking-[0.26em] text-white/55 uppercase sm:text-[11px]">
            <span>{hero.scrollPrompt}</span>
            <motion.span
              aria-hidden="true"
              animate={{ y: [0, 3.5, 0] }}
              transition={{
                duration: 2.2,
                repeat: Number.POSITIVE_INFINITY,
                ease: [0.4, 0, 0.2, 1],
              }}
              className="inline-flex items-center text-[#e2b96f]/85 will-change-transform"
            >
              <ArrowDown className="h-3.5 w-3.5 stroke-[1.5]" />
            </motion.span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export function ZoomHero() {
  const prefersReducedMotion = useReducedMotion()
  return prefersReducedMotion ? <StaticReducedHero /> : <InteractiveZoomHero />
}
