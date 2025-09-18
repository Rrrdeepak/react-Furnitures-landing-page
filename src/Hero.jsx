import React from 'react';
import './Hero.css';

const Hero = () => (
  <section className="hero">
    <div className="hero-text">
      <h1>Modern Luxury Furniture</h1>
      <p>Crafted for comfort. Designed with purpose.</p>
      <button>Explore Collection</button>
    </div>
    <div className="hero-image">
      <img src="https://plus.unsplash.com/premium_photo-1684338795288-097525d127f0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGZ1cm5pdHVyZXxlbnwwfHwwfHx8MA%3D%3D" alt="Modern Furniture" />
    </div>
  </section>
);

export default Hero;
