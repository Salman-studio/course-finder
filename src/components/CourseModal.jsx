import React from 'react';
import './CourseModal.css';

function CourseModal({ course, isOpen, onClose, onEnrollClick }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>✕</button>
        
        <div className="modal-header">
          <div className="modal-tags">
            <span className="modal-category">{course.category}</span>
            <span className="modal-level">{course.level}</span>
          </div>
          <h2>{course.title}</h2>
        </div>

        <div className="modal-body">
          <div className="course-details">
            <div className="detail-item">
              <span className="detail-label">📅 Duration:</span>
              <span className="detail-value">{course.duration}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">💰 Price:</span>
              <span className="detail-value price-tag">{course.price}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">📊 Level:</span>
              <span className="detail-value">{course.level}</span>
            </div>
          </div>

          <div className="course-description">
            <h3>Course Description</h3>
            <p>{course.description}</p>
            <p className="additional-info">
              This comprehensive course covers all the fundamentals and advanced concepts. 
              Perfect for {course.level.toLowerCase()} learners looking to enhance their skills.
            </p>
          </div>

          <div className="course-features">
            <h3>What You'll Learn</h3>
            <ul>
              <li>Master core concepts and best practices</li>
              <li>Build real-world projects</li>
              <li>Get hands-on coding experience</li>
              <li>Receive certificate of completion</li>
              <li>Lifetime access to course materials</li>
            </ul>
          </div>

          <div className="modal-actions">
            <button 
              className="enroll-btn"
              onClick={() => {
                onEnrollClick(course);
                onClose(); // Close course modal when opening enroll modal
              }}
            >
              Enroll Now
            </button>
            <button className="wishlist-btn">Add to Wishlist</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CourseModal;