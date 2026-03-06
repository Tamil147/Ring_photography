import React, { useState } from 'react';
import '../styles/testimonials.css';

const reviews = [
  { name: 'Client One', text: 'Amazing work! Highly recommended.' },
  { name: 'Client Two', text: 'Very professional and talented.' },
  { name: 'Client Three', text: 'Captured our moments perfectly.' },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const next = () => setCurrent((prev) => (prev + 1) % reviews.length);
  const prev = () => setCurrent((prev) => (prev - 1 + reviews.length) % reviews.length);

  return (
    <section id="testimonials" className="testimonials container">
      <h2 className="section-title text-center">Testimonials</h2>
      <div className="testimonial-card">
        <p>"{reviews[current].text}"</p>
        <h4>- {reviews[current].name}</h4>
        <div className="controls">
          <button onClick={prev}>&lt;</button>
          <button onClick={next}>&gt;</button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
