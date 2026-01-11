import React from 'react'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { LandingSection } from './sections/LandingSection'
import { ProjectsSection } from './sections/ProjectsSection'
import { StackSection } from './sections/StackSection'
import { AboutSection } from './sections/AboutSection'
import { ContactSection } from './sections/ContactSection'
import './index.css'

function App() {
  return (
    <div className="bg-white dark:bg-dark-950 text-dark-950 dark:text-dark-50 transition-colors duration-300">
      <Header />
      <main>
        <LandingSection />
        <ProjectsSection />
        <StackSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
