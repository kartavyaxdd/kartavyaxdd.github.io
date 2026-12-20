import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BurstIcon } from './Icons'

export default function Preloader({ onComplete }) {
  const [count, setCount] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    // Fast, crisp 0 → 100 editorial press counter (~0.85s)
    const start = performance.now()
    const duration = 780
    let raf = 0

    const step = (now) => {
      const p = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      setCount(Math.round(eased * 100))
      if (p < 1) {
        raf = requestAnimationFrame(step)
      } else {
        setTimeout(() => {
          setVisible(false)
          onComplete?.()
        }, 160)
      }
    }

    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [onComplete])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-[#0d0d0f] text-white flex flex-col justify-between p-6 sm:p-10 select-none"
          aria-hidden="true"
        >
          {/* Top print registration row */}
          <div
            className="flex items-center justify-between text-[10px] sm:text-[11px] tracking-[0.16em] uppercase text-white/55"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            <span className="inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#E61923]" />
              <span>KARTAVYA SHARMA</span>
            </span>
            <span>VOL. 01 — ED. 2026</span>
          </div>

          {/* Center mark */}
          <div className="flex flex-col items-center justify-center gap-4">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            >
              <BurstIcon className="w-10 h-10 sm:w-12 sm:h-12 text-[#E61923]" />
            </motion.div>
            <div
              className="text-[clamp(1rem,2.4vw,1.35rem)] font-bold tracking-[0.28em] uppercase text-white/90"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              PORTFOLIO
            </div>
          </div>

          {/* Bottom live counter + hairline fill bar */}
          <div className="flex flex-col gap-3">
            <div className="flex items-end justify-between">
              <span
                className="text-[10px] sm:text-[11px] tracking-[0.14em] uppercase text-white/45"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                LOADING ARCHIVE
              </span>
              <span
                className="text-[clamp(2.4rem,6vw,4.5rem)] font-black leading-none tabular-nums text-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {String(count).padStart(2, '0')}
                <span className="text-[#E61923]">%</span>
              </span>
            </div>
            <div className="w-full h-[2px] bg-white/15 overflow-hidden">
              <motion.div
                className="h-full bg-[#E61923] origin-left"
                style={{ scaleX: count / 100 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
