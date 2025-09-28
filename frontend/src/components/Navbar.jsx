import React from 'react';
import { Link } from 'react-router-dom';
import { useApiKey } from '../context/ApiKeyContext';
import '../styles/Navbar.css';

const Navbar = () => {
  const { apiKey, clearApiKey, setShowModal } = useApiKey();

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="logo">
          <h2>Edu-Arena</h2>
        </Link>
        
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/courses">Courses</Link>
          
          <div className="nav-actions">
            {apiKey ? (
              <>
                <span className="api-status">API Connected</span>
                <button 
                  onClick={clearApiKey}
                  className="btn-secondary"
                >
                  Change API Key
                </button>
              </>
            ) : (
              <button 
                onClick={() => setShowModal(true)}
                className="btn-primary"
              >
                Set API Key
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;