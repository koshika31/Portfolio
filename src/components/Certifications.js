import React from 'react';

function Certifications() {
  const certifications = [
    {
      title: 'Database Management Essentials',
      issuer: 'University of Colorado',
      date: 'March 2025',
      bullets: [
        'Gained foundational knowledge of SQL, relational databases, database design, normalization, and query optimization fundamentals.'
      ],
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/></svg>
      )
    }
  ];

  const achievements = [
    {
      title: '100+ DSA Problems Solved',
      desc: 'Solved over 100+ Data Structures and Algorithms problems, reinforcing problem-solving skills and code efficiency.',
      metric: '100+'
    },
    {
      title: 'Active React.js Learner',
      desc: 'Continuously conceptualizing and building web applications to expand front-end expertise.',
      metric: 'React'
    },
    {
      title: 'Regular Java Practice',
      desc: 'Developing consistent object-oriented programming concepts and practices daily.',
      metric: 'Java'
    },
    {
      title: 'Self-Driven Initiative',
      desc: 'Demonstrated high interest in software engineering paradigms and web applications.',
      metric: 'Web'
    }
  ];

  return (
    <section id="credentials" className="credentials-section section-padding">
      <div className="container">
        <div className="section-title-wrapper">
          <span className="section-subtitle">Credentials & Milestones</span>
          <h2 className="section-title">Certifications & Achievements</h2>
        </div>

        <div className="credentials-grid">
          {/* Certifications Column */}
          <div className="certs-column">
            <h3 className="column-heading">Certifications</h3>
            <div className="certs-list">
              {certifications.map((cert, idx) => (
                <div key={idx} className="cert-card glass">
                  <div className="cert-header">
                    <span className="cert-icon-box">{cert.icon}</span>
                    <div className="cert-meta">
                      <h4 className="cert-title">{cert.title}</h4>
                      <p className="cert-details">
                        {cert.issuer} &bull; <span>{cert.date}</span>
                      </p>
                    </div>
                  </div>
                  <div className="cert-body">
                    <ul className="cert-bullets">
                      {cert.bullets.map((bullet, bIdx) => (
                        <li key={bIdx}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements Column */}
          <div className="achievements-column">
            <h3 className="column-heading">Key Achievements</h3>
            <div className="achievements-grid-list">
              {achievements.map((ach, idx) => (
                <div key={idx} className="achievement-item-card glass">
                  <div className="ach-metric-badge">{ach.metric}</div>
                  <div className="ach-content">
                    <h4 className="ach-title">{ach.title}</h4>
                    <p className="ach-desc">{ach.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Certifications;
