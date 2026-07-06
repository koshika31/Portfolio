import React from 'react';

function Hero() {
  const handleScrollToContact = (e) => {
    e.preventDefault();
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-background-glow"></div>
      <div className="hero-container">
        <div className="hero-content">
          <span className="hero-badge">Available for Internships</span>
          <h1 className="hero-title">
            Hi, I'm <span className="highlight-text">Koshika Singh</span>
          </h1>
          <h2 className="hero-subtitle">Frontend Developer | Aspiring Software Engineer</h2>
          <p className="hero-description">
            I am a B.Tech Computer Science & Engineering student passionate about crafting sleek, high-performance web applications and mastering Data Structures and Algorithms. I build scalable frontend systems with clean and standard code.
          </p>

          <div className="hero-info-grid">
            <div className="hero-info-item">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              <a href="mailto:koshikasingh26@gmail.com">koshikasingh26@gmail.com</a>
            </div>
            <div className="hero-info-item">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
              <span>Dehradun, India</span>
            </div>
            <div className="hero-info-item">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              <a href="tel:+918960710374">+91 8960710374</a>
            </div>
          </div>

          <div className="hero-socials">
            <a href="https://linkedin.com/in/koshika31" target="_blank" rel="noopener noreferrer" className="social-icon-link" aria-label="LinkedIn Profile" id="linkedin-profile-link">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
            <a href="https://github.com/koshika31" target="_blank" rel="noopener noreferrer" className="social-icon-link" aria-label="GitHub Profile" id="github-profile-link">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
            </a>
            <a href="https://leetcode.com/u/koshika_singh" target="_blank" rel="noopener noreferrer" className="social-icon-link" aria-label="LeetCode Profile" id="leetcode-profile-link">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15.5l-4.5-4.5 1.41-1.41L11 14.67l6.59-6.59 1.41 1.41L11 17.5z" />
              </svg>
            </a>
          </div>

          <div className="hero-actions">
            <a 
              href="/Koshika_Singh_Resume.pdf" 
              download="Koshika_Singh_Resume.pdf" 
              className="btn btn-primary"
              id="download-resume-btn"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '8px'}}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
              Download Resume
            </a>
            <a 
              href="#contact" 
              onClick={handleScrollToContact} 
              className="btn btn-secondary"
              id="hero-contact-btn"
            >
              Get in Touch
            </a>
          </div>
        </div>

        <div className="hero-graphic">
          <div className="graphic-sphere"></div>
          <div className="graphic-card glass">
            <div className="card-header-dots">
              <span className="dot dot-red"></span>
              <span className="dot dot-yellow"></span>
              <span className="dot dot-green"></span>
            </div>
            <pre className="code-snippet">
              <code>
{`const developer = {
  name: "Koshika Singh",
  role: "Frontend Developer",
  skills: ["React", "JavaScript", "Java", "DSA"],
  passions: ["Sleek UI/UX", "Problem Solving"],
  learning: "Always emerging techs"
};`}
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
