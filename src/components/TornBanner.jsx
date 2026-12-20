import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { BurstIcon, SparkleIcon, ClubIcon } from './Icons'

/* Reusable realistic jagged torn-paper edge SVG */
function TornEdgeTop() {
  return (
    <svg
      viewBox="0 0 1440 72"
      preserveAspectRatio="none"
      className="block w-full h-[38px] sm:h-[52px] md:h-[64px] -mb-[1px]"
      aria-hidden="true"
    >
      <path
        d="M0,72 L0,28 L22,22 L46,35 L74,18 L108,30 L138,14 L168,26 L202,12 L240,28 L272,18 L314,32 L348,14 L388,24 L424,8 L466,22 L505,12 L548,26 L584,10 L628,28 L665,16 L706,30 L744,12 L788,24 L826,10 L870,26 L908,16 L950,32 L988,18 L1030,30 L1072,14 L1112,26 L1150,12 L1194,28 L1234,14 L1272,26 L1312,12 L1352,28 L1392,16 L1420,26 L1440,18 L1440,72 Z"
        fill="#0d0d0f"
      />
    </svg>
  )
}

function TornEdgeBottom() {
  return (
    <svg
      viewBox="0 0 1440 72"
      preserveAspectRatio="none"
      className="block w-full h-[38px] sm:h-[52px] md:h-[64px] -mt-[1px]"
      aria-hidden="true"
    >
      <path
        d="M0,0 L1440,0 L1440,42 L1412,30 L1378,48 L1338,34 L1296,52 L1258,36 L1220,48 L1176,30 L1138,46 L1096,32 L1056,50 L1018,34 L978,52 L938,36 L898,48 L858,32 L818,46 L776,34 L736,52 L696,36 L656,50 L616,34 L574,48 L536,30 L494,46 L456,34 L414,50 L376,32 L334,48 L294,36 L252,52 L214,34 L176,48 L136,32 L96,46 L56,30 L24,44 L0,34 Z"
        fill="#0d0d0f"
      />
    </svg>
  )
}

function MarqueeChunk() {
  const items = [
    { label: 'KARTAVYA SHARMA', glyph: 'burst' },
    { label: 'FULL STACK DEV', glyph: 'spark' },
    { label: 'PORTFOLIO 2026', glyph: 'club' },
    { label: 'AI / ML & CLAUDE', glyph: 'burst' },
    { label: 'BLENDER 3D', glyph: 'spark' },
    { label: 'AFTER EFFECTS', glyph: 'club' },
  ]

  return (
    <div className="flex items-center gap-7 sm:gap-10 pr-7 sm:pr-10 shrink-0 select-none">
      {items.map((item) => (
        <div key={item.label} className="inline-flex items-center gap-7 sm:gap-10">
          <span
            className="text-[clamp(1.8rem,4.6vw,4.1rem)] font-black tracking-[-0.02em] italic leading-none text-white"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {item.label}
          </span>
          {item.glyph === 'burst' && (
            <BurstIcon className="w-7 h-7 sm:w-10 sm:h-10 text-white shrink-0 animate-slow-spin" />
          )}
          {item.glyph === 'spark' && (
            <SparkleIcon className="w-6 h-6 sm:w-9 sm:h-9 text-[#E61923] shrink-0" />
          )}
          {item.glyph === 'club' && (
            <ClubIcon className="w-7 h-7 sm:w-9 sm:h-9 text-white shrink-0" />
          )}
        </div>
      ))}
    </div>
  )
}

export default function TornBanner() {
  const bannerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ['start end', 'end start'],
  })

  // Layered paper-cutout depth: portrait moves gently relative to the torn banner
  const cutoutY = useTransform(scrollYProgress, [0, 1], [28, -32])
  const cutoutScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1.02, 0.98])

  return (
    <section
      ref={bannerRef}
      className="torn-band relative z-10 w-full mt-14 sm:mt-20 md:mt-24 mb-10 sm:mb-14"
    >
      <div className="relative w-full">
        {/* Top jagged paper tear */}
        <TornEdgeTop />

        {/* Dark matte torn band with smooth infinite marquee (pauses on hover) */}
        <div
          className="torn-dark-bg relative w-full overflow-hidden py-14 sm:py-20 md:py-24 flex items-center"
          title="Hover to pause marquee"
        >
          <div className="w-full -rotate-[1.6deg] overflow-hidden">
            <div className="marquee-track">
              <MarqueeChunk />
              <MarqueeChunk />
            </div>
          </div>
        </div>

        {/* Bottom jagged paper tear */}
        <TornEdgeBottom />

        {/* Centered real portrait cutout with jagged crimson backing floating in depth */}
        <motion.div
          style={{ y: cutoutY, scale: cutoutScale }}
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center z-20"
        >
          <motion.img
            src="/images/kartavya-cutout-red.png"
            alt="Kartavya Sharma monochrome portrait with red paper cutout outline"
            initial={{ opacity: 0, y: 30, scale: 0.92 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="cutout-shadow w-[235px] sm:w-[320px] md:w-[390px] lg:w-[430px] h-auto object-contain -mt-6 sm:-mt-8"
          />
        </motion.div>
      </div>
    </section>
  )
}
