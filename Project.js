import React from 'react';
import '../styles/Projects.css';
import projectData from '../content/projects.json';

const Projects = () => (
  <section id="projects" className="projects">
    <h2 className="heading">Projects</h2>
    <div className="project-list">
      {projectData.items.map((project) => (
        <a href={project.link} target="_blank" rel="noopener noreferrer" key={project.title} className="project-card">
          <div className="project-media"><img src={project.image} alt={project.title} /></div>
          <div className="project-content"><h2>{project.title}</h2><p>{project.description}</p></div>
        </a>
      ))}
    </div>
  </section>
);

export default Projects;
