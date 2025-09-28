import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { courseService } from '../services/api';
import { useApiKey } from '../context/ApiKeyContext';
import '../styles/CourseDetail.css';

const CourseDetail = () => {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { apiKey } = useApiKey();

  useEffect(() => {
    if (apiKey && id) {
      loadCourse();
    }
  }, [apiKey, id]);

  const loadCourse = async () => {
    try {
      setLoading(true);
      const data = await courseService.getCourse(id);
      setCourse(data);
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!apiKey) {
    return (
      <div className="course-detail">
        <div className="api-warning">
          <h2>API Key Required</h2>
          <p>Please set your API key to view course details</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="course-detail">
        <div className="loading">Loading course details...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="course-detail">
        <div className="error-message">
          <h2>Error</h2>
          <p>{error}</p>
          <button onClick={loadCourse} className="btn-primary">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="course-detail">
        <div className="no-course">
          <h2>Course not found</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="course-detail">
      <div className="course-hero">
        <img 
          src={`https://picsum.photos/1200/400?random=${course.id}`} 
          alt={course.title}
        />
        <div className="course-hero-content">
          <h1>{course.title}</h1>
          <p className="course-instructor">By {course.instructor}</p>
        </div>
      </div>

      <div className="course-content">
        <div className="course-info">
          <div className="course-description">
            <h2>Course Description</h2>
            <p>{course.description}</p>
          </div>

          <div className="course-details">
            <div className="detail-card">
              <h3>Course Details</h3>
              <div className="detail-item">
                <strong>Category:</strong> {course.category}
              </div>
              <div className="detail-item">
                <strong>Duration:</strong> {course.duration} hours
              </div>
              <div className="detail-item">
                <strong>Price:</strong> 
                <span className={`price ${course.price === 0 ? 'free' : ''}`}>
                  {course.price === 0 ? 'Free' : `$${course.price}`}
                </span>
              </div>
            </div>

            <button className="btn-primary enroll-btn">
              Enroll Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;