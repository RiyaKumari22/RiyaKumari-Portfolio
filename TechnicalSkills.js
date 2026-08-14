import React from 'react';
import '../styles/TechnicalSkills.css';
import skillData from '../content/skills.json';

const TechnicalSkills = () => (
  <section className="technical-skills">
    <h2>Technical <span>Skills</span></h2>
    <div className="skills-container">
      {skillData.items.map((item) => (
        <div className="skill-card" key={item.category}><h3>{item.category}</h3><p>{item.skills}</p></div>
      ))}
    </div>
  </section>
);

export default TechnicalSkills;
