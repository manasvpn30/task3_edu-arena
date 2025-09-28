import React from 'react';
import { Link } from 'react-router-dom';
import { useApiKey } from '../context/ApiKeyContext';
import '../styles/Home.css';

const Home = () => {
  const { apiKey, setShowModal } = useApiKey();

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to Edu-Arena</h1>
          <p>Your gateway to quality education and skill development</p>
          
          {apiKey ? (
            <Link to="/courses" className="btn-primary">
              Explore Courses
            </Link>
          ) : (
            <button 
              onClick={() => setShowModal(true)}
              className="btn-primary"
            >
              Get Started
            </button>
          )}
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2>Why Choose Edu-Arena?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <h3>API-First Design</h3>
              <p>Built with developers in mind. Easy to extend and customize.</p>
            </div>
            <div className="feature-card">
              <h3>Quality Courses</h3>
              <p>Access a wide range of courses from expert instructors.</p>
            </div>
            <div className="feature-card">
              <h3>Flexible Learning</h3>
              <p>Learn at your own pace, anytime, anywhere.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;