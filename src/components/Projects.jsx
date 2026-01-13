function Projects() {
  const projects = [
    {
      title: 'Voice Phishing Detection System',
      type: 'AI/ML Project',
      period: 'October 2025 - Present',
      description: [
        'Engineered an advanced AI pipeline that converts captured voice input into text and analyzes it using a fine-tuned BERT model.',
        'Delivers real-time phishing threat detection with precise confidence scoring for high-risk voice interactions.'
      ],
      tags: ['AI/ML', 'BERT', 'NLP', 'Python'],
      status: 'In Progress',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      github: 'https://github.com/karanpatill/voice-phishing-detection'
    },
    {
      title: 'Smart School Bus Tracking Application',
      type: 'Android & Web',
      period: 'August 2025 - Present',
      description: [
        'Building an integrated school transport ecosystem with live GPS telemetry and RFID-based student verification.',
        'Developing a centralized admin console enabling intelligent route orchestration, fleet monitoring, and safety automation.'
      ],
      tags: ['Android', 'GPS', 'RFID', 'Real-time Tracking'],
      status: 'In Progress',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      github: 'https://github.com/krishna-hasare13/bus_tracking_app'
    },
    {
  title: 'Eklavya',
  type: 'AI-Based Dropout Prediction System',
  period: 'July 2025 - September 2025',
  description: [
    'Designed and deployed a machine learning system to predict student dropout risk using academic, behavioral, and attendance data.',
    'Built an interactive web dashboard to visualize predictions, risk scores, and actionable insights for institutions.'
  ],
  tags: ['Machine Learning', 'Python', 'Data Analysis', 'Dashboard', 'Education Tech'],
  status: 'Completed',
  gradient: 'linear-gradient(135deg, #34d399 0%, #059669 100%)',
  github: 'https://github.com/krishna-hasare13/project_eklavya'
  },
    {
      title: 'ZenToura',
      type: 'Full-Stack Web Application',
      period: 'May 2025 - June 2025',
      description: [
        'Developed a production-ready listing management platform with secure authentication and optimized CRUD workflows.',
        'Delivered a high-performance, responsive UI using Express.js, EJS, and MongoDB for seamless user experience.'
      ],
      tags: ['Express.js', 'MongoDB', 'EJS', 'Authentication'],
      status: 'Completed',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      github: 'https://github.com/krishna-hasare13/ZenToura'
    }
  ];

  return (
    <section className="projects" id="projects">
      <div className="container">
        <h2 className="section-title">
          <span className="gradient-text">Featured Projects</span>
        </h2>
        <p className="section-subtitle">Some things I've built</p>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card" style={{ animationDelay: `${index * 0.15}s` }}>
              
              {/* GitHub Button */}
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="github-btn"
                title="View on GitHub"
              >
                GitHub
              </a>

              <div className="project-gradient" style={{ background: project.gradient }}></div>

              <div className="project-content">
                <div className="project-header">
                  <div>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-type">{project.type}</p>
                  </div>
                  <span className={`status-badge ${project.status === 'Completed' ? 'completed' : 'in-progress'}`}>
                    {project.status}
                  </span>
                </div>

                <p className="project-period">{project.period}</p>

                <div className="project-description">
                  {project.description.map((desc, i) => (
                    <p key={i}>{desc}</p>
                  ))}
                </div>

                <div className="project-tags">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="tag">{tag}</span>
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

export default Projects;
