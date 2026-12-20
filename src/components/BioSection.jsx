import React, { useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { PROFILE, SKILL_NOTES } from '../data/portfolioData'
import { SKILL_ITEMS } from './Icons'
import TurntableCharacter from './TurntableCharacter'

const EDITORIAL_EASE = [0.22, 1, 0.36, 1]

export default function BioSection() {
  const sectionRef = useRef(null)
  const [hoveredSkill, setHoveredSkill] = useState(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  // Gentle scroll-linked vertical parallax on the artboard cutout frame
  const frameY = useTransform(scrollYProgress, [0, 1], [18, -22])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative z-10 w-full max-w-[1200px] mx-auto px-5 sm:px-8 pt-8 pb-10 sm:pt-12 sm:pb-14"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 lg:gap-10 items-start">
        {/* LEFT COLUMN — True 8-angle volumetric 360° transparent character turntable */}
        <motion.div
          style={{ y: frameY }}
          initial={{ opacity: 0, y: 26, rotate: -1.5 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.72, ease: EDITORIAL_EASE }}
          className="md:col-span-3 flex flex-col items-center md:items-start"
        >
          <TurntableCharacter />
        </motion.div>

        {/* CENTER COLUMN — HELLO Bio + EDUCATION */}
        <div className="md:col-span-5 md:px-3 mt-4 md:mt-0">
          <div className="flex items-center gap-2 mb-3">
            <span
              className="text-[10px] font-bold tracking-[0.14em] uppercase text-[#E61923]"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              01 / ABOUT
            </span>
            <span className="h-[1px] flex-1 bg-[#111111]/15" />
          </div>

          <div className="overflow-hidden mb-5">
            <motion.h2
              initial={{ y: '100%' }}
              whileInView={{ y: '0%' }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.62, ease: EDITORIAL_EASE }}
              className="text-[clamp(2.4rem,4.5vw,3.9rem)] font-black tracking-[-0.03em] leading-[0.95] text-[#141414]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              HELLO
            </motion.h2>
          </div>

          <div className="space-y-3.5 text-[14.5px] sm:text-[15.2px] leading-[1.64] text-[#222222]">
            {PROFILE.bioParagraphs.map((para, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.52, ease: EDITORIAL_EASE, delay: 0.08 + idx * 0.07 }}
                className={idx === 0 ? 'font-bold text-[#111111]' : 'font-normal'}
              >
                {para}
              </motion.p>
            ))}
          </div>

          {/* Education + Quick Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EDITORIAL_EASE, delay: 0.32 }}
            className="mt-8 pt-6 border-t border-[#111111]/15"
          >
            <h3
              className="text-[1.2rem] sm:text-[1.45rem] font-extrabold tracking-[-0.02em] text-[#141414] uppercase mb-2"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              EDUCATION
            </h3>
            <p className="font-bold text-[14.5px] text-[#111111]">{PROFILE.education.title}</p>
            <p className="text-[13.5px] text-[#444444] mt-0.5">{PROFILE.education.subtitle}</p>

            {/* Archival micro metrics strip */}
            <div className="grid grid-cols-3 gap-3 mt-6 pt-5 border-t border-dashed border-[#111111]/18">
              {[
                { num: '5+', label: 'YRS CODING' },
                { num: '15', label: 'PUBLIC REPOS' },
                { num: '18', label: 'AGE' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div
                    className="text-[1.5rem] sm:text-[1.75rem] font-black leading-none text-[#111111]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {stat.num}
                  </div>
                  <div
                    className="text-[9.5px] tracking-[0.1em] text-[#555555] uppercase mt-1"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* RIGHT COLUMN — Interactive SKILLS Spotlight + EXPERIENCE */}
        <div className="md:col-span-4 flex flex-col gap-9">
          <div>
            <div className="overflow-hidden mb-4">
              <motion.h3
                initial={{ y: '100%' }}
                whileInView={{ y: '0%' }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
                className="text-[1.25rem] sm:text-[1.55rem] font-extrabold tracking-[-0.02em] text-[#141414] uppercase"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                SKILLS
              </motion.h3>
            </div>

            <div className="grid grid-cols-3 gap-3 max-w-[260px]">
              {SKILL_ITEMS.map((skill, idx) => {
                const isSelected = hoveredSkill === skill.name
                return (
                  <motion.div
                    key={skill.name}
                    className="group relative flex flex-col items-center"
                    onMouseEnter={() => setHoveredSkill(skill.name)}
                    onMouseLeave={() => setHoveredSkill(null)}
                    initial={{ opacity: 0, scale: 0.72, rotate: idx % 2 === 0 ? -6 : 6 }}
                    whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      type: 'spring',
                      stiffness: 290,
                      damping: 20,
                      delay: 0.06 + idx * 0.04,
                    }}
                  >
                    <motion.div
                      data-cursor="TOOL"
                      whileHover={{ y: -5, rotate: idx % 2 === 0 ? -4 : 4, scale: 1.08 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                      className={`w-[64px] h-[64px] sm:w-[68px] sm:h-[68px] rounded-[14px] flex items-center justify-center shadow-sm cursor-pointer hover:shadow-lg transition-shadow ${
                        isSelected ? 'ring-2 ring-[#E61923] ring-offset-2 ring-offset-[#ebebeb]' : ''
                      }`}
                      style={{
                        backgroundColor: skill.bg,
                        border: skill.border ? `2px solid ${skill.border}` : '1.5px solid rgba(0,0,0,0.08)',
                      }}
                    >
                      {skill.content}
                    </motion.div>
                    <span className="mt-1.5 text-[10.5px] font-medium text-[#333333] tracking-tight text-center leading-tight">
                      {skill.name}
                    </span>
                  </motion.div>
                )
              })}
            </div>

            {/* Interactive skill spotlight readout bar */}
            <div className="mt-4 min-h-[42px] max-w-[260px] border-t border-dashed border-[#111111]/20 pt-2.5">
              <AnimatePresence mode="wait">
                <motion.p
                  key={hoveredSkill || 'default'}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  className="text-[10.5px] leading-[1.45] text-[#444444]"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {hoveredSkill ? (
                    <>
                      <span className="font-bold text-[#E61923]">{hoveredSkill}:</span>{' '}
                      {SKILL_NOTES[hoveredSkill]}
                    </>
                  ) : (
                    <span className="text-[#666666]">↗ Hover any tool to inspect focus</span>
                  )}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          <div>
            <div className="overflow-hidden mb-3.5">
              <motion.h3
                initial={{ y: '100%' }}
                whileInView={{ y: '0%' }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
                className="text-[1.25rem] sm:text-[1.55rem] font-extrabold tracking-[-0.02em] text-[#141414] uppercase"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                EXPERIENCE
              </motion.h3>
            </div>

            <div className="space-y-4">
              {PROFILE.experience.map((item, idx) => (
                <div key={item.period} className="relative pl-3.5">
                  <motion.span
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.55, ease: EDITORIAL_EASE, delay: 0.15 + idx * 0.12 }}
                    className="absolute left-0 top-0 bottom-0 w-[2px] bg-[#E61923] origin-top"
                  />
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.48, ease: EDITORIAL_EASE, delay: 0.2 + idx * 0.12 }}
                  >
                    <div
                      className="text-[12.5px] font-bold tracking-[0.02em] text-[#111111]"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {item.period}
                    </div>
                    <div className="text-[14.5px] font-bold text-[#141414] mt-0.5">{item.role}</div>
                    <div className="text-[13px] text-[#4A4A4A]">{item.detail}</div>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
