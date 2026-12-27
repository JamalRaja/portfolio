import { motion, useScroll, useVelocity } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { portfolioData, type NavChapter } from '../data/portfolio'
import { useLenis } from './SmoothScrollProvider'

const RESTING_BPM = portfolioData.identity.restingBpm
const MAX_BPM = portfolioData.identity.peakBpm
const CANVAS_WIDTH = 154
const CANVAS_HEIGHT = 34
const ERASE_GAP_PX = 14

/**
 * Synthesizes an anatomically faithful Lead II P-QRS-T complex
 * for normalized cardiac cycle phase phi in [0, 1).
 * Returns normalized amplitude in roughly [-0.28, 1.0].
 */
function sampleLeadII(phi: number): number {
  const gaussian = (center: number, width: number, amplitude: number) => {
    const d = (phi - center) / width
    return amplitude * Math.exp(-0.5 * d * d)
  }

  // P wave (atrial depolarization)
  const p = gaussian(0.13, 0.025, 0.15)
  // Q wave (septal depolarization)
  const q = gaussian(0.228, 0.0085, -0.13)
  // R wave (ventricular apex/free wall depolarization — dominant upright spike)
  const r = gaussian(0.25, 0.0105, 1.0)
  // S wave (basal ventricular depolarization)
  const s = gaussian(0.273, 0.0105, -0.24)
  // T wave (ventricular repolarization — slightly asymmetric smooth dome)
  const t =
    gaussian(0.435, 0.04, 0.25) + gaussian(0.465, 0.032, 0.07)

  return p + q + r + s + t
}

