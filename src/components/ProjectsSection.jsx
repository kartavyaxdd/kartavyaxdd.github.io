import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Star, X } from 'lucide-react'
import { PROJECTS, PROFILE } from '../data/portfolioData'
import { BurstIcon, SparkleIcon, ClubIcon, GithubMark } from './Icons'

const EDITORIAL_EASE = [0.22, 1, 0.36, 1]
const CATEGORIES = ['ALL', 'FULL STACK', 'AI / ML', '3D & MOTION']

const LANG_COLORS = {
  Python: '#3776AB',
  TypeScript: '#3178C6',
  JavaScript: '#EAB308',
  Swift: '#F05138',
}

export default function ProjectsSection() {
  const [active, setActive] = useState('ALL')
  const [selectedProject, setSelectedProject] = useState(null)

  const filtered =
    active === 'ALL' ? PROJECTS : PROJECTS.filter((p) => p.category === active)

  // Close case-study modal on Escape
  useEffect(() => {
    if (!selectedProject) return
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedProject(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selectedProject])

  return (
    <section
      id="projects"
      className="relative z-10 w-full max-w-[1200px] mx-auto px-5 sm:px-8 pt-6 pb-24 sm:pb-32"
    >
      {/* Header row */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            className="inline-flex items-center gap-2 text-[#141414] mb-3"
          >
            <BurstIcon className="w-5 h-5 animate-slow-spin" />
            <SparkleIcon className="w-5 h-5 text-[#E61923]" />
            <ClubIcon className="w-5 h-5" />
            <span
              className="text-[10.5px] font-bold tracking-[0.14em] uppercase text-[#555555] ml-1"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              03 / ARCHIVE
            </span>
          </motion.div>

          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: '100%' }}
              whileInView={{ y: '0%' }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.62, ease: EDITORIAL_EASE }}
              className="text-[clamp(2rem,4.4vw,3.4rem)] font-black tracking-[-0.03em] leading-[0.95] text-[#141414] uppercase"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              SELECTED
              <br />
              WORK
            </motion.h2>
          </div>
        </div>

        {/* Category Filter Tabs with smooth shared-element pill glide */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const isActive = active === cat
            return (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`relative px-3.5 py-1.5 text-[11px] font-bold tracking-[0.08em] uppercase border-[1.5px] border-[#111111] transition-colors cursor-pointer ${
                  isActive ? 'text-white' : 'bg-white/80 text-[#111111] hover:bg-white'
                }`}
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeFilterPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 bg-[#111111] shadow-[3px_3px_0px_#E61923] -z-0"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Zine Project Grid with clickable Case Study cards */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project, index) => (
            <motion.article
              key={project.id}
              data-cursor="OPEN"
              layout
              onClick={() => setSelectedProject({ ...project, index: index + 1 })}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.18 } }}
              transition={{
                layout: { type: 'spring', stiffness: 280, damping: 26 },
                opacity: { duration: 0.32, delay: index * 0.04 },
                y: { duration: 0.42, ease: EDITORIAL_EASE, delay: index * 0.04 },
                scale: { duration: 0.32, ease: EDITORIAL_EASE },
              }}
              className="zine-card flex flex-col justify-between p-5 sm:p-6 group cursor-pointer"
            >
              <div>
                {/* Top meta line */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className="text-[10px] font-bold tracking-[0.1em] px-2 py-0.5 border border-[#111111] bg-[#EBEBEB] text-[#111111] uppercase transition-colors group-hover:bg-[#E61923] group-hover:text-white group-hover:border-[#E61923]"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {String(index + 1).padStart(2, '0')} / {project.category}
                  </span>

                  <div className="flex items-center gap-2.5 text-[11px] font-semibold text-[#333333]">
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        className="w-2.5 h-2.5 rounded-full inline-block"
                        style={{ backgroundColor: LANG_COLORS[project.language] || '#111' }}
                      />
                      {project.language}
                    </span>
                    {project.stars > 0 && (
                      <span className="inline-flex items-center gap-0.5 text-[#111111]">
                        <Star className="w-3 h-3 fill-[#E61923] text-[#E61923]" />
                        {project.stars}
                      </span>
                    )}
                  </div>
                </div>

                <h3
                  className="text-[1.2rem] font-extrabold tracking-[-0.02em] text-[#111111] leading-snug mb-2.5 group-hover:text-[#E61923] transition-colors"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {project.name}
                </h3>

                <p className="text-[13.5px] leading-[1.6] text-[#333333] mb-5">
                  {project.description}
                </p>
              </div>

              <div>
                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10.5px] font-medium px-2 py-0.5 bg-[#111111]/6 text-[#222222]"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Action links */}
                <div className="pt-3.5 border-t border-[#111111]/15 flex items-center justify-between gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#111111] hover:text-[#E61923] transition-colors"
                  >
                    <GithubMark className="w-3.5 h-3.5" />
                    <span>Source</span>
                  </a>

                  {project.live ? (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 text-[12px] font-bold text-[#E61923] hover:underline group/link"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                    </a>
                  ) : (
                    <span
                      className="text-[10.5px] font-bold tracking-[0.08em] uppercase text-[#666666] group-hover:text-[#111111] transition-colors"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      Case Study ↗
                    </span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Bottom GitHub link bar */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
        className="mt-12 flex justify-center"
      >
        <motion.a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noreferrer"
          whileHover={{ x: -2, y: -2 }}
          whileTap={{ x: 1, y: 1 }}
          className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#111111] text-white text-[12px] font-bold tracking-[0.08em] uppercase border-[1.5px] border-[#111111] shadow-[5px_5px_0px_#E61923] hover:shadow-[7px_7px_0px_#E61923] transition-shadow"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          <GithubMark className="w-4 h-4" />
          <span>All 15 Repos on github.com/{PROFILE.githubHandle}</span>
          <ArrowUpRight className="w-4 h-4" />
        </motion.a>
      </motion.div>

      {/* Flagship Brutalist Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[75] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.name}
          >
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 280, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[660px] bg-[#ebebeb] border-[2px] border-[#111111] shadow-[10px_10px_0px_#E61923] p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 w-9 h-9 bg-[#111111] text-white flex items-center justify-center hover:bg-[#E61923] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Top meta */}
              <div
                className="flex flex-wrap items-center gap-3 text-[10.5px] font-bold tracking-[0.12em] uppercase text-[#444444] mb-4 pr-10"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                <span className="px-2 py-0.5 bg-[#E61923] text-white">
                  {String(selectedProject.index).padStart(2, '0')} / {selectedProject.category}
                </span>
                <span>{selectedProject.year}</span>
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: LANG_COLORS[selectedProject.language] || '#111' }}
                  />
                  {selectedProject.language}
                </span>
                {selectedProject.stars > 0 && (
                  <span className="inline-flex items-center gap-1 text-[#111111]">
                    <Star className="w-3 h-3 fill-[#E61923] text-[#E61923]" />
                    {selectedProject.stars} stars
                  </span>
                )}
              </div>

              <h3
                className="text-[clamp(1.6rem,3.6vw,2.4rem)] font-black tracking-[-0.03em] leading-[1.02] text-[#111111] mb-2"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {selectedProject.name}
              </h3>

              <p
                className="text-[11px] font-bold tracking-[0.08em] uppercase text-[#555555] mb-5"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                ROLE — {selectedProject.role}
              </p>

              <p className="text-[15px] leading-[1.68] text-[#222222] mb-6">
                {selectedProject.description}
              </p>

              {/* Key Highlights */}
              {selectedProject.highlights?.length > 0 && (
                <div className="mb-6 pt-5 border-t border-[#111111]/15">
                  <h4
                    className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#E61923] mb-3"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    KEY HIGHLIGHTS
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedProject.highlights.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-[14px] leading-[1.55] text-[#222222]">
                        <span className="mt-[7px] w-1.5 h-1.5 bg-[#E61923] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-7">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-semibold px-2.5 py-1 bg-white border border-[#111111]/20 text-[#111111]"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Action buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#111111]/15">
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#111111] text-white text-[12px] font-bold tracking-[0.06em] uppercase hover:bg-[#E61923] transition-colors"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  <GithubMark className="w-4 h-4" />
                  <span>View on GitHub</span>
                </a>

                {selectedProject.live && (
                  <a
                    href={selectedProject.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-white text-[#111111] border-[1.5px] border-[#111111] text-[12px] font-bold tracking-[0.06em] uppercase hover:bg-[#E61923] hover:text-white hover:border-[#E61923] transition-colors"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    <span>Open Live Site</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
