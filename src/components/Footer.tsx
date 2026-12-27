import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { portfolioData } from '../data/portfolio'
import { CLINICAL_EASE, Magnetic, MaskedReveal } from './MotionPrimitives'
import { useLenis } from './SmoothScrollProvider'

export function Footer() {
  const lenis = useLenis()
  const { footer, profile, quickLinks, identity } = portfolioData
  const [copied, setCopied] = useState(false)
  const timeoutRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(footer.email)
      } else {
        const temp = document.createElement('textarea')
        temp.value = footer.email
        temp.style.position = 'fixed'
        temp.style.opacity = '0'
        document.body.appendChild(temp)
        temp.select()
        document.execCommand('copy')
        document.body.removeChild(temp)
      }
    } catch {
      // Fallback gracefully even if clipboard permissions are blocked
    }

    setCopied(true)
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current)
    }
    timeoutRef.current = window.setTimeout(() => {
      setCopied(false)
    }, 2200)
  }

  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0)
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <footer
      id="contact"
      className="relative z-10 bg-[#070709] px-6 pt-20 pb-16 sm:px-10 md:pt-24 md:pb-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-10 border-b border-white/[0.08] pb-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <MaskedReveal>
              <p className="font-mono text-[11px] tracking-[0.22em] text-[#e2b96f]/80 uppercase">
                DIRECT CHANNEL // COLLABORATION &amp; EP RESEARCH
              </p>
            </MaskedReveal>
            <MaskedReveal delay={0.08}>
              <h2 className="mt-3 font-serif text-4xl font-normal tracking-[-0.02em] text-[#f5f5f7] sm:text-5xl">
                Always glad to talk cardiology, clinical software, or medical
                education.
              </h2>
            </MaskedReveal>
          </div>

          {/* One-Click Email Copy Pill with Magnetic Hover */}
          <div className="flex flex-col items-start gap-3.5 lg:col-span-5 lg:items-end">
            <p className="text-xs leading-relaxed text-white/55 lg:text-right sm:text-[13px]">
              Open to Cardiac EP &amp; MedEd research collaborations.
            </p>
            <Magnetic>
              <button
                type="button"
                data-testid="copy-email-button"
                onClick={handleCopyEmail}
                className={`group inline-flex cursor-pointer items-center gap-3 border px-5 py-3.5 font-mono text-xs tracking-[0.14em] transition-colors duration-300 ${
                  copied
                    ? 'border-[#34d399]/60 bg-[#34d399]/10 text-[#34d399]'
                    : 'border-white/[0.12] bg-[#111114] text-[#f5f5f7] hover:border-[#e2b96f]/55'
                }`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copied ? (
                    <motion.span
                      key="copied"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.25, ease: CLINICAL_EASE }}
                      className="inline-flex items-center gap-2 uppercase"
                    >
                      <Check className="h-3.5 w-3.5 stroke-[2]" />
                      <span>COPIED ✓</span>
                    </motion.span>
                  ) : (
                    <motion.span
                      key="email"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.25, ease: CLINICAL_EASE }}
                      className="inline-flex items-center gap-2.5"
                    >
                      <span>{footer.email}</span>
                      <Copy className="h-3.5 w-3.5 stroke-[1.5] text-white/45 transition-colors group-hover:text-[#e2b96f]" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </Magnetic>
            <p className="font-mono text-[10px] tracking-[0.16em] text-white/40 uppercase lg:text-right">
              {profile.location} · {profile.role}
            </p>
          </div>
        </div>

        {/* Bottom Legal & Workstation Bar (padded right on md+ to stay clear of the 180px ECG pill) */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 font-mono text-[10px] tracking-[0.18em] text-white/40 uppercase tabular-nums sm:flex-row sm:items-center md:pr-52">
          <span>{identity.brandMark}</span>

          <div className="flex flex-wrap items-center gap-5">
            {quickLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center gap-1 transition-colors hover:text-white/85"
              >
                <span>{link.label}</span>
                {link.external && <ArrowUpRight className="h-3 w-3 stroke-[1.5]" />}
              </a>
            ))}
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex cursor-pointer items-center gap-1 text-white/55 transition-colors hover:text-[#e2b96f]"
            >
              <span>TOP</span>
              <ArrowUp className="h-3 w-3 stroke-[1.5]" />
            </button>
          </div>
        </div>

        {/* Quiet clinical educational disclaimer */}
        <p className="mt-7 border-t border-white/[0.06] pt-5 font-mono text-[10px] tracking-[0.14em] text-white/28 md:pr-52">
          Educational tools only · Not for clinical diagnosis or patient care.
        </p>
      </div>
    </footer>
  )
}
