import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { STUDIO_SHOTS } from '../data/portfolioData'
import { SparkleIcon } from './Icons'

const EDITORIAL_EASE = [0.22, 1, 0.36, 1]

export default function StudioSection() {
  const [selectedIdx, setSelectedIdx] = useState(null)
  const sectionRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const colY0 = useTransform(scrollYProgress, [0, 1], [22, -18])
  const colY1 = useTransform(scrollYProgress, [0, 1], [-10, 16])
  const colY2 = useTransform(scrollYProgress, [0, 1], [26, -22])
  const parallaxYs = [colY0, colY1, colY2]

  // Keyboard navigation for lightbox (Esc / Left / Right)
  useEffect(() => {
    if (selectedIdx === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedIdx(null)
      if (e.key === 'ArrowRight') setSelectedIdx((i) => (i + 1) % STUDIO_SHOTS.length)
      if (e.key === 'ArrowLeft')
        setSelectedIdx((i) => (i - 1 + STUDIO_SHOTS.length) % STUDIO_SHOTS.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selectedIdx])

  const selected = selectedIdx !== null ? STUDIO_SHOTS[selectedIdx] : null

  return (
    <section
      id="studio"
      ref={sectionRef}
      className="relative z-10 w-full max-w-[1200px] mx-auto px-5 sm:px-8 pt-24 sm:pt-32 md:pt-36 pb-16 sm:pb-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
        className="flex flex-col items-center text-center mb-12 sm:mb-16"
      >
        <div
          className="inline-flex items-center gap-2 text-[10.5px] font-bold tracking-[0.14em] uppercase text-[#555555] mb-3"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          <SparkleIcon className="w-3.5 h-3.5 text-[#E61923]" />
          <span>02 / BEHIND THE SCREEN</span>
          <SparkleIcon className="w-3.5 h-3.5 text-[#E61923]" />
        </div>
        <div className="overflow-hidden">
          <motion.h2
            initial={{ y: '100%' }}
            whileInView={{ y: '0%' }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.62, ease: EDITORIAL_EASE }}
            className="text-[clamp(2rem,4.6vw,3.6rem)] font-black tracking-[-0.03em] leading-none text-[#141414] uppercase"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            THE STUDIO
          </motion.h2>
        </div>
      </motion.div>

      {/* 3 Tilted Polaroid Frames landing onto the grid paper */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-7 md:gap-10 items-start justify-items-center">
        {STUDIO_SHOTS.map((shot, idx) => {
          const restRotate = parseFloat(shot.rotate)
          return (
            <motion.div
              key={shot.id}
              style={{ y: parallaxYs[idx] }}
              className="w-full max-w-[320px]"
            >
              <motion.figure
                data-cursor="VIEW"
                onClick={() => setSelectedIdx(idx)}
                initial={{ opacity: 0, y: 42, rotate: restRotate * 2.2, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, rotate: restRotate, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  type: 'spring',
                  stiffness: 170,
                  damping: 19,
                  delay: idx * 0.12,
                }}
                whileHover={{ rotate: 0, y: -10, scale: 1.035 }}
                whileTap={{ scale: 0.98 }}
                className="polaroid-card w-full p-3.5 pb-6 sm:p-4 sm:pb-7 relative cursor-pointer group"
              >
                {/* Tiny red masking-tape strip at top center */}
                <span
                  className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-12 h-5 bg-[#E61923]/88 rotate-[-2deg] shadow-sm pointer-events-none transition-transform duration-300 group-hover:rotate-0 group-hover:scale-105"
                  aria-hidden="true"
                />

                {/* Top tiny exposure stamp */}
                <div
                  className="flex items-center justify-between text-[9px] tracking-[0.12em] uppercase text-[#777777] mb-2"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  <span>{shot.exposure}</span>
                  <span className="text-[#E61923] font-bold">●</span>
                </div>

                <div className="aspect-[4/3] w-full overflow-hidden bg-[#111111]">
                  <img
                    src={shot.src}
                    alt={shot.caption}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>

                <figcaption className="mt-4 flex items-end justify-between gap-2 px-0.5">
                  <span className="signature-text text-[1.45rem] leading-none text-[#1a1a1a] font-semibold">
                    {shot.caption}
                  </span>
                  <span
                    className="text-[9.5px] font-semibold tracking-[0.1em] text-[#777777] uppercase shrink-0 pb-0.5"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {shot.tag}
                  </span>
                </figcaption>
              </motion.figure>
            </motion.div>
          )
        })}
      </div>

      {/* Polaroid Lightbox Modal with Prev/Next & Keyboard support */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setSelectedIdx(null)}
            className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-sm flex items-center justify-center p-5"
            role="dialog"
            aria-modal="true"
            aria-label={selected.caption}
          >
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, scale: 0.9, rotate: -1.5, y: 14 }}
              animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, rotate: 1, y: 10 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative bg-[#fbfbfa] p-4 pb-6 sm:p-5 sm:pb-7 max-w-[720px] w-full shadow-2xl"
            >
              <button
                onClick={() => setSelectedIdx(null)}
                className="absolute -top-3.5 -right-3.5 w-9 h-9 bg-[#111111] text-white border-[1.5px] border-white flex items-center justify-center hover:bg-[#E61923] transition-colors cursor-pointer"
                aria-label="Close photo"
              >
                <X className="w-4 h-4" />
              </button>

              <div
                className="flex items-center justify-between text-[10px] tracking-[0.12em] uppercase text-[#666666] mb-2.5"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                <span>{selected.exposure}</span>
                <span>← / → TO BROWSE</span>
              </div>

              <div className="relative overflow-hidden bg-[#111111]">
                <img
                  src={selected.src}
                  alt={selected.caption}
                  className="w-full h-auto aspect-[4/3] object-cover"
                />

                {/* Subtle prev / next overlay buttons */}
                <button
                  onClick={() =>
                    setSelectedIdx((i) => (i - 1 + STUDIO_SHOTS.length) % STUDIO_SHOTS.length)
                  }
                  aria-label="Previous studio photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-black/65 text-white flex items-center justify-center hover:bg-[#E61923] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setSelectedIdx((i) => (i + 1) % STUDIO_SHOTS.length)}
                  aria-label="Next studio photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-black/65 text-white flex items-center justify-center hover:bg-[#E61923] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-4 flex items-end justify-between gap-4">
                <span className="signature-text text-[1.9rem] leading-none text-[#111111] font-semibold">
                  {selected.caption}
                </span>
                <span
                  className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#E61923]"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {selected.tag}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
