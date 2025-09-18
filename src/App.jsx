import React from 'react';
import './App.css';
import Header from './Header';
import Hero from './Hero';
import Featured from './Featured';
import About from './About';
import Testimonials from './Testimonials';
import Footer from './Footer';

function App() {
  return (
    <div className="app">
      <Header />
      <Hero />
      <Featured />
      <About />
      <Testimonials />
      <Footer />
    </div>
  );
}

export default App;