import React from 'react';
import './Testimonials.css';

const Testimonials = () => (
  <section className="testimonials">
    <h2>What Our Customers Say</h2>
    <div className="testimonial-list">
      <div className="testimonial">
        <p>"Absolutely love the quality and design. It elevates my entire living room!"</p>
        <h5>- Emily R.</h5>
      </div>
      <div className="testimonial">
        <p>"Beautiful craftsmanship. The chairs are as comfortable as they are stunning."</p>
        <h5>- Mark T.</h5>
      </div>
    </div>
  </section>
);

export default Testimonials;