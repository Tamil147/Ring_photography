import React from 'react';
import '../styles/footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <p>© {new Date().getFullYear()} Ring Photography. All rights reserved.</p>
        <div className="social-icons">
          <a href="#">📷</a>
          <a href="#">🐦</a>
          <a href="#">🔗</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
