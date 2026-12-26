import { Footer } from './components/Footer'
import { ProjectShowcase } from './components/ProjectShowcase'
import { ResearchSection } from './components/ResearchSection'
import { SmoothScrollProvider } from './components/SmoothScrollProvider'
import { StoryTimeline } from './components/StoryTimeline'
import { TelemetryHud } from './components/TelemetryHud'
import { ZoomHero } from './components/ZoomHero'

function App() {
  return (
    <SmoothScrollProvider>
      <TelemetryHud />
      <main className="min-h-screen w-full bg-[#070709] text-[#ededf0]">
        <ZoomHero />
        <ProjectShowcase />
        <StoryTimeline />
        <ResearchSection />
        <Footer />
      </main>
    </SmoothScrollProvider>
  )
}

export default App
