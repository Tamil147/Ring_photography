import React from 'react';
import '../styles/navbar.css';

import { useState } from 'react';

const Navbar = () => {
    const [open, setOpen] = useState(false);

    const toggleMenu = () => {
        setOpen(!open);
        document.body.classList.toggle('menu-open');
    };

    const closeMenu = () => {
        setOpen(false);
        document.body.classList.remove('menu-open');
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <div className="logo"><a href="#home">Ring Photography</a></div>
                <button className={`menu-toggle ${open ? 'open' : ''}`} onClick={toggleMenu}>
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
                <ul className={`nav-links ${open ? 'mobile-open' : ''}`}>
                    <li><a href="#home" onClick={closeMenu}>Home</a></li>
                    <li><a href="#portfolio" onClick={closeMenu}>Portfolio</a></li>
                    <li><a href="#about" onClick={closeMenu}>About</a></li>
                    <li><a href="#services" onClick={closeMenu}>Services</a></li>
                    <li><a href="#contact" onClick={closeMenu}>Contact</a></li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
