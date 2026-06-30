import React, { useState, useEffect } from 'react'
import './Hero.css'

function Hero() {
  const titles = [
    'IIT Jodhpur BS in AI & Data Science',
    'KIET Ghaziabad BTech in IT',
    'Full Stack Web Developer',
    'AI & Machine Learning Enthusiast'
  ]

  const [currentTitleIndex, setCurrentTitleIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [typingSpeed, setTypingSpeed] = useState(100)

  useEffect(() => {
    let timer
    const currentFullText = titles[currentTitleIndex]

    if (isDeleting) {
      // Deleting characters
      timer = setTimeout(() => {
        setDisplayText(currentFullText.substring(0, displayText.length - 1))
        setTypingSpeed(40) // Faster when deleting
      }, typingSpeed)
    } else {
      // Adding characters
      timer = setTimeout(() => {
        setDisplayText(currentFullText.substring(0, displayText.length + 1))
        setTypingSpeed(80)
      }, typingSpeed)
    }

    // Handles logic pauses
    if (!isDeleting && displayText === currentFullText) {
      // Pause at full text
      timer = setTimeout(() => setIsDeleting(true), 2000)
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false)
      setCurrentTitleIndex((prev) => (prev + 1) % titles.length)
      setTypingSpeed(300) // Pause before typing new text
    }

    return () => clearTimeout(timer)
  }, [displayText, isDeleting, currentTitleIndex])

  const handleScrollTo = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="hero-container">
      {/* Decorative Blur Blobs */}
      <div className="blob-blur blob-1"></div>
      <div className="blob-blur blob-2"></div>
      <div className="blob-blur blob-3"></div>

      <div className="hero-content">
        <h4 className="hero-welcome">Hi, my name is</h4>
        <h1 className="hero-name gradient-accent-text">Lavish.</h1>
        <h2 className="hero-title">
          I am a <span className="typewriter-text">{displayText}</span>
          <span className="typewriter-cursor">|</span>
        </h2>
        <p className="hero-description">
          I build high-fidelity full-stack web applications and train intelligent AI/ML models. 
          Currently pursuing my <strong className="highlight">BS in AI & Data Science at IIT Jodhpur</strong> 
          and starting my <strong className="highlight">BTech in Information Technology at KIET Ghaziabad</strong>, 
          bridging advanced data theories with robust software solutions.
        </p>

        <div className="hero-actions">
          <button className="btn btn-primary" onClick={() => handleScrollTo('projects')}>
            Explore Projects
            <svg className="btn-icon" viewBox="0 0 24 24" width="20" height="20">
              <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </svg>
          </button>
          <button className="btn btn-secondary" onClick={() => handleScrollTo('contact')}>
            Get in Touch
          </button>
        </div>

        <div className="hero-socials">
          {/* GitHub Icon */}
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="GitHub">
            <svg viewBox="0 0 24 24" className="svg-icon">
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
            </svg>
          </a>

          {/* LinkedIn Icon */}
          <a href="https://www.linkedin.com/in/lavish2007/" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
            <svg viewBox="0 0 24 24" className="svg-icon">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
            </svg>
          </a>

          {/* Mail Icon */}
          <a href="mailto:lavish.work2007@gmail.com" className="social-link" aria-label="Email">
            <svg viewBox="0 0 24 24" className="svg-icon" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <polyline points="22,6 12,13 2,6"/>
            </svg>
          </a>
        </div>
      </div>

      {/* Mouse scroll down indicator */}
      <div className="scroll-indicator" onClick={() => handleScrollTo('about')}>
        <span className="mouse-wheel"></span>
      </div>
    </div>
  )
}

export default Hero
