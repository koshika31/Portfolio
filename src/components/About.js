import React from 'react';

function About() {
  const softSkills = [
    'Problem Solving', 'Communication', 'Leadership', 
    'Teamwork', 'Adaptability', 'Time Management', 'Quick Learning'
  ];

  const languages = [
    { name: 'English', level: 'Professional' },
    { name: 'Hindi', level: 'Native' }
  ];

  return (
    <section id="about" className="about-section section-padding">
      <div className="container">
        <div className="section-title-wrapper">
          <span className="section-subtitle">Get To Know Me</span>
          <h2 className="section-title">About Me</h2>
        </div>

        <div className="about-grid">
          <div className="about-text-content">
            <h3 className="about-heading">Passionate Developer & Problem Solver</h3>
            <p className="about-paragraph">
              I am a B.Tech Computer Science student with a strong foundation in Frontend Development, React.js, JavaScript, HTML, and CSS. My development skills are complemented by a solid proficiency in Java and Data Structures & Algorithms.
            </p>
            <p className="about-paragraph">
              Adept at problem-solving, I'm quick to learn new technologies and highly passionate about building scalable, efficient software solutions that deliver fantastic user experiences. I am actively seeking a Software Engineering internship to apply my technical skills and contribute to real-world impact.
            </p>

            <div className="soft-skills-wrapper">
              <h4 className="sub-heading">Soft Skills</h4>
              <div className="skills-tags-container">
                {softSkills.map((skill, index) => (
                  <span key={index} className="skill-tag soft-skill">{skill}</span>
                ))}
              </div>
            </div>

            <div className="languages-wrapper">
              <h4 className="sub-heading">Languages</h4>
              <div className="languages-list">
                {languages.map((lang, index) => (
                  <div key={index} className="language-badge">
                    <span className="lang-name">{lang.name}</span>
                    <span className="lang-level">{lang.level}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="education-timeline-wrapper">
            <h3 className="about-heading">Education</h3>
            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-date">2023 – 2027</div>
                <div className="timeline-content glass">
                  <h4 className="timeline-title">Bachelor of Technology (B.Tech)</h4>
                  <h5 className="timeline-subtitle">Computer Science & Engineering</h5>
                  <p className="timeline-institution">DIT University, Dehradun</p>
                  <p className="timeline-description">
                    Focusing on Data Structures & Algorithms, Software Engineering, Database Management, and Web Development. Actively building technical capabilities and participating in campus coding communities.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="interests-card glass">
              <h4 className="interests-heading">My Interests</h4>
              <div className="interests-grid">
                <div className="interest-item">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 3.42-1.5 5.5.5-2.08.5-4.24 2-5.5Z"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2Zm0 16c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6Z"/></svg>
                  <span>UI/UX Design</span>
                </div>
                <div className="interest-item">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="4 17 10 11 16 17"/><polyline points="8 13 14 7 20 13"/></svg>
                  <span>Frontend Dev</span>
                </div>
                <div className="interest-item">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="m10 15 5-3-5-3v6Z"/></svg>
                  <span>Problem Solving</span>
                </div>
                <div className="interest-item">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                  <span>Competitive Coding</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
