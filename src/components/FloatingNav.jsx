import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const NAV_ITEMS = [
  { id: 'about', label: 'ABOUT' },
  { id: 'studio', label: 'STUDIO' },
  { id: 'projects', label: 'WORK' },
  { id: 'contact', label: 'CONTACT' },
]

export default function FloatingNav() {
  const [visible, setVisible] = useState(false)
  const [active, setActive] = useState('about')

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 340)

      // Determine active section based on viewport center
      const mid = window.scrollY + window.innerHeight * 0.42
      let current = 'about'
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id)
        if (el && el.offsetTop <= mid) {
          current = item.id
        }
      }
      setActive(current)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 20, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          aria-label="Primary sections"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1 p-1.5 rounded-full bg-[#0d0d0f]/92 backdrop-blur-md border border-white/15 shadow-[0_14px_34px_-10px_rgba(0,0,0,0.45)]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                data-cursor="GO"
                className={`relative px-3.5 sm:px-4 py-1.5 rounded-full text-[10px] sm:text-[10.5px] font-bold tracking-[0.12em] uppercase transition-colors ${
                  isActive ? 'text-white' : 'text-white/60 hover:text-white'
                }`}
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {isActive && (
                  <motion.span
                    layoutId="floatingNavActive"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#E61923]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            )
          })}
        </motion.nav>
      )}
    </AnimatePresence>
  )
}
