import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Destinations from './components/Destinations';
import Promotions from './components/Promotions';
import BookingForm from './components/BookingForm';
import Toast from './components/Toast';
import { Compass, GraduationCap, Globe, Mail, Phone, MapPin, Heart } from 'lucide-react';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [selectedDestination, setSelectedDestination] = useState('');
  const [destinationsList, setDestinationsList] = useState([]);
  const [toasts, setToasts] = useState([]);

  // Toast helper
  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  // Theme Toggle Logic
  const handleToggleTheme = () => {
    setIsDarkMode((prev) => {
      const nextMode = !prev;
      if (nextMode) {
        document.body.classList.add('dark-theme');
      } else {
        document.body.classList.remove('dark-theme');
      }
      return nextMode;
    });
    addToast(isDarkMode ? 'Switched to Light Theme' : 'Switched to Dark Theme', 'success');
  };

  // Scroll Helpers
  const scrollToDestinations = () => {
    document.getElementById('destinations-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToBooking = () => {
    document.getElementById('booking-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Handle pre-populating target destination from cards
  const handleBookSelect = (destinationName) => {
    setSelectedDestination(destinationName);
    scrollToBooking();
    addToast(`Selected ${destinationName} for booking!`, 'success');
  };

  // Handle promo button click
  const handleBookTourClick = () => {
    // Pre-populate with Harvard as default promo destination
    setSelectedDestination('Harvard University');
    scrollToBooking();
    addToast('Promo discount STUDENT20 applied to Harvard University booking!', 'success');
  };

  return (
    <div className="app-wrapper">
      {/* Navigation Header */}
      <Header
        isDarkMode={isDarkMode}
        onToggleTheme={handleToggleTheme}
        onExploreClick={scrollToDestinations}
      />

      {/* Hero / Featured Destination */}
      <Hero onSeeMoreClick={scrollToDestinations} />

      {/* Destinations List with Dynamic Search & Pagination */}
      <Destinations
        onBookSelect={handleBookSelect}
        setDestinationsList={setDestinationsList}
      />

      {/* Student Promotions & Discounts */}
      <Promotions onBookTourClick={handleBookTourClick} />

      {/* Dynamic Booking Section & Form */}
      <BookingForm
        selectedDestination={selectedDestination}
        destinationsList={destinationsList}
        onBookingSuccess={(msg) => addToast(msg, 'success')}
      />

      {/* Reusable Footer */}
      <footer className="footer">
        <div className="container footer-grid">
          {/* Brand Col */}
          <div className="footer-brand">
            <a href="#" className="logo footer-logo">
              <Compass className="logo-icon" size={28} />
              <span>Tropi<span className="logo-highlight">Seek</span></span>
            </a>
            <p className="footer-desc">
              Your gateway to academic excellence and cultural immersion. Explore top university destinations in beautiful climates around the globe.
            </p>
            <div className="footer-socials">
              <a href="#" className="social-link" aria-label="Facebook"><Globe size={18} /></a>
              <a href="#" className="social-link" aria-label="Twitter"><Globe size={18} /></a>
              <a href="#" className="social-link" aria-label="Instagram"><Globe size={18} /></a>
            </div>
          </div>

          {/* Quick Links Col */}
          <div>
            <h4 className="footer-nav-title">Quick Links</h4>
            <ul className="footer-links">
              <li className="footer-link"><a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Home</a></li>
              <li className="footer-link"><a href="#featured-section" onClick={(e) => { e.preventDefault(); document.getElementById('featured-section')?.scrollIntoView({ behavior: 'smooth' }); }}>About</a></li>
              <li className="footer-link"><a href="#destinations-section" onClick={(e) => { e.preventDefault(); scrollToDestinations(); }}>Destinations</a></li>
              <li className="footer-link"><a href="#promo-section" onClick={(e) => { e.preventDefault(); document.getElementById('promo-section')?.scrollIntoView({ behavior: 'smooth' }); }}>Membership</a></li>
              <li className="footer-link"><a href="#booking-section" onClick={(e) => { e.preventDefault(); scrollToBooking(); }}>Book Appointment</a></li>
            </ul>
          </div>

          {/* Dest Services Col */}
          <div>
            <h4 className="footer-nav-title">Our Services</h4>
            <ul className="footer-links">
              <li className="footer-link"><a href="#">Campus Guided Tours</a></li>
              <li className="footer-link"><a href="#">Student Visa Assistance</a></li>
              <li className="footer-link"><a href="#">Academic Counseling</a></li>
              <li className="footer-link"><a href="#">Scholarship Search</a></li>
              <li className="footer-link"><a href="#">Travel Insurance</a></li>
            </ul>
          </div>

          {/* Contacts Col */}
          <div>
            <h4 className="footer-nav-title">Contact Us</h4>
            <ul className="footer-links" style={{ gap: '16px' }}>
              <li style={{ display: 'flex', gap: '10px' }}>
                <MapPin size={18} style={{ color: 'var(--primary)' }} />
                <span>123 Ocean Drive, Florida, USA</span>
              </li>
              <li style={{ display: 'flex', gap: '10px' }}>
                <Phone size={18} style={{ color: 'var(--primary)' }} />
                <span>+1 (800) TROP-SEEK</span>
              </li>
              <li style={{ display: 'flex', gap: '10px' }}>
                <Mail size={18} style={{ color: 'var(--primary)' }} />
                <span>support@tropiseek.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom copyright */}
        <div className="container footer-bottom">
          <p>© 2026 TropiSeek Academic Tours Inc. All rights reserved.</p>
          <p style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            Designed with <Heart size={14} fill="var(--accent)" color="var(--accent)" /> for Students
          </p>
        </div>
      </footer>

      {/* Global Toast Notifications */}
      <Toast toasts={toasts} onRemoveToast={removeToast} />
    </div>
  );
}
