import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Compass } from 'lucide-react';

export default function Header({ isDarkMode, onToggleTheme, onExploreClick }) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('Home');

  const navLinks = ['Home', 'About', 'Schedule', 'Membership', 'Pricing'];

  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
  };

  const handleLinkClick = (linkName) => {
    setActiveLink(linkName);
    setIsDrawerOpen(false);

    // Smooth scroll to sections if they exist
    if (linkName === 'Home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (linkName === 'About') {
      document.getElementById('featured-section')?.scrollIntoView({ behavior: 'smooth' });
    } else if (linkName === 'Schedule') {
      document.getElementById('booking-section')?.scrollIntoView({ behavior: 'smooth' });
    } else if (linkName === 'Membership') {
      document.getElementById('promo-section')?.scrollIntoView({ behavior: 'smooth' });
    } else if (linkName === 'Pricing') {
      document.getElementById('destinations-section')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="header">
        <div className="container header-container">
          {/* Logo */}
          <a href="#" className="logo" onClick={() => handleLinkClick('Home')}>
            <Compass className="logo-icon" size={28} />
            <span>Tropi<span className="logo-highlight">Seek</span></span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="nav-menu">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className={`nav-link ${activeLink === link ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link);
                }}
              >
                {link}
              </a>
            ))}
          </nav>

          {/* Actions: Theme Toggle & Explore button */}
          <div className="nav-actions">
            <button
              className="theme-toggle"
              onClick={onToggleTheme}
              aria-label="Toggle Dark Mode"
              id="theme-toggle-btn"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <button
              className="btn btn-primary"
              onClick={onExploreClick}
              id="explore-cta-btn"
            >
              Explore
            </button>

            {/* Burger Menu for Mobile */}
            <button
              className="burger-menu"
              onClick={toggleDrawer}
              aria-label="Toggle Navigation Menu"
              id="mobile-burger-btn"
            >
              {isDrawerOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <div className={`mobile-drawer ${isDrawerOpen ? 'open' : ''}`} id="mobile-nav-drawer">
        {navLinks.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            className="mobile-nav-link"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick(link);
            }}
          >
            {link}
          </a>
        ))}
        <button
          className="btn btn-primary"
          onClick={() => {
            setIsDrawerOpen(false);
            onExploreClick();
          }}
          style={{ width: '100%', marginTop: '8px' }}
        >
          Explore
        </button>
      </div>
    </>
  );
}
