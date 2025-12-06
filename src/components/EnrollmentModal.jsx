import React, { useState } from 'react';
import './EnrollmentModal.css';

function EnrollmentModal({ course, isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    paymentMethod: 'card'
  });

  if (!isOpen) return null;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, you would send this data to a backend
    alert(`Enrollment submitted for ${course.title}!\nWe'll contact you at ${formData.email}`);
    onClose();
  };

  return (
    <div className="enroll-modal-overlay" onClick={onClose}>
      <div className="enroll-modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="enroll-close-btn" onClick={onClose}>✕</button>
        
        <div className="enroll-modal-header">
          <h2>🎓 Enroll in {course.title}</h2>
          <p className="course-price">Price: <span>{course.price}</span></p>
        </div>

        <form className="enrollment-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Full Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              placeholder="Enter your phone number"
            />
          </div>

          <div className="form-group">
            <label htmlFor="paymentMethod">Payment Method *</label>
            <select
              id="paymentMethod"
              name="paymentMethod"
              value={formData.paymentMethod}
              onChange={handleInputChange}
              required
            >
              <option value="card">Credit/Debit Card</option>
              <option value="paypal">PayPal</option>
              <option value="bank">Bank Transfer</option>
              <option value="cod">Cash on Delivery</option>
            </select>
          </div>

          <div className="form-group">
            <label className="checkbox-label">
              <input type="checkbox" required />
              <span>I agree to the <a href="#terms">Terms & Conditions</a> and <a href="#privacy">Privacy Policy</a></span>
            </label>
          </div>

          <div className="course-summary">
            <h4>Order Summary</h4>
            <div className="summary-item">
              <span>Course:</span>
              <span>{course.title}</span>
            </div>
            <div className="summary-item">
              <span>Duration:</span>
              <span>{course.duration}</span>
            </div>
            <div className="summary-item">
              <span>Level:</span>
              <span>{course.level}</span>
            </div>
            <div className="summary-item total">
              <span>Total Amount:</span>
              <span className="total-price">{course.price}</span>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="submit-enroll-btn">
              Complete Enrollment
            </button>
            <button type="button" className="cancel-btn" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>

        <div className="enroll-modal-footer">
          <p className="support-info">📞 Need help? Call us: +1 (555) 123-4567</p>
          <p className="refund-info">💰 30-day money-back guarantee</p>
        </div>
      </div>
    </div>
  );
}

export default EnrollmentModal;