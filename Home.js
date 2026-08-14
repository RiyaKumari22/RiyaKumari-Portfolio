import React, { useEffect } from 'react';
import Header from './Header';
import '../styles/Home.css';
import About from './About';
import TechnicalSkills from './TechnicalSkills';
import Project from './Project';
import WorkExperience from './WorkExperience';
import Contact from './Contact';
import profile from '../content/profile.json';
import theme from '../content/theme.json';

const Home = () => {
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--bg-color', theme.backgroundColor);
    root.style.setProperty('--second-color', theme.secondaryColor);
    root.style.setProperty('--text-color', theme.textColor);
    root.style.setProperty('--main-color', theme.accentColor);
    root.style.setProperty('--font-family', `'${theme.fontFamily}', sans-serif`);
  }, []);

  return (
    <div style={{
      '--bg-color': theme.backgroundColor,
      '--second-color': theme.secondaryColor,
      '--text-color': theme.textColor,
      '--main-color': theme.accentColor,
      '--font-family': `'${theme.fontFamily}', sans-serif`
    }}>
      <Header />
      <section className="home" id="home">
        <div className="home-content">
          <h1>Hi, I am <span className="highlight">{profile.name}</span></h1>
          <div className="text-animate"><h2>{profile.role}</h2></div>
          <p>{profile.intro}</p>
          <div className="btn-box">
            <a href={profile.resume} className="btn" download>Download Resume</a>
            <a href="#contact" className="btn">Let's Connect</a>
          </div>
        </div>
      </section>
      <About />
      <TechnicalSkills />
      <WorkExperience />
      <Project />
      <Contact />
    </div>
  );
};

export default Home;
