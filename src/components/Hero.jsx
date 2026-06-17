import React from 'react';
import { Play, Star, ArrowRight } from 'lucide-react';

export default function Hero({ onSeeMoreClick }) {
  return (
    <section className="hero" id="featured-section">
      <div className="container hero-grid">
        {/* Hero Left Content */}
        <div className="hero-content">
          <div className="badge-featured">
            <Star size={14} className="rating-star" />
            <span>Featured Study Destination</span>
          </div>
          
          <h1 className="hero-title">
            Harvard University
          </h1>
          
          <p className="hero-desc">
            Experience world-class education surrounded by historic charm and vibrant academic communities. 
            Discover undergraduate programs, research fellowships, and summer schools in Cambridge, Massachusetts.
          </p>
          
          <div className="hero-ctas">
            <button 
              className="btn btn-primary" 
              onClick={onSeeMoreClick}
              id="hero-see-more-btn"
            >
              <span>See More</span>
              <ArrowRight size={16} />
            </button>
            <button 
              className="btn btn-outline"
              onClick={() => {
                document.getElementById('booking-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <span>Book Appointment</span>
            </button>
          </div>
          
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">4.8</span>
              <span className="stat-label">Average Rating</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">15k+</span>
              <span className="stat-label">Students Placed</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">120+</span>
              <span className="stat-label">Partner Programs</span>
            </div>
          </div>
        </div>

        {/* Hero Right Visuals */}
        <div className="hero-image-wrapper">
          <img 
            className="hero-image"
            src="https://nxtwave-website-media-files.s3.ap-south-1.amazonaws.com/placement-happenings/webcoding-gifApril14/harvard_university_image.jpg" 
            alt="Harvard University campus" 
          />
          <div className="hero-image-overlay">
            <h3 className="hero-image-title">Harvard University</h3>
            <div className="hero-image-meta">
              <span>Cambridge, MA, USA</span>
              <span>•</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <Star size={14} className="rating-star" /> 4.8 Rating
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
