import { motion } from "framer-motion";

export default function Experience() {
  return (
    <section id="experience" className="section experience-section">
      <div className="section-header">
        <h2>Experience</h2>
        <p>Where I’ve been building and learning</p>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="experience-card"
      >
        <div className="experience-header">
          <div>
            <h3>Web Developer Intern</h3>
            <span>January 2026 – Present</span>
          </div>
          <div className="experience-badge">Current</div>
        </div>

        <ul className="experience-points">
          <li>Developing responsive and interactive web interfaces using React and modern UI frameworks.</li>
          <li>Building scalable frontend components and optimizing application performance.</li>
          <li>Collaborating with designers and backend developers to deliver real-world features.</li>
          <li>Actively contributing to product improvements, UI refinements, and bug fixes.</li>
        </ul>
      </motion.div>
    </section>
  );
}
