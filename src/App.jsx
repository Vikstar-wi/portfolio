import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import ScrollProgress from './components/ScrollProgress'
import LoadingScreen from './components/LoadingScreen'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import Contact from './sections/Contact'

export default function App() {
  const [loading, setLoading] = useState(true)

  return (
    <>
      <AnimatePresence>
        {loading && (
          <LoadingScreen key="loader" onComplete={() => setLoading(false)} />
        )}
      </AnimatePresence>

      {!loading && (
        <>
          <ScrollProgress />
          <Navbar />
          <main>
            <Hero />
            <div className="border-t border-white/[0.04]" />
            <About />
            <div className="border-t border-white/[0.04]" />
            <Skills />
            <div className="border-t border-white/[0.04]" />
            <Projects />
            <div className="border-t border-white/[0.04]" />
            <Experience />
            <div className="border-t border-white/[0.04]" />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </>
  )
}
