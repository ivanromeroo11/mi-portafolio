import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Hola, soy <span className="highlight">Iván Romero González</span>
            </h1>
            <p className="hero-subtitle">Desarrollador Full Stack</p>
            <p className="hero-description">
              Desarrollador Full Stack especializado en JavaScript, React y Node.js. 
              Creo aplicaciones web completas e intuitivas, desde sistemas de gestión hasta herramientas empresariales.
            </p>
            <div className="hero-buttons">
              <button 
                className="btn btn-primary"
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Ver Proyectos
              </button>
              <button 
                className="btn btn-secondary"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Contáctame
              </button>
            </div>
          </div>
          <div className="hero-image">
            <div className="profile-image">
              <div className="clean-avatar">
                <div className="avatar-border"></div>
                <div className="avatar-main">
                  <span className="initials">IR</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
