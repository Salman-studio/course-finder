import React from 'react';

function CourseCard({ course, onClick }) {
  return (
    <div 
      className="course-card" 
      onClick={() => onClick(course)}
      style={{ cursor: 'pointer' }}
    >
      <div className="card-header">
        <span className="category-tag">{course.category}</span>
        <span className="level-tag">{course.level}</span>
      </div>
      <h3>{course.title}</h3>
      <p className="description">{course.description}</p>
      
      <div className="card-footer">
        <span className="duration">⏱️ {course.duration}</span>
        <span className="price">{course.price}</span>
      </div>
      
      <div className="view-details">
        <span className="view-link">Click to view details →</span>
      </div>
    </div>
  );
}

// This line must export "CourseCard"
export default CourseCard;