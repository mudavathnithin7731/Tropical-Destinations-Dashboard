import React from 'react';
import { Star, MapPin, ArrowUpRight } from 'lucide-react';

export default function DestinationCard({ destination, onBookSelect }) {
  const { name, location, rating, badge, image } = destination;

  return (
    <article className="dest-card" id={`destination-card-${destination.id}`}>
      {/* Card Image and Absolute Badges */}
      <div className="dest-card-image-wrapper">
        <img 
          src={image} 
          alt={name} 
          className="dest-card-image"
          loading="lazy"
        />
        {badge && (
          <span className="dest-card-badge">
            {badge}
          </span>
        )}
        <div className="dest-card-rating">
          <Star size={14} className="rating-star" />
          <span>{rating}</span>
        </div>
      </div>

      {/* Card Body Info */}
      <div className="dest-card-content">
        <h3 className="dest-card-title">{name}</h3>
        <div className="dest-card-location">
          <MapPin size={16} className="dest-card-loc-icon" />
          <span>{location}</span>
        </div>

        {/* Footer actions */}
        <div className="dest-card-footer">
          <span className="dest-card-tag">Academic Excellence</span>
          <button 
            className="dest-card-btn" 
            onClick={() => onBookSelect(name)}
            aria-label={`Book travel to ${name}`}
          >
            <span>Book Now</span>
            <ArrowUpRight size={14} />
          </button>
        </div>
      </div>
    </article>
  );
}
