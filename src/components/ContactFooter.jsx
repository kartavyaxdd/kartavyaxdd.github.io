import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp, ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'
import { BurstIcon, SparkleIcon, ClubIcon, GithubMark, InstagramMark } from './Icons'

const EDITORIAL_EASE = [0.22, 1, 0.36, 1]

function LiveISTClock() {
  const [timeStr, setTimeStr] = useState('')

  useEffect(() => {
    const update = () => {
      try {
        const now = new Date()
        const fmt = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        })
        setTimeStr(fmt.format(now))
      } catch {
        setTimeStr('--:--:--')
      }
    }
    update()
    const id = window.setInterval(update, 1000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <span className="tabular-nums">
      IST {timeStr || '--:--:--'}
    </span>
  )
}

export default function ContactFooter() {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer id="contact" className="relative z-10 w-full mt-4 overflow-hidden">
      {/* Top ripped edge into dark footer */}
      <svg
        viewBox="0 0 1440 68"
        preserveAspectRatio="none"
        className="block w-full h-[36px] sm:h-[48px] md:h-[60px] -mb-[1px]"
        aria-hidden="true"
      >
        <path
          d="M0,68 L0,26 L36,16 L72,30 L118,12 L156,28 L206,10 L254,28 L302,14 L350,32 L404,12 L462,28 L518,10 L570,26 L622,12 L680,28 L732,14 L788,30 L842,10 L896,26 L954,12 L1012,28 L1068,14 L1120,30 L1176,12 L1232,26 L1288,12 L1342,28 L1392,16 L1440,26 L1440,68 Z"
          fill="#0d0d0f"
        />
      </svg>

      <div className="torn-dark-bg relative text-white px-5 sm:px-8 pt-14 pb-24 sm:pt-20 sm:pb-24">
        <div className="max-w-[1200px] mx-auto relative z-10">
          {/* Top availability beacon + live IST clock */}
          <div
            className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-10 border-b border-white/10 text-[10.5px] sm:text-[11px] tracking-[0.12em] uppercase text-white/65"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            <span className="inline-flex items-center gap-2 text-white">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E61923] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E61923]" />
              </span>
              <span>04 / AVAILABLE FOR SELECT PROJECTS</span>
            </span>

            <div className="flex items-center gap-4">
              <LiveISTClock />
              <span>INDIA</span>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 pb-12 border-b border-white/15">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
                className="flex items-center gap-3 text-[#E61923] mb-4"
              >
                <BurstIcon className="w-6 h-6 animate-slow-spin" />
                <SparkleIcon className="w-5 h-5 text-white" />
                <ClubIcon className="w-5 h-5" />
                <span
                  className="text-[11px] font-bold tracking-[0.14em] text-white/70 uppercase ml-1"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  DROP A LINE &amp; SAY HELLO
                </span>
              </motion.div>

              <div className="overflow-hidden">
                <motion.h2
                  initial={{ y: '100%' }}
                  whileInView={{ y: '0%' }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.68, ease: EDITORIAL_EASE }}
                  className="text-[clamp(2.4rem,6.5vw,5.4rem)] font-black tracking-[-0.03em] leading-[0.9] uppercase"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  LET&apos;S <span className="text-[#E61923]">BUILD</span>
                </motion.h2>
              </div>
            </div>

            {/* Direct email pill + animated copy button */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, ease: EDITORIAL_EASE, delay: 0.14 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
            >
              <a
                href={`mailto:${PROFILE.email}`}
                data-cursor="MAIL"
                className="inline-flex items-center justify-center gap-2.5 px-5 py-3.5 bg-white text-[#111111] font-bold text-[13.5px] sm:text-[14px] hover:bg-[#E61923] hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span>{PROFILE.email}</span>
              </a>

              <motion.button
                onClick={handleCopy}
                data-cursor="COPY"
                whileTap={{ scale: 0.94 }}
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 min-w-[108px] border border-white/30 text-white text-[12px] font-bold tracking-[0.06em] uppercase hover:border-[#E61923] hover:text-[#E61923] transition-colors cursor-pointer"
                style={{ fontFamily: 'var(--font-mono)' }}
                aria-label="Copy email address"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copied ? (
                    <motion.span
                      key="copied"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18 }}
                      className="inline-flex items-center gap-1.5 text-[#E61923]"
                    >
                      <Check className="w-4 h-4" />
                      <span>Copied</span>
                    </motion.span>
                  ) : (
                    <motion.span
                      key="copy"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18 }}
                      className="inline-flex items-center gap-1.5"
                    >
                      <Copy className="w-4 h-4" />
                      <span>Copy</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </motion.div>
          </div>

          {/* Bottom bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-5 text-[12px] text-white/70">
            <div className="flex items-center gap-6">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-white hover:text-[#E61923] transition-colors font-semibold group"
              >
                <GithubMark className="w-4 h-4" />
                <span>@{PROFILE.githubHandle}</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={PROFILE.instaUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-white hover:text-[#E61923] transition-colors font-semibold group"
              >
                <InstagramMark className="w-4 h-4" />
                <span>@{PROFILE.instaHandle}</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            <div className="flex items-center gap-5">
              <span
                className="text-[11px] tracking-[0.08em] uppercase text-white/55 text-center sm:text-right"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                © {PROFILE.year} {PROFILE.name} — In search of greatness
              </span>

              <button
                onClick={scrollTop}
                data-cursor="TOP"
                aria-label="Scroll back to top"
                className="inline-flex items-center justify-center w-9 h-9 border border-white/25 text-white hover:bg-[#E61923] hover:border-[#E61923] transition-colors cursor-pointer shrink-0"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Subtle oversized ghost watermark running behind the footer bottom */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-[clamp(4rem,13vw,12rem)] font-black tracking-[-0.04em] leading-none text-white/[0.03] uppercase"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          KARTAVYA SHARMA
        </div>
      </div>
    </footer>
  )
}
