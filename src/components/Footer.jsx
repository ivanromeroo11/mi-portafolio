import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <p>&copy; 2026 Iván Romero González. Todos los derechos reservados.</p>
          <div className="footer-links">
            <a href="#home">Inicio</a>
            <a href="#about">Sobre mí</a>
            <a href="#projects">Proyectos</a>
            <a href="#contact">Contacto</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;