import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="main">
      <h1 style={{paddingLeft:"2%"}}>HEALTH-LINK</h1>
      <nav className={isOpen ? "open" : ""}>
        <button className="hamburger" onClick={() => setIsOpen(!isOpen)}>
          ☰
        </button>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/DoctorsPage">Doctors</Link>
          <Link to="/ContactUs">Contact</Link>
          <Link to="/Login">Login</Link>
        </div>
      </nav>
    </div>
  );
}
export default Navbar;
