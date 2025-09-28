import React, { useState } from 'react';
import { useApiKey } from '../context/ApiKeyContext';
import '../styles/Modal.css';

const ApiKeyModal = () => {
  const { showModal, setShowModal, saveApiKey } = useApiKey();
  const [apiKey, setApiKey] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!apiKey.trim()) {
      setError('Please enter a valid API key');
      return;
    }
    saveApiKey(apiKey);
    setApiKey('');
    setError('');
  };

  if (!showModal) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button 
          className="close-btn"
          onClick={() => setShowModal(false)}
        >
          ×
        </button>
        
        <h2>Set API Key</h2>
        <p>Enter your Edu-Arena API key to access courses</p>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="text"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="Enter API key"
              className="form-input"
            />
            {error && <span className="error">{error}</span>}
          </div>
          
          <div className="modal-actions">
            <button type="submit" className="btn-primary">
              Save API Key
            </button>
          </div>
        </form>
        
        <div className="api-info">
          <h4>Test API Keys:</h4>
          <ul>
            <li><code>edu_arena_dev_key_2024</code> - Developer Access</li>
            <li><code>edu_arena_admin_key_2024</code> - Admin Access</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ApiKeyModal;