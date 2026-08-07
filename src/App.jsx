import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import TopMarquee from './components/TopMarquee'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import AboutSection from './components/AboutSection'
import ArchiveSection from './components/ArchiveSection'
import ProjectsSection from './components/ProjectsSection'
import ServicesSection from './components/ServicesSection'
import ContactSection from './components/ContactSection'
import { LanguageProvider } from './contexts/LanguageContext'

function App() {
  const lenisRef = useRef(null)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    lenisRef.current = lenis

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
  }, [])

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-cream text-charcoal antialiased">
        <TopMarquee />
        <Navbar />
        <main>
          <Hero />
          <AboutSection />
          <ArchiveSection />
          <ProjectsSection />
          <ServicesSection />
          <ContactSection />
          <footer className="border-t-2 border-charcoal bg-cream py-12 px-6">
            <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-4">
              <span className="font-display text-2xl tracking-wide text-charcoal">FADIL LABS</span>
              <p className="text-sm text-charcoal/70">
                &copy; {new Date().getFullYear()} Fadil Labs. All rights reserved.
              </p>
            </div>
          </footer>
        </main>
      </div>
    </LanguageProvider>
  )
}

export default App
