import React, { useState } from 'react'
import './Experience.css'

function Experience() {
  const [expandedIndex, setExpandedIndex] = useState(null)

  const toggleExpand = (index) => {
    if (expandedIndex === index) {
      setExpandedIndex(null)
    } else {
      setExpandedIndex(index)
    }
  }

  const education = [
    {
      institution: 'KIET Group of Institutions, Ghaziabad',
      degree: 'B.Tech in Information Technology',
      period: 'Starting 2026',
      summary: 'Focusing on computer systems engineering, web architectures, and scalable software platforms.',
      details: [
        'Curriculum emphasizes Software Engineering models, Advanced Networking, and Operating Systems.',
        'Hands-on labs in Database Management (SQL/NoSQL) and Object-Oriented Programming (Java/C++).',
        'Integration of modern web development and software lifecycle methodologies.'
      ],
      color: 'var(--accent-teal)'
    },
    {
      institution: 'Indian Institute of Technology (IIT) Jodhpur',
      degree: 'Bachelor of Science (BS) in AI & Data Science',
      period: 'Ongoing',
      summary: 'Specializing in computational systems, statistical learning, and machine learning architectures.',
      details: [
        'Rigorous modules covering Machine Learning, Data Analytics, and Linear Algebra/Calculus foundations.',
        'Explorations in Deep Learning models, Natural Language Processing, and Computer Vision.',
        'Practical coding in Python for data pipeline engineering, model training, and performance validation.'
      ],
      color: 'var(--accent-indigo)'
    }
  ]

  return (
    <div className="section experience-section">
      <h2 className="section-title"><span className="gradient-accent-text">Education Timeline</span></h2>

      <div className="timeline-container">
        {education.map((edu, idx) => {
          const isExpanded = expandedIndex === idx
          return (
            <div key={idx} className="timeline-item">
              <div className="timeline-dot" style={{ backgroundColor: edu.color, boxShadow: `0 0 10px ${edu.color}` }}></div>
              <div className="timeline-date">{edu.period}</div>
              
              <div className={`timeline-card glass-panel ${isExpanded ? 'expanded' : ''}`} onClick={() => toggleExpand(idx)}>
                <div className="timeline-header">
                  <div>
                    <h3 className="timeline-degree">{edu.degree}</h3>
                    <h4 className="timeline-institution" style={{ color: edu.color }}>{edu.institution}</h4>
                  </div>
                  <button className="timeline-toggle-btn" aria-label="Toggle details">
                    <svg 
                      className={`chevron-icon ${isExpanded ? 'rotate' : ''}`} 
                      viewBox="0 0 24 24" 
                      width="24" 
                      height="24"
                      stroke="currentColor" 
                      strokeWidth="2" 
                      fill="none"
                    >
                      <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                  </button>
                </div>

                <p className="timeline-summary">{edu.summary}</p>

                {/* Collapsible detail drawer */}
                <div className={`timeline-drawer ${isExpanded ? 'show' : ''}`}>
                  <ul className="timeline-details-list">
                    {edu.details.map((detail, dIdx) => (
                      <li key={dIdx} className="timeline-detail-item">{detail}</li>
                    ))}
                  </ul>
                </div>

                <div className="timeline-click-hint">
                  {isExpanded ? 'Click to collapse details' : 'Click to expand details'}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="resume-download-container">
        <a 
          href="/resume.pdf" 
          download="Lavish_Resume.pdf" 
          className="btn btn-primary resume-btn"
          onClick={(e) => {
            // Check if file exists, if not we log a helpful alert
            console.log('Downloading resume file placeholder...');
          }}
        >
          <svg viewBox="0 0 24 24" className="btn-icon" width="20" height="20" stroke="currentColor" strokeWidth="2.5" fill="none">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Download Resume
        </a>
      </div>
    </div>
  )
}

export default Experience
