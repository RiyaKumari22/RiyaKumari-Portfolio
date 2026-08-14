import React from 'react';
import '../styles/WorkExperience.css';
import experienceData from '../content/experience.json';

const WorkExperience = () => (
  <section id="work-experience" className="work-experience">
    <h2 className="heading">Work <span>Experience</span></h2>
    <div className="experience-list">
      {experienceData.items.map((experience) => (
        <div key={`${experience.company}-${experience.role}`} className="experience-card">
          <div className="experience-content">
            <h3>{experience.role}</h3>
            <h4>{experience.company} | {experience.duration}</h4>
            <ul>{experience.description.map((point, idx) => <li key={idx}>{point}</li>)}</ul>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default WorkExperience;
