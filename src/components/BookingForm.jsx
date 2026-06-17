import React, { useState, useEffect } from 'react';
import { User, Mail, Calendar, Map, Check, X } from 'lucide-react';

export default function BookingForm({ selectedDestination, destinationsList, onBookingSuccess }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    destination: ''
  });
  const [errors, setErrors] = useState({});
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  // Sync selected destination from card click
  useEffect(() => {
    if (selectedDestination) {
      setFormData((prev) => ({ ...prev, destination: selectedDestination }));
      // Clear errors on destination if any
      setErrors((prev) => ({ ...prev, destination: '' }));
    }
  }, [selectedDestination]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error when typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }
    
    if (!formData.date) {
      newErrors.date = 'Preferred date is required';
    } else {
      const selectedDate = new Date(formData.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        newErrors.date = 'Date cannot be in the past';
      }
    }
    
    if (!formData.destination) {
      newErrors.destination = 'Please select a destination';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setSubmittedData({ ...formData });
      setShowSuccessModal(true);
      if (onBookingSuccess) {
        onBookingSuccess(`Successfully booked tour to ${formData.destination}!`);
      }
    }
  };

  const closeModal = () => {
    setShowSuccessModal(false);
    // Reset form after closing modal
    setFormData({
      name: '',
      email: '',
      date: '',
      destination: ''
    });
    setSubmittedData(null);
  };

  // Get today's date in YYYY-MM-DD format to set min attribute
  const todayString = new Date().toISOString().split('T')[0];

  return (
    <section className="section booking-section" id="booking-section">
      <div className="container booking-grid">
        {/* Left Side: General Info & Steps */}
        <div className="booking-info">
          <h2 className="booking-info-title">Ready to Book Your Tour?</h2>
          <p className="booking-info-desc">
            Submit your inquiry to schedule a guided university campus tour. Our academic travel coordinators will get back to you within 24 hours to confirm your itinerary.
          </p>

          <div className="booking-steps">
            <div className="booking-step">
              <div className="step-num">1</div>
              <div className="step-content">
                <h4 className="step-title">Choose Destination</h4>
                <p className="step-desc">Pick your target campus or select from our cards to auto-populate.</p>
              </div>
            </div>
            
            <div className="booking-step">
              <div className="step-num">2</div>
              <div className="step-content">
                <h4 className="step-title">Fill Student Details</h4>
                <p className="step-desc">Provide your contact info and preferred schedule date.</p>
              </div>
            </div>

            <div className="booking-step">
              <div className="step-num">3</div>
              <div className="step-content">
                <h4 className="step-title">Receive Confirmation</h4>
                <p className="step-desc">Get your itinerary details and discount tickets via email.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: The Form Card */}
        <div className="booking-card" id="booking-form-card">
          <form onSubmit={handleSubmit} noValidate>
            {/* Name Input */}
            <div className="form-group">
              <label htmlFor="name" className="form-label">Full Name</label>
              <div className="form-control-wrapper">
                <User size={18} className="form-control-icon" />
                <input
                  type="text"
                  name="name"
                  id="name"
                  className="form-control"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>
              {errors.name && <span className="form-error" id="name-error">{errors.name}</span>}
            </div>

            {/* Email Input */}
            <div className="form-group">
              <label htmlFor="email" className="form-label">Email Address</label>
              <div className="form-control-wrapper">
                <Mail size={18} className="form-control-icon" />
                <input
                  type="email"
                  name="email"
                  id="email"
                  className="form-control"
                  placeholder="Enter your student email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
              {errors.email && <span className="form-error" id="email-error">{errors.email}</span>}
            </div>

            {/* Date Input */}
            <div className="form-group">
              <label htmlFor="date" className="form-label">Preferred Tour Date</label>
              <div className="form-control-wrapper">
                <Calendar size={18} className="form-control-icon" />
                <input
                  type="date"
                  name="date"
                  id="date"
                  className="form-control"
                  min={todayString}
                  value={formData.date}
                  onChange={handleChange}
                />
              </div>
              {errors.date && <span className="form-error" id="date-error">{errors.date}</span>}
            </div>

            {/* Destination Select Input */}
            <div className="form-group">
              <label htmlFor="destination" className="form-label">Target Destination</label>
              <div className="form-control-wrapper">
                <Map size={18} className="form-control-icon" />
                <select
                  name="destination"
                  id="destination"
                  className="form-control"
                  value={formData.destination}
                  onChange={handleChange}
                >
                  <option value="">-- Choose a University Destination --</option>
                  {destinationsList.map((dest) => (
                    <option key={dest.id} value={dest.name}>
                      {dest.name} ({dest.location})
                    </option>
                  ))}
                  {/* Fallback option if select destination from card clicked before fetch finish */}
                  {selectedDestination && !destinationsList.some(d => d.name === selectedDestination) && (
                    <option value={selectedDestination}>{selectedDestination}</option>
                  )}
                </select>
              </div>
              {errors.destination && <span className="form-error" id="destination-error">{errors.destination}</span>}
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%', padding: '14px', marginTop: '8px' }}
              id="book-now-submit-btn"
            >
              Book Now
            </button>
          </form>
        </div>
      </div>

      {/* Success Modal Confirmation */}
      {showSuccessModal && submittedData && (
        <div className="modal-overlay" id="booking-success-modal" onClick={closeModal}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-icon-wrapper">
              <Check size={40} />
            </div>
            
            <h3 className="modal-title">Booking Confirmed!</h3>
            <p className="modal-message">
              Thank you, {submittedData.name}! Your academic tour inquiry has been registered successfully.
            </p>

            <div className="modal-summary">
              <div className="modal-summary-item">
                <span className="modal-summary-label">Destination:</span>
                <span className="modal-summary-val">{submittedData.destination}</span>
              </div>
              <div className="modal-summary-item">
                <span className="modal-summary-label">Date:</span>
                <span className="modal-summary-val">{submittedData.date}</span>
              </div>
              <div className="modal-summary-item">
                <span className="modal-summary-label">Email:</span>
                <span className="modal-summary-val">{submittedData.email}</span>
              </div>
              <div className="modal-summary-item">
                <span className="modal-summary-label">Student Discount:</span>
                <span className="modal-summary-val" style={{ color: 'var(--secondary)' }}>20% OFF Applied</span>
              </div>
            </div>

            <button 
              className="btn btn-primary" 
              onClick={closeModal}
              style={{ width: '100%' }}
              id="close-success-modal-btn"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
