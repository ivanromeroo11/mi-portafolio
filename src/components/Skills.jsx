import React from 'react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend",
      skills: ["React", "JavaScript", "HTML5", "CSS3", "TypeScript", "Responsive", "Bootstrap", "Tailwind"]
    },
    {
      title: "Backend",
      skills: ["Node.js", "Express", "REST APIs", "GraphQL", "JWT"]
    },
    {
      title: "Bases de Datos",
      skills: ["MySQL", "MongoDB", "PostgreSQL"]
    },
    {
      title: "DevOps & Tools",
      skills: ["Git", "Docker", "AWS", "Linux", "CI/CD", "Webpack", "Vite", "npm", "yarn"]
    },
    {
      title: "Mobile & Otros",
      skills: ["React Native", "AI Dev"]
    }
  ];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Habilidades Técnicas</h2>
          <p className="section-description">Tecnologías y herramientas que domino para crear soluciones completas</p>
        </div>
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category">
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
};

export default Skills;