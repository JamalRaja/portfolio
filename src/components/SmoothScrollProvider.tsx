import Lenis from 'lenis'
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'

const LenisContext = createContext<Lenis | null>(null)

export function useLenis(): Lenis | null {
  return useContext(LenisContext)
}

interface SmoothScrollProviderProps {
  children: ReactNode
}

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null)

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let lenis: Lenis | null = null
    let rafId = 0

    const stopRaf = () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId)
        rafId = 0
      }
    }

    const startRaf = () => {
      if (!lenis || document.hidden || rafId !== 0) return
      const raf = (time: number) => {
        if (!lenis || document.hidden) {
          rafId = 0
          return
        }
        lenis.raf(time)
        rafId = window.requestAnimationFrame(raf)
      }
      rafId = window.requestAnimationFrame(raf)
    }

    const teardownLenis = () => {
      stopRaf()
      if (lenis) {
        lenis.destroy()
        lenis = null
        setLenisInstance(null)
      }
    }

    const initLenis = () => {
      if (motionQuery.matches || lenis) return
      lenis = new Lenis({
        lerp: 0.085,
        smoothWheel: true,
        wheelMultiplier: 0.9,
        touchMultiplier: 1.4,
        syncTouch: false,
      })
      setLenisInstance(lenis)
      startRaf()
    }

    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        teardownLenis()
      } else {
        initLenis()
      }
    }

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopRaf()
      } else if (!motionQuery.matches) {
        startRaf()
      }
    }

    if (!motionQuery.matches) {
      initLenis()
    }

    motionQuery.addEventListener('change', handleMotionChange)
    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      motionQuery.removeEventListener('change', handleMotionChange)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      teardownLenis()
    }
  }, [])

  return (
    <LenisContext.Provider value={lenisInstance}>
      {children}
    </LenisContext.Provider>
  )
}
