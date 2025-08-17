import React from 'react';
import './Navbar.css';

const Navbar = ({ setActivePage }) => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <h1 className="nav-logo">My Portfolio</h1>
        <ul className="nav-menu">
          <li className="nav-item">
            <button className="nav-link" onClick={() => setActivePage('home')}>
              Home
            </button>
          </li>
          <li className="nav-item">
            <button className="nav-link" onClick={() => setActivePage('about')}>
              About
            </button>
          </li>
          <li className="nav-item">
            <button className="nav-link" onClick={() => setActivePage('contact')}>
              Contact
            </button>
          </li>
          {/* <li className="nav-item">
            <button className="nav-link" onClick={() => setActivePage('privacy')}>
              Privacy Policy
            </button>
          </li> */}
          <li className="nav-item">
            <a 
              href="https://www.instagram.com/official.nipukah"
              target="_blank" 
              rel="noopener noreferrer"
              className="nav-link instagram-link"
            >
              Instagram
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;