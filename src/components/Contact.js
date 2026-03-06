import React from 'react';
import '../styles/contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact container">
      <h2 className="section-title text-center">Contact</h2>
      <form className="contact-form">
        <input type="text" placeholder="Name" required />
        <input type="email" placeholder="Email" required />
        <textarea placeholder="Message" rows="5" required></textarea>
        <button type="submit" className="btn">Send Message</button>
      </form>
      <div className="contact-info">
        <p>Email: <a href="mailto:info@example.com">info@example.com</a></p>
        <p>Phone: <a href="tel:+123456789">+1 234 567 89</a></p>
        <div className="social-icons">
          <a href="#">📷</a>
          <a href="#">🐦</a>
          <a href="#">🔗</a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