export function TelemetryHud() {
  const lenis = useLenis()
  const { scrollY, scrollYProgress } = useScroll()
  const scrollVelocity = useVelocity(scrollY)

  const [activeChapter, setActiveChapter] = useState<NavChapter['id']>('intro')
  const [displayedBpm, setDisplayedBpm] = useState<number>(RESTING_BPM)

  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pulseDotRef = useRef<HTMLSpanElement>(null)

  // Track active chapter based on viewport scroll position
  useEffect(() => {
    const updateActiveChapter = () => {
      const chapterIds = portfolioData.navChapters.map((c) => c.id)
      const viewportTrigger = window.innerHeight * 0.42
      let current: NavChapter['id'] = 'intro'

      for (const id of chapterIds) {
        const el = document.getElementById(id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= viewportTrigger) {
          current = id
        }
      }

      // Snap to last chapter cleanly when near document bottom
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48
      if (nearBottom) {
        current = chapterIds[chapterIds.length - 1]
      }

      setActiveChapter((prev) => (prev === current ? prev : current))
    }

    updateActiveChapter()
    const unsubscribeScroll = scrollY.on('change', updateActiveChapter)
    window.addEventListener('resize', updateActiveChapter, { passive: true })

    return () => {
      unsubscribeScroll()
      window.removeEventListener('resize', updateActiveChapter)
    }
  }, [scrollY])

  // Physiologic scroll-velocity -> heart rate + real-time Lead II ECG canvas renderer
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = CANVAS_WIDTH * dpr
    canvas.height = CANVAS_HEIGHT * dpr
    ctx.scale(dpr, dpr)

    const samples = new Float32Array(CANVAS_WIDTH)
    let sweepPos = 0
    let cardiacPhase = 0.04
    let currentBpm = RESTING_BPM
    let lastDisplayedBpm = RESTING_BPM
    let lastScrollY = scrollY.get()
    let recentVelocity = 0
    let lastScrollTime = 0

    const unsubscribeVelocity = scrollVelocity.on('change', (v) => {
      const absV = Math.abs(v)
      if (absV > 18) {
        recentVelocity = Math.max(recentVelocity, absV)
        lastScrollTime = performance.now()
      }
    })

    // Pre-seed one clean resting trace so the monitor opens alive at 68 BPM
    const initialPxPerBeat = 46 / (RESTING_BPM / 60)
    for (let x = 0; x < CANVAS_WIDTH; x++) {
      const seedPhase = (x / initialPxPerBeat) % 1
      samples[x] = sampleLeadII(seedPhase)
    }
    sweepPos = CANVAS_WIDTH * 0.72
    cardiacPhase = (sweepPos / initialPxPerBeat) % 1

    let prevTime = performance.now()
    let rafId = 0
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    const drawCanvas = (hrRatio: number) => {
      // Draw crisp Lead II bedside monitor canvas
      ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT)

      // Subtle clinical baseline & minor calibration ticks
      const baselineY = CANVAS_HEIGHT * 0.72
      const amplitudePx = CANVAS_HEIGHT * 0.56

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)'
      ctx.lineWidth = 0.75
      ctx.beginPath()
      ctx.moveTo(0, baselineY)
      ctx.lineTo(CANVAS_WIDTH, baselineY)
      ctx.stroke()

      const headX = Math.floor(sweepPos)

      // Render phosphor sweep trace with smooth trailing persistence & blank erase bar
      ctx.lineWidth = 1.25
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'

      for (let x = 1; x < CANVAS_WIDTH; x++) {
        // Distance behind the active sweep head (0 = newest, CANVAS_WIDTH-1 = oldest)
        const distBehind = (headX - x + CANVAS_WIDTH) % CANVAS_WIDTH
        if (distBehind > CANVAS_WIDTH - ERASE_GAP_PX) continue

        const prevX = x - 1
        const prevDistBehind = (headX - prevX + CANVAS_WIDTH) % CANVAS_WIDTH
        if (prevDistBehind > CANVAS_WIDTH - ERASE_GAP_PX) continue

        const freshness = 1 - distBehind / (CANVAS_WIDTH - ERASE_GAP_PX)
        const alpha = 0.12 + Math.pow(freshness, 1.7) * 0.84

        // Shift gently from warm clinical phosphor to brighter amber-ivory at elevated HR
        const r = Math.round(226 + hrRatio * 20)
        const g = Math.round(185 + hrRatio * 30)
        const b = Math.round(111 + hrRatio * 42)

        const y0 = baselineY - samples[prevX] * amplitudePx
        const y1 = baselineY - samples[x] * amplitudePx

        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`
        ctx.beginPath()
        ctx.moveTo(prevX, y0)
        ctx.lineTo(x, y1)
        ctx.stroke()
      }

      // Crisp leading phosphor cursor dot
      const headY = baselineY - samples[headX] * amplitudePx
      ctx.fillStyle = 'rgba(247, 232, 194, 0.98)'
      ctx.beginPath()
      ctx.arc(headX, headY, 1.75, 0, Math.PI * 2)
      ctx.fill()
    }

    const stopLoop = () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId)
        rafId = 0
      }
    }

    const renderFrame = (now: number) => {
      if (document.hidden || motionQuery.matches) {
        rafId = 0
        return
      }

      const dt = Math.min(Math.max((now - prevTime) / 1000, 0.001), 0.05)
      prevTime = now

      // Combine Framer Motion useVelocity(scrollY) with live scroll delta
      const currentY = scrollY.get()
      const deltaY = Math.abs(currentY - lastScrollY)
      lastScrollY = currentY

      const fmVel = Math.abs(scrollVelocity.get())
      if (deltaY > 0.2) {
        const instantVel = Math.max(fmVel, deltaY / dt)
        recentVelocity = Math.max(recentVelocity * 0.85, instantVel)
        lastScrollTime = now
      } else if (now - lastScrollTime > 120) {
        recentVelocity = 0
      } else {
        recentVelocity *= Math.exp(-dt / 0.16)
      }

      // Map scroll velocity (px/s) smoothly onto 68 -> 115 BPM
      const normalizedDrive = Math.min(1, recentVelocity / 1650)
      const targetBpm =
        RESTING_BPM +
        (MAX_BPM - RESTING_BPM) * Math.pow(normalizedDrive, 0.78)

      // Sympathetic surge ramps rapidly; vagal recovery decays smoothly over ~2s
      if (targetBpm > currentBpm) {
        currentBpm += (targetBpm - currentBpm) * (1 - Math.exp(-dt / 0.2))
      } else {
        currentBpm += (targetBpm - currentBpm) * (1 - Math.exp(-dt / 0.45))
        if (targetBpm <= RESTING_BPM + 0.01 && currentBpm - RESTING_BPM < 0.42) {
          currentBpm = RESTING_BPM
        }
      }

      const roundedBpm = Math.round(currentBpm)
      if (roundedBpm !== lastDisplayedBpm) {
        lastDisplayedBpm = roundedBpm
        setDisplayedBpm(roundedBpm)
      }

      // Sweep speed & P-QRS-T frequency scale physiologically with current BPM
      const hrRatio = (currentBpm - RESTING_BPM) / (MAX_BPM - RESTING_BPM)
      const sweepPxPerSec = 46 + hrRatio * 24
      const prevIntX = Math.floor(sweepPos)
      const nextSweepPos = sweepPos + sweepPxPerSec * dt
      const nextIntX = Math.floor(nextSweepPos)
      const steps = Math.max(1, nextIntX - prevIntX)

      const phaseDeltaTotal = dt * (currentBpm / 60)
      const phaseStep = phaseDeltaTotal / steps

      for (let s = 1; s <= steps; s++) {
        cardiacPhase = (cardiacPhase + phaseStep) % 1
        const idx = (prevIntX + s) % CANVAS_WIDTH
        samples[idx] = sampleLeadII(cardiacPhase)
      }
      sweepPos = nextSweepPos % CANVAS_WIDTH

      // Sync R-wave systolic pulse indicator without triggering React state
      if (pulseDotRef.current) {
        const isSystole = cardiacPhase > 0.22 && cardiacPhase < 0.31
        pulseDotRef.current.style.opacity = isSystole ? '1' : '0.32'
        pulseDotRef.current.style.transform = isSystole
          ? 'scale(1.35)'
          : 'scale(1)'
      }

      drawCanvas(hrRatio)
      rafId = window.requestAnimationFrame(renderFrame)
    }

    const startLoop = () => {
      if (document.hidden || motionQuery.matches || rafId !== 0) return
      prevTime = performance.now()
      rafId = window.requestAnimationFrame(renderFrame)
    }

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop()
      } else {
        startLoop()
      }
    }

    const handleMotionChange = () => {
      if (motionQuery.matches) {
        stopLoop()
        currentBpm = RESTING_BPM
        if (lastDisplayedBpm !== RESTING_BPM) {
          lastDisplayedBpm = RESTING_BPM
          setDisplayedBpm(RESTING_BPM)
        }
        drawCanvas(0)
      } else {
        startLoop()
      }
    }

    // Always render initial resting trace; animate only when visible & motion is allowed
    drawCanvas(0)
    startLoop()

    document.addEventListener('visibilitychange', handleVisibilityChange)
    motionQuery.addEventListener('change', handleMotionChange)

    return () => {
      unsubscribeVelocity()
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      motionQuery.removeEventListener('change', handleMotionChange)
      stopLoop()
    }
  }, [scrollVelocity, scrollY])

  const handleNavigate = (
    event: React.MouseEvent<HTMLAnchorElement>,
    targetId: string,
  ) => {
    if (!targetId.startsWith('#')) return
    const element = document.getElementById(targetId.slice(1))
    if (!element) return

    event.preventDefault()
    if (lenis) {
      lenis.scrollTo(element, { offset: -48 })
    } else {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      {/* Crisp 1px top viewport scroll-progress hairline (GPU scaleX only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-0 left-0 z-[60] h-[1px] bg-white/[0.06]"
      >
        <motion.div
          style={{ scaleX: scrollYProgress }}
          className="h-full w-full origin-left bg-gradient-to-r from-[#e2b96f]/85 via-[#f2d69f] to-white/95 will-change-transform"
        />
      </div>

      {/* Minimal fixed translucent clinical glass top bar */}
      <header className="fixed top-0 right-0 left-0 z-50 border-b border-white/[0.08] bg-[#070709]/72 backdrop-blur-md">
        <div className="mx-auto flex h-13 max-w-[1600px] items-center justify-between gap-3 px-4 sm:px-6">
          {/* Left: Identity */}
          <a
            href="#intro"
            onClick={(e) => handleNavigate(e, '#intro')}
            className="flex shrink-0 items-center gap-2 whitespace-nowrap font-mono text-[10px] tracking-[0.12em] text-[#ededf0]/90 uppercase tabular-nums transition-colors hover:text-white sm:gap-2.5 sm:text-[11px] sm:tracking-[0.18em]"
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#e2b96f]" />
            <span>{portfolioData.identity.brandMark}</span>
          </a>

          {/* Center: Chapter Progress Indicator */}
          <nav
            aria-label="Chapter progress"
            className="hidden items-center gap-2 font-mono text-[10px] tracking-[0.18em] uppercase tabular-nums lg:flex"
          >
            {portfolioData.navChapters.map((chapter, idx) => {
              const isActive = activeChapter === chapter.id
              return (
                <div key={chapter.id} className="flex items-center gap-2">
                  {idx > 0 && (
                    <span
                      aria-hidden="true"
                      className="text-white/20 select-none"
                    >
                      ·
                    </span>
                  )}
                  <a
                    href={`#${chapter.id}`}
                    onClick={(e) => handleNavigate(e, `#${chapter.id}`)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`transition-colors duration-200 ${
                      isActive
                        ? 'text-[#f5f5f7]'
                        : 'text-white/38 hover:text-white/72'
                    }`}
                  >
                    <span
                      className={
                        isActive ? 'text-[#e2b96f]' : 'text-white/28'
                      }
                    >
                      {chapter.index}
                    </span>{' '}
                    {chapter.label}
                  </a>
                </div>
              )
            })}
          </nav>

          {/* Right: Quick Links */}
          <div className="flex shrink-0 items-center gap-3 whitespace-nowrap font-mono text-[10px] tracking-[0.1em] uppercase sm:gap-5 sm:text-[11px] sm:tracking-[0.16em]">
            {portfolioData.quickLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) =>
                  !link.external ? handleNavigate(e, link.href) : undefined
                }
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center gap-0.5 text-white/55 transition-colors hover:text-[#f5f5f7]"
              >
                <span>{link.label}</span>
                {link.external && (
                  <ArrowUpRight className="h-3 w-3 stroke-[1.5] text-white/35" />
                )}
              </a>
            ))}
          </div>
        </div>
      </header>

      {/* Bottom-right compact Lead II ECG telemetry monitor pill (hidden on mobile < 768px) */}
      <aside
        aria-label="Live Lead II ECG telemetry monitor"
        data-bpm={displayedBpm}
        className="pointer-events-none fixed right-6 bottom-6 z-50 hidden w-[180px] rounded-[6px] border border-white/[0.08] bg-[#111114]/88 px-3 py-2 shadow-[0_12px_32px_rgba(0,0,0,0.55)] backdrop-blur-md select-none md:block"
      >
        <div className="mb-1 flex items-center justify-between font-mono tabular-nums">
          <div className="flex items-center gap-1.5 text-[9px] tracking-[0.2em] text-white/45 uppercase">
            <span
              ref={pulseDotRef}
              className="inline-block h-1.5 w-1.5 rounded-full bg-[#e2b96f] transition-transform duration-150 will-change-transform"
              style={{ opacity: 0.35 }}
            />
            <span>LEAD II</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span
              data-testid="telemetry-bpm"
              className="text-sm font-medium leading-none tracking-[-0.02em] text-[#f5f5f7]"
            >
              {displayedBpm}
            </span>
            <span className="text-[9px] tracking-[0.14em] text-[#e2b96f]/80 uppercase">
              BPM
            </span>
          </div>
        </div>

        <canvas
          ref={canvasRef}
          width={CANVAS_WIDTH}
          height={CANVAS_HEIGHT}
          className="block h-[34px] w-[154px]"
        />
      </aside>
    </>
  )
}
