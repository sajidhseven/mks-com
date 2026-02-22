import React from "react";
import { Link } from "react-router-dom";


const Header = () => {
  return (
    <header className="mks-header">
      <div className="mks-container">
        {/* LEFT LOGO */}
        <div className="mks-logo">
          <img
            src="/logo.png"   // place your logo in public folder
            alt="Melbourne Kannada Sangha"
          />
        </div>

        {/* TITLE + NAV */}
        <div className="mks-center">
          <h1 className="mks-title">Melbourne Kannada Sangha</h1>

          <nav className="mks-nav">
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/events">Events</Link></li>
              <li><Link to="/news">News</Link></li>
              <li><Link to="/projects">Projects</Link></li>
              <li><Link to="/library">Library</Link></li>
              <li><Link to="/memberships">Memberships</Link></li>
              <li><Link to="/melnudi">Melnudi</Link></li>
              <li><Link to="/sponsors">Sponsors</Link></li>
              <li><Link to="/sponsors">Gallery</Link></li>
            </ul>
          </nav>
        </div>

        {/* CONTACT BUTTON */}
        <div className="mks-contact">
          <Link to="/contact" className="contact-btn">
            Contact Us ▸
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;