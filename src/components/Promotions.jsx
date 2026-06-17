import React from 'react';
import { Tag, CheckCircle, Percent, ArrowRight } from 'lucide-react';

export default function Promotions({ onBookTourClick }) {
  const features = [
    'Save 20% flat on all campus tours and travel insurance',
    'Flexible scheduling & free cancellations up to 48 hours prior',
    'Exclusive access to university guides and academic counselors',
    'Group discounts available for cohorts of 5 or more students'
  ];

  return (
    <section className="section promo-section" id="promo-section">
      <div className="container promo-grid">
        {/* Left Side: Illustration / Image */}
        <div className="promo-image-wrapper">
          <img 
            src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800" 
            alt="Students studying at campus library" 
            className="promo-image"
            loading="lazy"
          />
        </div>

        {/* Right Side: Promotion Details */}
        <div className="promo-content">
          <div className="promo-tag">
            <Tag size={12} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
            <span>Student Exclusive Offer</span>
          </div>

          <h2 className="promo-title">
            Unlock 20% Off Your Next Academic Tour
          </h2>

          <p className="promo-desc">
            Are you planning to explore your prospective university campuses? Take advantage of our student discounts. 
            Claim your discount by filling out the booking form below with your student details.
          </p>

          <div className="promo-features">
            {features.map((feat, index) => (
              <div key={index} className="promo-feat-item">
                <CheckCircle size={18} className="promo-feat-icon" />
                <span>{feat}</span>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <button 
              className="btn btn-secondary" 
              onClick={onBookTourClick}
              id="promo-book-btn"
            >
              <span>Get Discount Code</span>
              <ArrowRight size={16} />
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.9rem', color: 'var(--text-light)', fontWeight: '600' }}>
              <Percent size={16} />
              <span>Use Code: STUDENT20</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
