import React, { useState } from 'react'
import './Contact.css'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  
  const [status, setStatus] = useState('idle') // idle, submitting, success, error
  const [errorMessage, setErrorMessage] = useState('')

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const validateEmail = (email) => {
    return String(email)
      .toLowerCase()
      .match(
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
      )
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Client-side validations
    if (!formData.name.trim() || !formData.email.trim() || !formData.subject.trim() || !formData.message.trim()) {
      setStatus('error')
      setErrorMessage('Please fill in all fields.')
      return
    }

    if (!validateEmail(formData.email.trim())) {
      setStatus('error')
      setErrorMessage('Please enter a valid email address.')
      return
    }

    setStatus('submitting')
    setErrorMessage('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      })

      if (response.ok) {
        setStatus('success')
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: ''
        })
      } else {
        const errorData = await response.json().catch(() => ({}))
        setStatus('error')
        setErrorMessage(errorData.error || 'Server encountered an issue. Please try again.')
      }
    } catch (err) {
      console.error('Submission error:', err)
      setStatus('error')
      setErrorMessage('Could not connect to the server. Please check your network.')
    }
  }

  return (
    <div className="section contact-section">
      <h2 className="section-title"><span className="gradient-accent-text">Get In Touch</span></h2>

      <div className="contact-grid">
        <div className="contact-info glass-panel">
          <h3 className="contact-subtitle">Let's Connect</h3>
          <p className="contact-intro">
            I am always open to discussing new full-stack engineering collaborations, AI modeling pipelines, 
            or internship opportunities. Feel free to shoot me a message!
          </p>

          <div className="info-items">
            <div className="info-item">
              <div className="info-icon-wrapper">
                <svg viewBox="0 0 24 24" className="info-icon" stroke="currentColor" strokeWidth="2" fill="none">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </div>
              <div className="info-content">
                <h4>Email</h4>
                <a href="mailto:lavish.work2007@gmail.com">lavish.work2007@gmail.com</a>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon-wrapper">
                <svg viewBox="0 0 24 24" className="info-icon" stroke="currentColor" strokeWidth="2" fill="none">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <div className="info-content">
                <h4>Location</h4>
                <p>Ghaziabad / Jodhpur, India</p>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon-wrapper">
                <svg viewBox="0 0 24 24" className="info-icon" stroke="currentColor" strokeWidth="2" fill="none">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                  <rect x="2" y="9" width="4" height="12"/>
                  <circle cx="4" cy="4" r="2"/>
                </svg>
              </div>
              <div className="info-content">
                <h4>LinkedIn</h4>
                <a href="https://www.linkedin.com/in/lavish2007/" target="_blank" rel="noopener noreferrer">
                  linkedin.com/in/lavish2007
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-form-container glass-panel">
          <form className="contact-form" onSubmit={handleSubmit}>
            
            {status === 'success' && (
              <div className="alert alert-success">
                <h4>✓ Message Sent!</h4>
                <p>Thank you, Lavish will get back to you as soon as possible.</p>
              </div>
            )}

            {status === 'error' && (
              <div className="alert alert-error">
                <h4>⚠ Warning</h4>
                <p>{errorMessage}</p>
              </div>
            )}

            <div className="form-group">
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="form-input"
                placeholder=" "
                disabled={status === 'submitting'}
                required
              />
              <label htmlFor="name" className="form-label">Your Name</label>
            </div>

            <div className="form-group">
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="form-input"
                placeholder=" "
                disabled={status === 'submitting'}
                required
              />
              <label htmlFor="email" className="form-label">Email Address</label>
            </div>

            <div className="form-group">
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                className="form-input"
                placeholder=" "
                disabled={status === 'submitting'}
                required
              />
              <label htmlFor="subject" className="form-label">Subject</label>
            </div>

            <div className="form-group">
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                className="form-input form-textarea"
                placeholder=" "
                disabled={status === 'submitting'}
                required
              ></textarea>
              <label htmlFor="message" className="form-label">Your Message</label>
            </div>

            <button 
              type="submit" 
              className="btn btn-primary submit-btn" 
              disabled={status === 'submitting'}
            >
              {status === 'submitting' ? (
                <>
                  <span className="spinner"></span>
                  Sending Message...
                </>
              ) : (
                <>
                  Send Message
                  <svg viewBox="0 0 24 24" className="btn-icon" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="22" y1="2" x2="11" y2="13" strokeLinecap="round"/>
                    <polygon points="22 2 15 22 11 13 2 9 22 2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Contact
