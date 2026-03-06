import React from 'react';
import '../styles/services.css';

const serviceList = [
  { icon: '📷', title: 'Wedding Photography', desc: 'Capturing your special day with elegance.' },
  { icon: '👤', title: 'Portrait Photography', desc: 'Professional portraits for individuals.' },
  { icon: '🎉', title: 'Event Coverage', desc: 'Full event photography services.' },
  { icon: '📦', title: 'Product Photography', desc: 'High-quality images for products.' },
];

const Services = () => {
  return (
    <section id="services" className="services container">
      <h2 className="section-title text-center">Services</h2>
      <div className="services-grid">
        {serviceList.map((s, i) => (
          <div key={i} className="service-card">
            <div className="icon">{s.icon}</div>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
