import React from 'react'
import './Footer.css'

function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-left">
          <p className="footer-copy">
            &copy; {new Date().getFullYear()} <span className="gradient-accent-text">Lavish</span>. All rights reserved.
          </p>
        </div>

        <div className="footer-center">
          <p className="footer-credits">Designed &amp; Built with ☕ &amp; React</p>
        </div>

        <div className="footer-right">
          <button className="scroll-top-btn" onClick={handleScrollToTop} aria-label="Scroll to top">
            <svg viewBox="0 0 24 24" className="scroll-icon" width="20" height="20" stroke="currentColor" strokeWidth="2.5" fill="none">
              <polyline points="18 15 12 9 6 15"></polyline>
            </svg>
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
