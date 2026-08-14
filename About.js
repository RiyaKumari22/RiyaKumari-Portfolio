import React from "react";
import "../styles/About.css";
import profile from "../content/profile.json";

const About = () => (
  <section id="about">
    <h2>{profile.aboutTitle.split(' ')[0]} <span>{profile.aboutTitle.split(' ').slice(1).join(' ')}</span></h2>
    <div className="about-container">
      <div className="about-img">
        <img src={profile.aboutImage} alt="Profile" />
        <span className="circle-spin"></span>
      </div>
      <div className="about-text"><p>{profile.aboutText}</p></div>
    </div>
  </section>
);

export default About;
