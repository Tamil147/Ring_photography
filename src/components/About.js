import React from 'react';
import '../styles/about.css';
import profilePic from '../assets/profile.jpg';

const About = () => {
  return (
    <section id="about" className="about container">
      <h2 className="section-title text-center">About Me</h2>
      <div className="about-content">
        <div className="profile">
          <img src={profilePic} alt="Profile" />
        </div>
        <div className="bio">
          <p>
            I am a professional photographer with over 10 years of experience capturing
            life’s most precious moments. My passion is creating beautiful, timeless
            images that my clients cherish forever.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
