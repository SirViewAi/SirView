import { AtolyeSection } from '@/components/AtolyeSection'
import { CellField } from '@/components/CellField'
import { CliSection } from '@/components/CliSection'
import { FeatureCards } from '@/components/FeatureCards'
import { Hero } from '@/components/Hero'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteNav } from '@/components/SiteNav'
import { VoiceSection } from '@/components/VoiceSection'

export default function App() {
  return (
    <div className="relative overflow-clip bg-paper text-ink">
      <SiteNav />

      <main>
        <Hero />
        <FeatureCards />
        <VoiceSection />
        <CliSection />
        <AtolyeSection />
      </main>

      <SiteFooter />
      <CellField />
    </div>
  )
}
