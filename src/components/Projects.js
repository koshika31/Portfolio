import React from 'react';

function Projects() {
  const projects = [
    {
      title: 'Portfolio Website',
      category: 'Web Development',
      tech: ['HTML5', 'CSS3', 'JavaScript (ES6+)'],
      bullets: [
        'Built a fully responsive personal portfolio website with a modern, mobile-first UI ensuring seamless experience across devices.',
        'Implemented clean, maintainable code structure following best practices for readability and scalability.',
        'Ensured cross-browser compatibility through rigorous testing and standards-compliant HTML5 and CSS3.'
      ],
      github: 'https://github.com/koshika31/portfolio',
      demo: '#home',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="16" height="14" x="4" y="3" rx="2"/><line x1="12" x2="12" y1="17" y2="21"/><line x1="8" x2="16" y1="21" y2="21"/></svg>
      )
    },
    {
      title: 'Library Management System',
      category: 'Web Application',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Local Storage'],
      bullets: [
        'Developed a web-based library management system with full CRUD operations for adding, updating, and deleting book records.',
        'Utilized Local Storage for persistent data management, enabling book tracking without a backend database.',
        'Designed a user-friendly, responsive interface to simplify book management for end users.'
      ],
      github: 'https://github.com/koshika31/library-management',
      demo: '#',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/><path d="M6 6h10"/><path d="M6 10h10"/></svg>
      )
    },
    {
      title: 'Weather App',
      category: 'Web Application',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Weather REST API'],
      bullets: [
        'Integrated a REST API to fetch and display real-time weather updates based on user location input.',
        'Implemented asynchronous JavaScript with robust error handling to ensure reliable weather data retrieval.',
        'Designed a responsive, dynamic UI for optimal viewing experience across desktop and mobile devices.'
      ],
      github: 'https://github.com/koshika31/weather-app',
      demo: '#',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v2"/><path d="m4.9 4.9 1.4 1.4"/><path d="M20 12h2"/><path d="m19.1 4.9-1.4 1.4"/><path d="M15 13a3 3 0 1 0-6 0c0 2.2 2.7 5.7 3 6 .3-.3 3-3.8 3-6Z"/><path d="M12 22v-3"/><path d="M2 12h2"/><path d="m4.9 19.1 1.4-1.4"/><path d="m19.1 19.1-1.4-1.4"/></svg>
      )
    }
  ];

  return (
    <section id="projects" className="projects-section section-padding">
      <div className="container">
        <div className="section-title-wrapper">
          <span className="section-subtitle">My Creations</span>
          <h2 className="section-title">Featured Projects</h2>
        </div>

        <div className="projects-grid">
          {projects.map((proj, idx) => (
            <div key={idx} className="project-card glass">
              <div className="proj-card-header">
                <div className="proj-icon-box">{proj.icon}</div>
                <div className="proj-category-badge">{proj.category}</div>
              </div>

              <div className="proj-card-body">
                <h3 className="project-title">{proj.title}</h3>
                
                <ul className="proj-highlights">
                  {proj.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="proj-bullet">
                      <span className="proj-bullet-dot"></span>
                      <p>{bullet}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="proj-card-footer">
                <div className="proj-tech-tags">
                  {proj.tech.map((t, tIdx) => (
                    <span key={tIdx} className="proj-tech-tag">{t}</span>
                  ))}
                </div>

                <div className="proj-links">
                  <a 
                    href={proj.github} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="proj-link-btn" 
                    title="View Source Code"
                    id={`project-github-link-${idx}`}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                    Code
                  </a>
                  {proj.demo && (
                    <a 
                      href={proj.demo} 
                      className="proj-link-btn primary" 
                      title="View Live Demo"
                      id={`project-demo-link-${idx}`}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" x2="21" y1="14" y2="3"/></svg>
                      Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
