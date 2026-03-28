import React from 'react'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import SkillsSection from './components/SkillsSection'
import AcademicsSection from './components/AcademicsSection'
import AchievementsSection from './components/AchievementsSection'
import ContactSection from './components/ContactSection'
import useRevealOnScroll from '../../hooks/useRevealOnScroll'

export default function HomePage() {
  useRevealOnScroll() // default .reveal items will animate
  return (
    <div className="space-y-20">
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <AcademicsSection />
      <AchievementsSection />
      <ContactSection />
    </div>
  )
}
