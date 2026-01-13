import { useState, useEffect } from 'react';

function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMenuOpen(false);
    }
  };

  return (
    <nav className={`navigation ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <div className="nav-logo">
          <span className="logo-text">&lt;KH /&gt;</span>
        </div>

        <button
          className={`menu-toggle ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`nav-menu ${menuOpen ? 'active' : ''}`}>
          <li>
            <button onClick={() => scrollToSection('skills')} className="nav-link">
              Skills
            </button>
          </li>

          <li>
            <button onClick={() => scrollToSection('experience')} className="nav-link">
              Experience
            </button>
          </li>

          <li>
            <button onClick={() => scrollToSection('projects')} className="nav-link">
              Projects
            </button>
          </li>

          <li>
            <button onClick={() => scrollToSection('education')} className="nav-link">
              Education
            </button>
          </li>

          {/* 
          <li>
            <a href="mailto:krishnahasare@gmail.com" className="nav-link contact-btn">
              Contact
            </a>
          </li> 
          */}
        </ul>
      </div>
    </nav>
  );
}

export default Navigation;
