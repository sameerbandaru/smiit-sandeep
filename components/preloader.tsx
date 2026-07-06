'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'

export default function Preloader({ onComplete }: { onComplete?: () => void }) {
  const overlayRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const barFillRef = useRef<HTMLDivElement>(null)
  const counterRef = useRef<HTMLSpanElement>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    const overlay = overlayRef.current
    const logo = logoRef.current
    const barFill = barFillRef.current
    const counter = counterRef.current

    if (!overlay || !logo || !barFill || !counter) return

    const tl = gsap.timeline({
      onComplete: () => {
        onComplete?.()
      },
    })

    // Set initial states
    gsap.set(overlay, { opacity: 1 })
    gsap.set(logo, { opacity: 0, y: 20 })
    gsap.set(barFill, { scaleX: 0, transformOrigin: 'left center' })
    gsap.set(counter, { opacity: 0 })

    // Animate in
    tl.to(logo, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' })
      .to(counter, { opacity: 1, duration: 0.3, ease: 'power2.out' }, '-=0.3')
      .to(
        barFill,
        {
          scaleX: 1,
          duration: 1.4,
          ease: 'power2.inOut',
          onUpdate: function () {
            const pct = Math.round(this.progress() * 100)
            if (counter) counter.textContent = `${pct}`
          },
        },
        '-=0.1'
      )
      // Brief pause at 100%
      .to({}, { duration: 0.25 })
      // Slide overlay up and out
      .to([logo, barFill.parentElement], {
        opacity: 0,
        y: -16,
        duration: 0.4,
        ease: 'power2.in',
      })
      .to(
        overlay,
        {
          yPercent: -100,
          duration: 0.7,
          ease: 'power4.inOut',
        },
        '-=0.15'
      )

    return () => {
      tl.kill()
    }
  }, [mounted, onComplete])

  if (!mounted) return null

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0a0a0a]"
      aria-hidden="true"
    >
      {/* Logo / wordmark */}
      <div ref={logoRef} className="flex flex-col items-center gap-6">
        {/* SC badge */}
        <div className="w-12 h-12 rounded-xl bg-[#FFC700] flex items-center justify-center">
          <span className="text-[#0a0a0a] font-bold text-lg tracking-tight select-none">SC</span>
        </div>

        <p className="text-[11px] font-mono tracking-[0.22em] uppercase text-white/30 select-none">
          SMIIT CyberAI
        </p>

        {/* Progress bar + counter */}
        <div className="flex flex-col items-center gap-3 w-48">
          <div
            ref={barRef}
            className="w-full h-px bg-white/10 relative overflow-hidden rounded-full"
          >
            <div
              ref={barFillRef}
              className="absolute inset-0 bg-[#FFC700] rounded-full origin-left"
            />
          </div>

          <div className="flex items-center justify-between w-full">
            <span className="text-[10px] font-mono text-white/20 tracking-widest uppercase">
              Loading
            </span>
            <span
              ref={counterRef}
              className="text-[10px] font-mono text-[#FFC700] tabular-nums"
            >
              0
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
