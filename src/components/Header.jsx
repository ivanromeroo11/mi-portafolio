import React, { useState, useEffect } from 'react';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth <= 768);
      if (window.innerWidth > 768) {
        setIsMobileMenuOpen(false);
      }
    };

    checkIfMobile();
    window.addEventListener('resize', checkIfMobile);

    return () => window.removeEventListener('resize', checkIfMobile);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false); // Cerrar menú móvil después de hacer clic
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="header">
      <div className="container">
        <div className="logo">
          <h2>Iván Romero</h2>
        </div>
        
        {isMobile && (
          <button 
            className="mobile-menu-toggle"
            onClick={toggleMobileMenu}
            aria-label="Toggle mobile menu"
          >
            <span className={`hamburger ${isMobileMenuOpen ? 'active' : ''}`}>
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>
        )}
        
        <nav className={`nav ${isMobile ? 'mobile-nav' : ''} ${isMobileMenuOpen ? 'mobile-nav-open' : ''}`}>
          <ul className="nav-list">
            <li><button onClick={() => scrollToSection('home')} className="nav-link">Inicio</button></li>
            <li><button onClick={() => scrollToSection('about')} className="nav-link">Sobre mí</button></li>
            <li><button onClick={() => scrollToSection('skills')} className="nav-link">Habilidades</button></li>
            <li><button onClick={() => scrollToSection('projects')} className="nav-link">Proyectos</button></li>
            <li><button onClick={() => scrollToSection('contact')} className="nav-link">Contacto</button></li>
          </ul>
        </nav>
        
        {isMobileMenuOpen && <div className="mobile-overlay" onClick={toggleMobileMenu}></div>}
      </div>
    </header>
  );
};

export default Header;