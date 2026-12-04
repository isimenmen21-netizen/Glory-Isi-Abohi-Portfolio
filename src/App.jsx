import { useCallback, useState } from 'react'
import BackgroundFX from './components/BackgroundFX'
import BackToTop from './components/BackToTop'
import ScrollProgress from './components/ScrollProgress'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SelectedWork from './components/SelectedWork'
import Marquee from './components/Marquee'
import Capabilities from './components/Capabilities'
import DesignProcess from './components/DesignProcess'
import AllProjects from './components/AllProjects'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ProjectModal from './components/ProjectModal'
import { ToastProvider } from './components/Toast'

const NOISE =
  'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'160\' height=\'160\' viewBox=\'0 0 160 160\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'160\' height=\'160\' filter=\'url(%23n)\' opacity=\'0.55\'/%3E%3C/svg%3E")'

export default function App() {
  const [activeProject, setActiveProject] = useState(null)
  const closeProject = useCallback(() => setActiveProject(null), [])

  return (
    <ToastProvider>
      <div className="relative min-h-screen overflow-x-clip">
        <BackgroundFX />
        <ScrollProgress />

        <div className="relative z-10">
          <Navbar />
          <main>
            <Hero />
            <SelectedWork onOpenProject={setActiveProject} />
            <Marquee />
            <Capabilities />
            <DesignProcess />
            <AllProjects onOpenProject={setActiveProject} />
            <About />
            <Contact />
          </main>
          <Footer />
        </div>

        <ProjectModal project={activeProject} onClose={closeProject} />
        <BackToTop />

        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[70] opacity-[0.03] mix-blend-overlay"
          style={{ backgroundImage: NOISE }}
        />
      </div>
    </ToastProvider>
  )
}
