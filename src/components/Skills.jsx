function Skills() {
  const skillCategories = [
    {
      title: 'Frontend',
      skills: ['HTML5', 'CSS', 'JavaScript', 'React'],
      icon: '🎨'
    },
    {
      title: 'Backend',
      skills: ['Node.js', 'Express.js', 'MongoDB', 'MySQL'],
      icon: '⚙️'
    },
    {
      title: 'Programming',
      skills: ['Java', 'Python', 'C', 'Kotlin'],
      icon: '💻'
    },
    {
      title: 'Development',
      skills: ['Web App Development', 'Android App Development'],
      icon: '📱'
    }
  ];

  return (
    <section className="skills" id="skills">
      <div className="container">
        <h2 className="section-title">
          <span className="gradient-text">Tech Stack</span>
        </h2>
        <p className="section-subtitle">Technologies I work with</p>

        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="category-icon">{category.icon}</div>
              <h3 className="category-title">{category.title}</h3>
              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <span key={skillIndex} className="skill-tag">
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
