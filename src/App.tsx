import { motion, useScroll, useSpring } from 'motion/react'
import { AtolyeSection } from '@/components/AtolyeSection'
import { CliSection } from '@/components/CliSection'
import { FeatureCards } from '@/components/FeatureCards'
import { Hero } from '@/components/Hero'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteNav } from '@/components/SiteNav'
import { VoiceSection } from '@/components/VoiceSection'

export default function App() {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 28,
    mass: 0.35,
  })

  return (
    <div className="relative min-h-screen bg-cream text-ink">
      {/* motion: sayfa kaydırma ilerlemesi (ince pas çizgisi) */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-rust"
      />

      <SiteNav />

      <main>
        <Hero />
        <FeatureCards />
        <VoiceSection />
        <CliSection />
        <AtolyeSection />
      </main>

      <SiteFooter />
    </div>
  )
}
