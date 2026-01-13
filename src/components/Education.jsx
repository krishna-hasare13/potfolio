function Education() {
  const educationData = [
    {
      institution: 'D.Y. Patil School of Engineering & Management, Kolhapur',
      degree: 'Bachelor of Engineering',
      period: 'Aug 2023 - Present',
      score: 'CGPA: 7.76/10',
      icon: '🎓'
    },
    {
      institution: 'Vivekanand College, Kolhapur',
      degree: '12th Grade',
      period: '2023',
      score: 'Percentage: 66.83%',
      icon: '📚'
    },
    {
      institution: 'Radhabai Shinde English Medium School, Kolhapur',
      degree: '10th Grade',
      period: '2021',
      score: 'Percentage: 91.20%',
      icon: '🏫'
    }
  ];

  const certifications = [
    {
      title: 'Alpha - DSA with Java',
      icon: '🏆'
    },
    {
      title: 'Delta - Full Stack Web Development',
      icon: '🏆'
    }
  ];

  const volunteering = [
    {
      title: 'Secretary, CSI Student Chapter',
      description: 'Led technical events and speaker sessions, strengthening student participation and technical engagement.',
      icon: '👥'
    },
    {
      title: 'Hackathons & Competitions',
      description: 'Participated in intercollegiate hackathons and coding competitions, contributing to rapid prototyping and team strategy.',
      icon: '🏃'
    }
  ];

  return (
    <section className="education" id="education">
      <div className="container">
        <h2 className="section-title">
          <span className="gradient-text">Education & Achievements</span>
        </h2>

        <div className="education-content">
          <div className="education-section">
            <h3 className="subsection-title">Education</h3>
            <div className="timeline">
              {educationData.map((edu, index) => (
                <div key={index} className="timeline-item" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="timeline-icon">{edu.icon}</div>
                  <div className="timeline-content">
                    <h4 className="timeline-title">{edu.institution}</h4>
                    <p className="timeline-subtitle">{edu.degree}</p>
                    <div className="timeline-meta">
                      <span className="timeline-period">{edu.period}</span>
                      <span className="timeline-score">{edu.score}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="side-content">
            <div className="certifications-section">
              <h3 className="subsection-title">Certifications</h3>
              <div className="certifications-list">
                {certifications.map((cert, index) => (
                  <div key={index} className="cert-card" style={{ animationDelay: `${index * 0.1}s` }}>
                    <span className="cert-icon">{cert.icon}</span>
                    <p className="cert-title">{cert.title}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="volunteering-section">
              <h3 className="subsection-title">Volunteering</h3>
              <div className="volunteering-list">
                {volunteering.map((vol, index) => (
                  <div key={index} className="vol-card" style={{ animationDelay: `${index * 0.1}s` }}>
                    <div className="vol-icon">{vol.icon}</div>
                    <div className="vol-content">
                      <h4 className="vol-title">{vol.title}</h4>
                      <p className="vol-description">{vol.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
