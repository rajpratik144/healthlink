import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="footer-logo">
          <h2>Health-Link</h2>
        </div>
        <nav className="footer-nav">
          <Link to="/">Home</Link>
          <Link to="/doctors">Doctors</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/login">Login</Link>
        </nav>
        <div className="footer-copy">&copy; {new Date().getFullYear()} Health-Link. All rights reserved.</div>
      </div>
    </footer>
  );
}

export default Footer;
