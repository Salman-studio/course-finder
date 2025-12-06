import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import CourseCard from '../components/CourseCard';
import CourseModal from '../components/CourseModal';
import EnrollmentModal from '../components/EnrollmentModal';
import courses from '../data/courses';

function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredCourses, setFilteredCourses] = useState(courses);
  const [quote, setQuote] = useState('Loading quote...');
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [isCourseModalOpen, setIsCourseModalOpen] = useState(false);
  const [isEnrollModalOpen, setIsEnrollModalOpen] = useState(false);
  const [enrollCourse, setEnrollCourse] = useState(null);

  // API Integration
  useEffect(() => {
    fetch('https://api.quotable.io/random?maxLength=70')
      .then(response => response.json())
      .then(data => setQuote(`"${data.content}" - ${data.author}`))
      .catch(() => setQuote('"Learning never exhausts the mind." - Leonardo da Vinci'));
  }, []);

  // Filter courses based on search
  useEffect(() => {
    const filtered = courses.filter(course =>
      course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredCourses(filtered);
  }, [searchTerm]);

  // Handle course card click
  const handleCardClick = (course) => {
    setSelectedCourse(course);
    setIsCourseModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  // Handle enroll button click
  const handleEnrollClick = (course) => {
    setEnrollCourse(course);
    setIsEnrollModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  // Handle course modal close
  const handleCloseCourseModal = () => {
    setIsCourseModalOpen(false);
    setSelectedCourse(null);
    document.body.style.overflow = 'auto';
  };

  // Handle enroll modal close
  const handleCloseEnrollModal = () => {
    setIsEnrollModalOpen(false);
    setEnrollCourse(null);
    document.body.style.overflow = 'auto';
  };

  // ESC key to close modals
  useEffect(() => {
    const handleEsc = (event) => {
      if (event.keyCode === 27) {
        if (isEnrollModalOpen) {
          handleCloseEnrollModal();
        } else if (isCourseModalOpen) {
          handleCloseCourseModal();
        }
      }
    };
    
    window.addEventListener('keydown', handleEsc);
    
    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isCourseModalOpen, isEnrollModalOpen]);

  return (
    <div className="app-container">
      <Header />
      
      {/* Quote from API */}
      <div className="quote-container">
        <p className="quote">{quote}</p>
      </div>
      
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      
      <div className="courses-count">
        {filteredCourses.length} course{filteredCourses.length !== 1 ? 's' : ''} found
        {searchTerm && (
          <span className="search-term"> for "{searchTerm}"</span>
        )}
      </div>
      
      <div className="courses-grid">
        {filteredCourses.length > 0 ? (
          filteredCourses.map(course => (
            <CourseCard 
              key={course.id} 
              course={course} 
              onClick={handleCardClick}
            />
          ))
        ) : (
          <div className="no-results">
            <h3>No courses found matching "{searchTerm}"</h3>
            <p>Try a different search term or category</p>
          </div>
        )}
      </div>

      {/* Course Details Modal */}
      {selectedCourse && (
        <CourseModal 
          course={selectedCourse}
          isOpen={isCourseModalOpen}
          onClose={handleCloseCourseModal}
          onEnrollClick={handleEnrollClick}
        />
      )}

      {/* Enrollment Modal */}
      {enrollCourse && (
        <EnrollmentModal 
          course={enrollCourse}
          isOpen={isEnrollModalOpen}
          onClose={handleCloseEnrollModal}
        />
      )}
    </div>
  );
}

export default Home;