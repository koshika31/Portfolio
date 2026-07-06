import React from 'react';

function Experience() {
  const experiences = [
    {
      role: 'Social Media Head',
      company: 'CodeGenX – DIT University Tech Club',
      duration: 'January 2026 – Present',
      bullets: [
        'Managed official social media platforms across multiple channels, increasing engagement and online reach by consistently publishing promotional content for technical events and coding competitions.',
        'Designed graphics and visual content for hackathons, workshops, and club events, strengthening brand identity and audience engagement.',
        'Coordinated logistics and promotional strategy for workshops and hackathons in collaboration with club members, ensuring smooth execution and high student participation.',
        'Drove event announcements and outreach campaigns, growing the technical community and improving visibility of club initiatives.',
        'Collaborated cross-functionally with club members and organizers to support branding initiatives and maintain consistent messaging across platforms.'
      ],
      tags: ['Social Media Strategy', 'Graphic Design', 'Logistics & Event Coordination', 'Outreach & Growth', 'Cross-Functional Collaboration']
    }
  ];

  return (
    <section id="experience" className="experience-section section-padding bg-alt">
      <div className="container">
        <div className="section-title-wrapper">
          <span className="section-subtitle">My Journey</span>
          <h2 className="section-title">Experience & Leadership</h2>
        </div>

        <div className="experience-container">
          {experiences.map((exp, idx) => (
            <div key={idx} className="experience-card glass">
              <div className="exp-card-header">
                <div className="exp-title-info">
                  <h3 className="exp-role">{exp.role}</h3>
                  <h4 className="exp-company">{exp.company}</h4>
                </div>
                <div className="exp-duration-badge">{exp.duration}</div>
              </div>

              <div className="exp-card-body">
                <ul className="exp-bullets-list">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="exp-bullet-item">
                      <span className="bullet-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                      </span>
                      <p>{bullet}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="exp-card-footer">
                <span className="footer-label">Key Competencies:</span>
                <div className="exp-tags-container">
                  {exp.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="exp-tag">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
