import React from 'react';

function Skills() {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
      ),
      skills: ['Java', 'JavaScript (ES6+)', 'C (Basic)']
    },
    {
      title: 'Frontend Development',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/></svg>
      ),
      skills: ['React.js', 'HTML5 & CSS3', 'Responsive Web Design', 'Tailwind CSS', 'Bootstrap', 'DOM Manipulation']
    },
    {
      title: 'Data Structures & Algorithms',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="m4.93 4.93 4.24 4.24"/><path d="m14.83 9.17 4.24-4.24"/><path d="m14.83 14.83 4.24 4.24"/><path d="m9.17 14.83-4.24 4.24"/></svg>
      ),
      skills: ['Arrays & Strings', 'Linked Lists', 'Stacks & Queues', 'HashMaps', 'Sorting & Searching', 'Recursion & Algorithms', 'Problem Solving']
    },
    {
      title: 'Tools & Technologies',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
      ),
      skills: ['Git & GitHub', 'VS Code', 'IntelliJ IDEA', 'Chrome DevTools']
    }
  ];

  return (
    <section id="skills" className="skills-section section-padding bg-alt">
      <div className="container">
        <div className="section-title-wrapper">
          <span className="section-subtitle">What I Do</span>
          <h2 className="section-title">Technical Skills</h2>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="skills-category-card glass">
              <div className="skills-category-header">
                <span className="skills-category-icon">{category.icon}</span>
                <h3 className="skills-category-title">{category.title}</h3>
              </div>
              <div className="skills-list">
                {category.skills.map((skill, sIdx) => (
                  <span key={sIdx} className="skill-badge-interactive">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
