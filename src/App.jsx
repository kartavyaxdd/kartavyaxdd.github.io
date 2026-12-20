import React from 'react'
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion'
import Preloader from './components/Preloader'
import CustomCursor from './components/CustomCursor'
import FloatingNav from './components/FloatingNav'
import HeroSection from './components/HeroSection'
import BioSection from './components/BioSection'
import TornBanner from './components/TornBanner'
import StudioSection from './components/StudioSection'
import ProjectsSection from './components/ProjectsSection'
import ContactFooter from './components/ContactFooter'

function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] bg-[#E61923] origin-left z-50 pointer-events-none"
      style={{ scaleX }}
      aria-hidden="true"
    />
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Preloader />
      <CustomCursor />
      <div className="paper-grid-bg min-h-screen w-full overflow-x-clip">
        <ScrollProgressBar />
        <main>
          <HeroSection />
          <BioSection />
          <TornBanner />
          <StudioSection />
          <ProjectsSection />
        </main>
        <ContactFooter />
        <FloatingNav />
      </div>
    </MotionConfig>
  )
}
