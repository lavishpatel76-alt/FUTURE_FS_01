import React, { useState } from 'react'
import './About.css'

function About() {
  const [activeCategory, setActiveCategory] = useState('All')

  const categories = ['All', 'Frontend', 'Backend', 'AI & Data Science', 'Tools']

  const skills = [
    { name: 'React.js', category: 'Frontend' },
    { name: 'JavaScript (ES6+)', category: 'Frontend' },
    { name: 'HTML5 & CSS3', category: 'Frontend' },
    { name: 'Responsive Layouts', category: 'Frontend' },
    { name: 'CSS Variables & Animations', category: 'Frontend' },
    
    { name: 'Node.js', category: 'Backend' },
    { name: 'Express.js', category: 'Backend' },
    { name: 'RESTful APIs', category: 'Backend' },
    { name: 'SQLite / Databases', category: 'Backend' },
    
    { name: 'Python', category: 'AI & Data Science' },
    { name: 'Machine Learning', category: 'AI & Data Science' },
    { name: 'Deep Learning Basics', category: 'AI & Data Science' },
    { name: 'Data Analysis & Stats', category: 'AI & Data Science' },
    { name: 'Data Structures & Algos', category: 'AI & Data Science' },
    
    { name: 'Git & GitHub', category: 'Tools' },
    { name: 'VS Code IDE', category: 'Tools' },
    { name: 'npm package manager', category: 'Tools' },
    { name: 'Postman API Testing', category: 'Tools' }
  ]

  const handleCategorySelect = (category) => {
    setActiveCategory(category)
  }

  return (
    <div className="section about-section">
      <h2 className="section-title"><span className="gradient-accent-text">About Me</span></h2>
      
      <div className="about-grid">
        <div className="about-text-column glass-panel">
          <h3 className="about-subtitle">Who I Am</h3>
          <p className="about-bio">
            I am a highly motivated technology student with a strong passion for software engineering, 
            artificial intelligence, and full-stack development. I believe in writing clean, performant, 
            and visually captivating code.
          </p>
          <p className="about-bio">
            Currently, I am pursuing a **Bachelor of Science in AI & Data Science from IIT Jodhpur** and starting a 
            **B.Tech in Information Technology from KIET Ghaziabad**. This double-academic track allows me to combine 
            advanced computational intelligence theories with hands-on software development disciplines.
          </p>
          <p className="about-bio">
            My engineering goals focus on building smart web applications that leverage machine learning models 
            to offer personalized experiences, automate complex workflows, and present data interactively.
          </p>
        </div>

        <div className="about-skills-column glass-panel">
          <h3 className="about-subtitle">Technical Ecosystem</h3>
          
          <div className="skills-filter">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => handleCategorySelect(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="skills-grid">
            {skills.map((skill, idx) => {
              const isMatch = activeCategory === 'All' || skill.category === activeCategory
              return (
                <div 
                  key={idx} 
                  className={`skill-card ${isMatch ? 'skill-highlight' : 'skill-dimmed'}`}
                >
                  <span className="skill-category-tag">{skill.category}</span>
                  <h4 className="skill-name">{skill.name}</h4>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
