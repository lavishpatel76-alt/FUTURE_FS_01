import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  const [theme, setTheme] = useState('dark')
  const [activeSection, setActiveSection] = useState('home')

  // Theme Toggler
  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(nextTheme)
    document.documentElement.setAttribute('data-theme', nextTheme)
  }

  // Set default theme attribute on mount
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark')
  }, [])

  // Section Tracking via Intersection Observer
  useEffect(() => {
    const sections = document.querySelectorAll('section[id]')
    
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -40% 0px', // Triggers when section occupies middle of viewport
      threshold: 0
    }

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id)
        }
      })
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)
    sections.forEach((section) => observer.observe(section))

    return () => {
      sections.forEach((section) => observer.unobserve(section))
    }
  }, [])

  // Scroll Reveal Animations
  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal')
    
    const revealOnScroll = () => {
      reveals.forEach((reveal) => {
        const windowHeight = window.innerHeight
        const revealTop = reveal.getBoundingClientRect().top
        const revealPoint = 100
        
        if (revealTop < windowHeight - revealPoint) {
          reveal.classList.add('active')
        } else {
          // Keep it active once triggered to avoid jarring effects
        }
      })
    }

    window.addEventListener('scroll', revealOnScroll)
    // Run once on load to reveal hero
    setTimeout(revealOnScroll, 100)

    return () => window.removeEventListener('scroll', revealOnScroll)
  }, [])

  return (
    <div className="app-container">
      {/* Background radial glow */}
      <div className="glow" style={{ position: 'fixed', width: '100vw', height: '100vh', zIndex: -2 }} />
      
      <Navbar activeSection={activeSection} theme={theme} toggleTheme={toggleTheme} />
      
      <section id="home">
        <Hero />
      </section>
      
      <section id="about" className="reveal">
        <About />
      </section>
      
      <section id="experience" className="reveal">
        <Experience />
      </section>
      
      <section id="projects" className="reveal">
        <Projects />
      </section>
      
      <section id="contact" className="reveal">
        <Contact />
      </section>
      
      <Footer />
    </div>
  )
}

export default App
