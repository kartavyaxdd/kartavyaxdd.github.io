import React, { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [label, setLabel] = useState('')
  const [hovered, setHovered] = useState(false)
  const [pressed, setPressed] = useState(false)

  const mx = useMotionValue(-100)
  const my = useMotionValue(-100)

  const ringX = useSpring(mx, { stiffness: 320, damping: 28, mass: 0.45 })
  const ringY = useSpring(my, { stiffness: 320, damping: 28, mass: 0.45 })

  useEffect(() => {
    if (typeof window === 'undefined') return
    const isFine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!isFine || reduced) return

    setEnabled(true)

    const onMove = (e) => {
      mx.set(e.clientX)
      my.set(e.clientY)
      if (!visible) setVisible(true)

      const target = e.target?.closest?.('[data-cursor], a, button')
      if (target) {
        const customLabel = target.getAttribute?.('data-cursor') || ''
        setLabel(customLabel)
        setHovered(true)
      } else {
        setLabel('')
        setHovered(false)
      }
    }

    const onLeave = () => setVisible(false)
    const onEnter = () => setVisible(true)
    const onDown = () => setPressed(true)
    const onUp = () => setPressed(false)

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('pointerup', onUp, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)

    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
    }
  }, [mx, my, visible])

  if (!enabled) return null

  const hasLabel = Boolean(label)

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] hidden md:block" aria-hidden="true">
      {/* Crisp center ink dot */}
      <motion.div
        style={{ x: mx, y: my, translateX: '-50%', translateY: '-50%' }}
        animate={{
          opacity: visible && !hasLabel ? 1 : 0,
          scale: pressed ? 0.6 : 1,
        }}
        transition={{ duration: 0.15 }}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-[#E61923]"
      />

      {/* Lagging spring ring / contextual label pill */}
      <motion.div
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.9 : 1,
          width: hasLabel ? 'auto' : hovered ? 44 : 28,
          height: hasLabel ? 30 : hovered ? 44 : 28,
          paddingLeft: hasLabel ? 12 : 0,
          paddingRight: hasLabel ? 12 : 0,
          backgroundColor: hasLabel ? '#E61923' : hovered ? 'rgba(230, 25, 35, 0.1)' : 'rgba(0,0,0,0)',
          borderColor: hasLabel ? '#E61923' : hovered ? '#E61923' : 'rgba(17, 17, 17, 0.55)',
        }}
        transition={{ type: 'spring', stiffness: 420, damping: 28 }}
        className="fixed top-0 left-0 rounded-full border-[1.5px] flex items-center justify-center whitespace-nowrap shadow-sm"
      >
        {hasLabel && (
          <span
            className="text-[9.5px] font-bold tracking-[0.12em] text-white uppercase leading-none"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            {label}
          </span>
        )}
      </motion.div>
    </div>
  )
}
