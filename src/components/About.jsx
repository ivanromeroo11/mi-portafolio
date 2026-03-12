import React from 'react';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Sobre Mí</h2>
          <p className="section-description">Conoce más sobre mi experiencia y trayectoria profesional</p>
        </div>
        <div className="about-content">
          <div className="about-text">
            <p>
              Soy desarrollador Full Stack especializado en JavaScript, React y Node.js. 
              He desarrollado más de 5 proyectos web completos, incluyendo un sistema de gestión de pedidos y punto de venta, 
              una plataforma de gestión de propiedades inmobiliarias y DevJobs, una plataforma especializada para que desarrolladores encuentren oportunidades laborales.
            </p>
            <p>
              Tengo experiencia sólida construyendo APIs REST, gestionando bases de datos PostgreSQL, implementando autenticación JWT y desplegando aplicaciones web. 
              Mi enfoque se centra en crear soluciones completas que combinan interfaces de usuario intuitivas con backends robustos y escalables.
            </p>
            <div className="about-stats">
              <div className="stat-item">
                <h3>5+</h3>
                <p>Proyectos Full Stack</p>
              </div>
              <div className="stat-item">
                <h3>10+</h3>
                <p>Tecnologías Dominadas</p>
              </div>
              <div className="stat-item">
                <h3>100%</h3>
                <p>Dedicación al Código</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;