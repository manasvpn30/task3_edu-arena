import React, { useState, useEffect } from 'react';
import { courseService } from '../services/api';
import { useApiKey } from '../context/ApiKeyContext';
import CourseCard from '../components/CourseCard';
import '../styles/Courses.css';

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { apiKey } = useApiKey();

  useEffect(() => {
    if (apiKey) {
      loadCourses();
    }
  }, [apiKey]);

  const loadCourses = async () => {
    try {
      setLoading(true);
      const data = await courseService.getCourses();
      setCourses(data);
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!apiKey) {
    return (
      <div className="courses-container">
        <div className="api-warning">
          <h2>API Key Required</h2>
          <p>Please set your API key to access courses</p>
        </div>
      </div>
    );
  }

  return (
    <div className="courses-container">
      <div className="courses-header">
        <h1>Available Courses</h1>
        <button onClick={loadCourses} className="btn-secondary">
          Refresh Courses
        </button>
      </div>

      {loading && <div className="loading">Loading courses...</div>}
      
      {error && (
        <div className="error-message">
          <p>{error}</p>
          <button onClick={loadCourses} className="btn-primary">
            Try Again
          </button>
        </div>
      )}

      {!loading && !error && (
        <div className="courses-grid">
          {courses.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}

      {!loading && !error && courses.length === 0 && (
        <div className="no-courses">
          <h3>No courses available</h3>
          <p>Check back later for new courses</p>
        </div>
      )}
    </div>
  );
};

export default Courses;