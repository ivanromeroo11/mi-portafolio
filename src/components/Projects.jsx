import React from 'react';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "Sistema de Gestión de Pedidos y Punto de Venta",
      description: "Aplicación web full stack desarrollada para gestionar pedidos, productos y stock en un comercio local. Incluye gestión de productos, control de stock, sistema de pedidos, panel de administración y roles de usuario. Este proyecto demuestra la capacidad de desarrollar una aplicación completa con frontend, backend y base de datos.",
      technologies: ["React", "Node.js", "Express", "PostgreSQL", "RESTful APIs", "JWT"],
      backendUrl: "https://github.com/ivanromeroo11/backend",
      frontendUrl: "https://github.com/ivanromeroo11/frontend"
    },
    {
      id: 2,
      title: "Plataforma de Gestión de Propiedades",
      description: "Aplicación web para visualizar y gestionar propiedades inmobiliarias con filtros y visualización dinámica de datos. Incluye listado de propiedades, filtros de búsqueda, visualización de detalles y gestión de datos. Desarrollo de interfaces dinámicas y manejo de datos mediante arquitectura cliente-servidor.",
      technologies: ["React", "JavaScript", "Node.js", "PostgreSQL", "Express"],
      githubUrl: "https://github.com/ivanromeroo11/back-and-front-property-sales-page"
    },
    {
      id: 3,
      title: "DevJobs - Plataforma de Empleos para Desarrolladores",
      description: "Plataforma web especializada en ofertas laborales para desarrolladores. Permite a los usuarios buscar empleos por tecnología, ubicación y nivel de experiencia. Incluye sistema de filtros avanzados, gestión de perfiles, postulación a ofertas y panel administrativo para empresas. Demuestra competencias en desarrollo de aplicaciones complejas con múltiples roles de usuario.",
      technologies: ["JavaScript", "React", "Node.js", "Express", "PostgreSQL"],
      githubUrl: "https://github.com/ivanromeroo11/devJobs"
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Mis Proyectos</h2>
          <p className="section-description">Una selección de los más de 5 proyectos en los que he trabajado</p>
        </div>
        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-technologies">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="tech-tag">{tech}</span>
                  ))}
                </div>
                <div className="project-links">
                  {project.githubUrl && (
                    <a 
                      href={project.githubUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      GitHub
                    </a>
                  )}
                  {project.backendUrl && (
                    <a 
                      href={project.backendUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      Backend
                    </a>
                  )}
                  {project.frontendUrl && (
                    <a 
                      href={project.frontendUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      Frontend
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;