import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Contáctame</h2>
          <p className="section-description">¿Tienes un proyecto en mente? ¡Hablemos!</p>
        </div>
        <div className="contact-content">
          <div className="contact-info">
            <h3>Información de Contacto</h3>
            <div className="contact-item">
              <strong>Email:</strong>
              <a href="mailto:ivanromero5520@gmail.com">ivanromero5520@gmail.com</a>
            </div>
            <div className="contact-item">
              <strong>Teléfono:</strong>
              <a href="tel:+34633358640">+34 633 358 640</a>
            </div>
            <div className="contact-item">
              <strong>Ubicación:</strong>
              <span>España</span>
            </div>
            <div className="social-links">
              <a href="https://www.linkedin.com/in/iván-romero-gonzalez-64915b267/" target="_blank" rel="noopener noreferrer" className="social-link">
                <span>📫 LinkedIn</span>
              </a>
              <a href="https://github.com/ivanromeroo11" target="_blank" rel="noopener noreferrer" className="social-link">
                <span>💻 GitHub</span>
              </a>
              <a href="mailto:ivanromero5520@gmail.com" className="social-link">
                <span>✉️ Escríbeme</span>
              </a>
            </div>
            <div className="contact-cta">
              <p>Estoy disponible para nuevos proyectos y oportunidades laborales. ¡No dudes en contactarme!</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;