import React, { useEffect, useRef, useState } from 'react'

const NUM_FRAMES = 8
const STEP_DEG = 360 / NUM_FRAMES // 45°
const FRAME_SRCS = Array.from({ length: NUM_FRAMES }, (_, i) => `/images/turnaround/angle_${i}.png`)
const AUTO_SPEED_DEG_PER_SEC = 52 // ~6.9s per calm full 360° revolution

export default function TurntableCharacter() {
  const imgRefs = useRef([])
  const shadowRef = useRef(null)
  const orbitDotRef = useRef(null)
  const degLabelRef = useRef(null)
  const stageRef = useRef(null)

  const angleRef = useRef(0) // continuous 0..360°
  const velocityRef = useRef(AUTO_SPEED_DEG_PER_SEC) // deg/s with smooth inertia
  const hoveredRef = useRef(false)
  const draggingRef = useRef(false)
  const lastPointerX = useRef(0)
  const lastPointerTime = useRef(0)
  const lastTimeRef = useRef(0)
  const [isDragging, setIsDragging] = useState(false)

  // Preload all 8 frames once
  useEffect(() => {
    FRAME_SRCS.forEach((src) => {
      const img = new Image()
      img.src = src
    })
  }, [])

  // Locked 60fps animation loop updating DOM styles directly (zero React re-renders)
  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let rafId = 0

    const renderFrame = (deg) => {
      const norm = ((deg % 360) + 360) % 360
      const rad = (norm * Math.PI) / 180

      const exactIdx = norm / STEP_DEG
      const idxA = Math.floor(exactIdx) % NUM_FRAMES
      const idxB = (idxA + 1) % NUM_FRAMES
      const rawT = exactIdx - Math.floor(exactIdx)

      // Smooth S-curve easing for organic cross-transition
      const t = rawT * rawT * (3 - 2 * rawT)

      // Boosted overlap alpha so combined opacity stays ~97% solid (zero ghost dimming!)
      const opA = Math.min(1, Math.max(0, (1 - t) * 1.55))
      const opB = Math.min(1, Math.max(0, t * 1.55))

      // Subtle matched 3D yaw & sway so the turn reads as continuous physical rotation
      const yawA = -t * 14
      const yawB = (1 - t) * 14
      const swayA = -t * 2.2
      const swayB = (1 - t) * 2.2
      const bobY = Math.sin(rad * 2) * 1.2

      for (let i = 0; i < NUM_FRAMES; i++) {
        const el = imgRefs.current[i]
        if (!el) continue
        if (i === idxA) {
          el.style.opacity = opA.toFixed(3)
          el.style.zIndex = t < 0.5 ? '3' : '2'
          el.style.transform = `translate3d(${swayA.toFixed(2)}px, ${bobY.toFixed(2)}px, 0) perspective(950px) rotateY(${yawA.toFixed(2)}deg)`
        } else if (i === idxB) {
          el.style.opacity = opB.toFixed(3)
          el.style.zIndex = t >= 0.5 ? '3' : '2'
          el.style.transform = `translate3d(${swayB.toFixed(2)}px, ${bobY.toFixed(2)}px, 0) perspective(950px) rotateY(${yawB.toFixed(2)}deg)`
        } else {
          el.style.opacity = '0'
          el.style.zIndex = '1'
        }
      }

      // Exact cosine-driven contact shadow width (wider front/back, narrower side profile)
      if (shadowRef.current) {
        const scaleX = 0.56 + 0.44 * Math.abs(Math.cos(rad))
        shadowRef.current.style.transform = `translateX(-50%) scaleX(${scaleX.toFixed(3)})`
      }

      // Live orbiting crimson indicator bead gliding along the elliptical floor ring
      if (orbitDotRef.current) {
        const xPct = 50 + Math.sin(rad) * 31
        const yPct = 6.2 + Math.cos(rad) * 2.3
        const dotScale = 0.72 + (Math.cos(rad) + 1) * 0.22
        const inFront = Math.cos(rad) >= 0
        orbitDotRef.current.style.left = `${xPct.toFixed(2)}%`
        orbitDotRef.current.style.bottom = `${(11 - yPct).toFixed(2)}%`
        orbitDotRef.current.style.transform = `translate(-50%, 50%) scale(${dotScale.toFixed(2)})`
        orbitDotRef.current.style.opacity = inFront ? '0.95' : '0.35'
      }

      // Live rounded degree readout
      if (degLabelRef.current) {
        const displayDeg = String(Math.round(norm) % 360).padStart(3, '0')
        degLabelRef.current.textContent = draggingRef.current
          ? `DRAG ${displayDeg}°`
          : hoveredRef.current
            ? `${displayDeg}°`
            : `↻ ${displayDeg}°`
      }
    }

    // Draw initial frame immediately
    renderFrame(angleRef.current)

    const tick = (now) => {
      if (!lastTimeRef.current) lastTimeRef.current = now
      const dt = Math.min(0.05, (now - lastTimeRef.current) / 1000)
      lastTimeRef.current = now

      if (!draggingRef.current && !reduced) {
        // Weighted turntable damping: smoothly eases down on hover and glides back up on leave
        const targetSpeed = hoveredRef.current ? 0 : AUTO_SPEED_DEG_PER_SEC
        velocityRef.current += (targetSpeed - velocityRef.current) * Math.min(1, dt * 4.5)
        angleRef.current = (angleRef.current + velocityRef.current * dt + 360) % 360
      }

      renderFrame(angleRef.current)
      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(rafId)
  }, [])

  const handlePointerDown = (e) => {
    draggingRef.current = true
    setIsDragging(true)
    lastPointerX.current = e.clientX
    lastPointerTime.current = performance.now()
    velocityRef.current = 0
    e.currentTarget.setPointerCapture?.(e.pointerId)
  }

  const handlePointerMove = (e) => {
    if (!draggingRef.current) return
    const now = performance.now()
    const dx = e.clientX - lastPointerX.current
    const dt = Math.max(0.008, (now - lastPointerTime.current) / 1000)

    // Smooth continuous drag sensitivity (1.4° per pixel)
    const deltaDeg = dx * 1.4
    angleRef.current = (angleRef.current + deltaDeg + 360) % 360
    velocityRef.current = Math.max(-260, Math.min(260, deltaDeg / dt))

    lastPointerX.current = e.clientX
    lastPointerTime.current = now
  }

  const handlePointerUp = () => {
    draggingRef.current = false
    setIsDragging(false)
  }

  return (
    <div
      ref={stageRef}
      className="relative w-full max-w-[270px] border-[1.5px] border-[#E61923] bg-transparent group select-none"
      onMouseEnter={() => {
        hoveredRef.current = true
      }}
      onMouseLeave={() => {
        hoveredRef.current = false
        draggingRef.current = false
        setIsDragging(false)
      }}
      title="Hover to ease to a stop · Drag left/right to spin 360°"
    >
      {/* 8 Transform anchor squares */}
      <span className="w-2.5 h-2.5 bg-white border-[1.5px] border-[#E61923] absolute -top-[5px] -left-[5px] z-20 transition-transform duration-200 group-hover:scale-125" />
      <span className="w-2.5 h-2.5 bg-white border-[1.5px] border-[#E61923] absolute -top-[5px] left-1/2 -translate-x-1/2 z-20 transition-transform duration-200 group-hover:scale-125" />
      <span className="w-2.5 h-2.5 bg-white border-[1.5px] border-[#E61923] absolute -top-[5px] -right-[5px] z-20 transition-transform duration-200 group-hover:scale-125" />
      <span className="w-2.5 h-2.5 bg-white border-[1.5px] border-[#E61923] absolute top-1/2 -translate-y-1/2 -right-[5px] z-20 transition-transform duration-200 group-hover:scale-125" />
      <span className="w-2.5 h-2.5 bg-white border-[1.5px] border-[#E61923] absolute -bottom-[5px] -right-[5px] z-20 transition-transform duration-200 group-hover:scale-125" />
      <span className="w-2.5 h-2.5 bg-white border-[1.5px] border-[#E61923] absolute -bottom-[5px] left-1/2 -translate-x-1/2 z-20 transition-transform duration-200 group-hover:scale-125" />
      <span className="w-2.5 h-2.5 bg-white border-[1.5px] border-[#E61923] absolute -bottom-[5px] -left-[5px] z-20 transition-transform duration-200 group-hover:scale-125" />
      <span className="w-2.5 h-2.5 bg-white border-[1.5px] border-[#E61923] absolute top-1/2 -translate-y-1/2 -left-[5px] z-20 transition-transform duration-200 group-hover:scale-125" />

      {/* Transparent 60fps interpolated turnaround viewport */}
      <div
        data-cursor="DRAG 360°"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`relative aspect-[2/3] w-full overflow-hidden touch-none ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {/* Subtle left/right elevation ruler ticks for flagship studio CAD feel */}
        <div className="pointer-events-none absolute left-1.5 top-[12%] bottom-[12%] flex flex-col justify-between opacity-35" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5, 6].map((t) => (
            <span key={t} className={`block h-[1px] bg-[#E61923] ${t % 3 === 0 ? 'w-2.5' : 'w-1.5'}`} />
          ))}
        </div>
        <div className="pointer-events-none absolute right-1.5 top-[12%] bottom-[12%] flex flex-col justify-between items-end opacity-35" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5, 6].map((t) => (
            <span key={t} className={`block h-[1px] bg-[#E61923] ${t % 3 === 0 ? 'w-2.5' : 'w-1.5'}`} />
          ))}
        </div>
        {/* Dashed red 3D orbit ring under sneakers */}
        <div
          className="pointer-events-none absolute left-1/2 bottom-[2.2%] -translate-x-1/2 w-[62%] h-[9%] rounded-full border border-dashed border-[#E61923]/55"
          style={{ transform: 'perspective(420px) rotateX(68deg)' }}
          aria-hidden="true"
        />

        {/* Orbiting crimson tracking bead moving continuously around the floor ring */}
        <span
          ref={orbitDotRef}
          className="pointer-events-none absolute w-2 h-2 rounded-full bg-[#E61923] z-10 shadow-sm"
          aria-hidden="true"
        />

        {/* Exact cosine-scaled contact shadow */}
        <div
          ref={shadowRef}
          className="pointer-events-none absolute left-1/2 bottom-[3.2%] w-[52%] h-[4.5%] rounded-full will-change-transform"
          style={{
            transform: 'translateX(-50%) scaleX(1)',
            background:
              'radial-gradient(ellipse at center, rgba(17,17,17,0.28) 0%, rgba(17,17,17,0.08) 56%, transparent 78%)',
          }}
          aria-hidden="true"
        />

        {/* Stacked transparent PNG angles driven at 60fps directly via refs */}
        {FRAME_SRCS.map((src, i) => (
          <img
            key={src}
            ref={(el) => {
              imgRefs.current[i] = el
            }}
            src={src}
            alt={i === 0 ? '360° rotating anime character of Kartavya Sharma' : ''}
            aria-hidden={i !== 0}
            draggable={false}
            className="absolute inset-0 w-full h-full object-contain pointer-events-none select-none will-change-transform"
            style={{
              opacity: i === 0 ? 1 : 0,
              filter: 'drop-shadow(0 10px 14px rgba(0, 0, 0, 0.14))',
            }}
          />
        ))}
      </div>

      {/* Tiny artboard / live angle readout underneath */}
      <div
        className="absolute -bottom-6 left-0 right-0 flex items-center justify-between text-[10px] tracking-[0.06em] text-[#555555] uppercase"
        style={{ fontFamily: 'var(--font-mono)' }}
      >
        <span className="inline-flex items-center gap-1.5">
          <span>KARTAVYA_01.3D</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#E61923] animate-pulse" />
        </span>
        <span ref={degLabelRef} className="tabular-nums text-[#111111] font-semibold">
          ↻ 000°
        </span>
      </div>
    </div>
  )
}
