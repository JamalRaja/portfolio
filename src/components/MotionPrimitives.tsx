import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  type HTMLMotionProps,
} from 'framer-motion'
import { useRef, type ReactNode } from 'react'

export const CLINICAL_EASE = [0.16, 1, 0.3, 1] as const

interface MagneticProps {
  children: ReactNode
  className?: string
  strength?: number
}

/**
 * Subtle physical magnetic hover pull for primary buttons and launch pills.
 * Strictly GPU-composited (x/y transforms) and automatically passive on touch devices.
 */
export function Magnetic({
  children,
  className = '',
  strength = 0.18,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null)
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)

  const x = useSpring(rawX, { stiffness: 260, damping: 24, mass: 0.45 })
  const y = useSpring(rawY, { stiffness: 260, damping: 24, mass: 0.45 })

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }
    const element = ref.current
    if (!element) return

    const rect = element.getBoundingClientRect()
    const offsetX = event.clientX - (rect.left + rect.width / 2)
    const offsetY = event.clientY - (rect.top + rect.height / 2)

    const maxShift = 7
    rawX.set(Math.max(-maxShift, Math.min(maxShift, offsetX * strength)))
    rawY.set(Math.max(-maxShift, Math.min(maxShift, offsetY * strength)))
  }

  const handleMouseLeave = () => {
    rawX.set(0)
    rawY.set(0)
  }

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-flex will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  )
}

interface MaskedRevealProps extends HTMLMotionProps<'div'> {
  children: ReactNode
  delay?: number
  className?: string
}

/**
 * Staggered mask-reveal typography (y: 24 -> 0, opacity: 0 -> 1, viewport once).
 */
export function MaskedReveal({
  children,
  delay = 0,
  className = '',
  ...rest
}: MaskedRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, amount: 0.1 })

  return (
    <div ref={containerRef} className="overflow-hidden pb-2.5 -mb-2.5">
      <motion.div
        initial={{ y: 24, opacity: 0 }}
        animate={isInView ? { y: 0, opacity: 1 } : { y: 24, opacity: 0 }}
        transition={{
          duration: 0.62,
          delay,
          ease: CLINICAL_EASE,
        }}
        className={`will-change-transform ${className}`}
        {...rest}
      >
        {children}
      </motion.div>
    </div>
  )
}
