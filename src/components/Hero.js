import React from 'react';
import '../styles/hero.css';
import heroImage from '../assets/hero.jpg';

const Hero = () => {
  return (
    <section id="home" className="hero" style={{ backgroundImage: `url(${heroImage})` }}>
      <div className="overlay"></div>
      <div className="hero-content container text-center">
        <h1>Ring Photography</h1>
        <p className="tagline">Crafting Timeless Visual Stories</p>
        <a href="#portfolio" className="btn">View Portfolio</a>
      </div>
    </section>
  );
};

export default Hero;
