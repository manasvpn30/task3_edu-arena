import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/CourseCard.css';

const CourseCard = ({ course }) => {
  return (
    <div className="course-card">
      <div className="course-image">
        <img 
          src={`https://picsum.photos/400/200?random=${course.id}`} 
          alt={course.title}
        />
      </div>
      
      <div className="course-content">
        <h3 className="course-title">{course.title}</h3>
        <p className="course-description">
          {course.description.length > 100 
            ? `${course.description.substring(0, 100)}...` 
            : course.description
          }
        </p>
        
        <div className="course-meta">
          <span className="instructor">By {course.instructor}</span>
          <span className="category">{course.category}</span>
        </div>
        
        <div className="course-footer">
          <div className="course-price">
            {course.price === 0 ? 'Free' : `$${course.price}`}
          </div>
          <Link to={`/course/${course.id}`} className="btn-primary">
            View Course
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;