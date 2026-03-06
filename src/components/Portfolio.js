import React from 'react';
import '../styles/portfolio.css';

// placeholder images
import image1 from '../assets/image1.jpg';
import image2 from '../assets/image2.jpg';
import image3 from '../assets/image3.jpg';
import image4 from '../assets/image4.jpg';

const images = [
  { src: image1, category: 'Wedding', title: 'Wedding 1' },
  { src: image2, category: 'Portrait', title: 'Portrait 1' },
  { src: image3, category: 'Nature', title: 'Nature 1' },
  { src: image4, category: 'Fashion', title: 'Fashion 1' },
  // repeat and extend as needed
];

import { useState } from 'react';

const Portfolio = () => {
  const [modalImage, setModalImage] = useState(null);

  const openModal = (img) => setModalImage(img);
  const closeModal = () => setModalImage(null);

  return (
    <section id="portfolio" className="portfolio container">
      <h2 className="section-title text-center">Portfolio</h2>
      <div className="portfolio-grid">
        {images.map((img, idx) => (
          <div key={idx} className="portfolio-item" onClick={() => openModal(img)}>
            <img src={img.src} alt={img.title} />
            <div className="overlay">
              <div className="title">{img.title}</div>
            </div>
          </div>
        ))}
      </div>
      {modalImage && (
        <div className="modal" onClick={closeModal}>
          <span className="close">&times;</span>
          <img className="modal-content" src={modalImage.src} alt={modalImage.title} />
          <div className="modal-caption">{modalImage.title}</div>
        </div>
      )}
    </section>
  );
};

export default Portfolio;
