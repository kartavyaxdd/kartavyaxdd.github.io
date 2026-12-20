import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'
import { BurstIcon, SparkleIcon, ClubIcon } from './Icons'

const EDITORIAL_EASE = [0.22, 1, 0.36, 1]

function CropMark({ className = '' }) {
  return (
    <span className={`pointer-events-none select-none w-4 h-4 relative block opacity-45 ${className}`} aria-hidden="true">
      <span className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-[#111111] -translate-x-1/2" />
      <span className="absolute top-1/2 left-0 right-0 h-[1px] bg-[#111111] -translate-y-1/2" />
    </span>
  )
}

export default function HeroSection() {
  const [replayKey, setReplayKey] = useState(0)

  const handleReplay = () => {
    setReplayKey((k) => k + 1)
  }

  return (
    <header className="relative z-10 w-full max-w-[1200px] mx-auto px-5 sm:px-8 pt-6 sm:pt-10 pb-8 md:pb-12">
      {/* Archival top registration bar */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EDITORIAL_EASE, delay: 0.92 }}
        className="flex items-center justify-between mb-6 sm:mb-9 pb-3 border-b border-[#111111]/12 text-[9.5px] sm:text-[10.5px] tracking-[0.14em] uppercase text-[#4A4A4A]"
        style={{ fontFamily: 'var(--font-mono)' }}
      >
        <div className="flex items-center gap-2.5">
          <CropMark className="hidden sm:block" />
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#111111]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E61923] animate-pulse" />
            <span>{PROFILE.edition}</span>
          </span>
        </div>

        <nav className="hidden sm:flex items-center gap-6 font-semibold text-[#111111]/75">
          <a href="#about" className="hover:text-[#E61923] transition-colors">01 ABOUT</a>
          <a href="#studio" className="hover:text-[#E61923] transition-colors">02 STUDIO</a>
          <a href="#projects" className="hover:text-[#E61923] transition-colors">03 WORK</a>
          <a href="#contact" className="hover:text-[#E61923] transition-colors">04 CONTACT</a>
        </nav>

        <div className="flex items-center gap-2.5">
          <span>{PROFILE.location}</span>
          <CropMark className="hidden sm:block" />
        </div>
      </motion.div>

      {/* Role label + Year aligned directly above the wordmark */}
      <div className="flex items-center justify-between mb-1.5 sm:mb-2 px-1 overflow-hidden">
        <motion.span
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, ease: EDITORIAL_EASE, delay: 0.98 }}
          className="text-[10px] sm:text-[13px] md:text-[15px] font-bold tracking-[0.08em] text-[#111111] uppercase"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {PROFILE.roleTop}
        </motion.span>
        <motion.span
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, ease: EDITORIAL_EASE, delay: 1.04 }}
          className="text-[10px] sm:text-[13px] md:text-[15px] font-bold tracking-[0.06em] text-[#111111]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {PROFILE.year}
        </motion.span>
      </div>

      {/* Massive PORTF [O-portrait] LIO Wordmark with editorial press reveal */}
      <div className="relative flex items-center justify-center w-full select-none">
        <h1
          className="flex items-center justify-center w-full text-[#141414] font-black leading-[0.82] tracking-[-0.03em] text-[clamp(2.8rem,11.6vw,9.4rem)]"
          style={{ fontFamily: 'var(--font-display)' }}
          aria-label="PORTFOLIO"
        >
          <span className="overflow-hidden inline-block py-[0.06em]">
            <motion.span
              className="inline-block"
              initial={{ y: '105%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.72, ease: EDITORIAL_EASE, delay: 1.02 }}
            >
              PORTF
            </motion.span>
          </span>

          {/* Custom inked caricature replacing the letter "O" */}
          <motion.span
            data-cursor="REPLAY"
            className="relative inline-flex items-center justify-center mx-[0.02em] -mt-[0.16em] shrink-0 cursor-pointer group"
            onClick={handleReplay}
            title="Click to replay signature"
            initial={{ scale: 0.65, rotate: -10, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 210, damping: 18, delay: 1.15 }}
            whileHover={{ scale: 1.06, rotate: -3 }}
            whileTap={{ scale: 0.96, rotate: 2 }}
          >
            <motion.img
              src="/images/hero-o-caricature.png"
              alt="Illustrated portrait of Kartavya Sharma"
              className="w-[clamp(2.9rem,12vw,9.7rem)] h-auto object-contain"
              animate={{ y: [0, -3.5, 0] }}
              transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut', delay: 2.2 }}
            />
          </motion.span>

          <span className="overflow-hidden inline-block py-[0.06em]">
            <motion.span
              className="inline-block"
              initial={{ y: '105%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.72, ease: EDITORIAL_EASE, delay: 1.09 }}
            >
              LIO
            </motion.span>
          </span>
        </h1>
      </div>

      {/* Signature animation: hand-drawn curved arrow + handwritten name drawing itself */}
      <div
        key={replayKey}
        onClick={handleReplay}
        data-cursor="REPLAY"
        className="relative mx-auto flex items-start justify-center w-full max-w-[360px] mt-1 sm:mt-2 pl-12 sm:pl-24 cursor-pointer group"
        title="Click to replay handwritten signature"
      >
        <svg
          viewBox="0 0 60 80"
          fill="none"
          className="w-8 sm:w-11 h-auto shrink-0 -mt-1 sm:-mt-2 text-[#111111] transition-colors group-hover:text-[#E61923]"
          aria-hidden="true"
        >
          <motion.path
            d="M42 66 C 12 64, 16 28, 22 9"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.7, ease: EDITORIAL_EASE, delay: replayKey === 0 ? 1.38 : 0.1 }}
          />
          <motion.path
            d="M22 9 L13 20"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.22, ease: 'easeOut', delay: replayKey === 0 ? 1.95 : 0.68 }}
          />
          <motion.path
            d="M22 9 L31 19"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.22, ease: 'easeOut', delay: replayKey === 0 ? 2.02 : 0.74 }}
          />
        </svg>

        <motion.div
          className="relative mt-6 sm:mt-8 -ml-1 overflow-hidden whitespace-nowrap"
          initial={{ clipPath: 'inset(0% 100% 0% 0%)', opacity: 0.7 }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
          transition={{ duration: 1.05, ease: [0.35, 0.08, 0.22, 1], delay: replayKey === 0 ? 2.06 : 0.78 }}
        >
          <span className="signature-text text-[1.65rem] sm:text-[2.15rem] font-semibold text-[#111111] leading-none block pr-2 -rotate-2">
            {PROFILE.name}
          </span>
        </motion.div>
      </div>

      {/* Centered editorial glyph trio + quiet scroll cue */}
      <motion.div
        className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8 sm:mt-11 pt-5 border-t border-[#111111]/12"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: EDITORIAL_EASE, delay: 1.65 }}
      >
        <p
          className="text-[10.5px] sm:text-[11px] tracking-[0.1em] uppercase text-[#444444] text-center sm:text-left"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          Student · Full Stack · AI/ML · Blender 3D
        </p>

        <div className="inline-flex items-center gap-2.5 sm:gap-3.5 text-[#141414]">
          <BurstIcon className="w-5 h-5 sm:w-7 sm:h-7 animate-slow-spin" />
          <motion.span
            className="inline-flex"
            animate={{ scale: [1, 1.14, 1], rotate: [0, 8, 0] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <SparkleIcon className="w-5 h-5 sm:w-7 sm:h-7 text-[#E61923]" />
          </motion.span>
          <ClubIcon className="w-5 h-5 sm:w-7 sm:h-7" />
        </div>

        <a
          href="#about"
          data-cursor="SCROLL"
          className="inline-flex items-center gap-1.5 text-[10.5px] sm:text-[11px] font-bold tracking-[0.12em] uppercase text-[#111111] hover:text-[#E61923] transition-colors"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          <span>Scroll</span>
          <motion.span
            animate={{ y: [0, 3.5, 0] }}
            transition={{ duration: 1.7, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex"
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </motion.span>
        </a>
      </motion.div>
    </header>
  )
}
