import React, { createContext, useContext, useState, useEffect } from 'react';

const ApiKeyContext = createContext();

export const useApiKey = () => {
  const context = useContext(ApiKeyContext);
  if (!context) {
    throw new Error('useApiKey must be used within an ApiKeyProvider');
  }
  return context;
};

export const ApiKeyProvider = ({ children }) => {
  const [apiKey, setApiKey] = useState('');
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    // Check for stored API key on app load
    const storedKey = localStorage.getItem('edu_arena_api_key');
    if (storedKey) {
      setApiKey(storedKey);
    } else {
      setShowModal(true);
    }
  }, []);

  const saveApiKey = (key) => {
    setApiKey(key);
    localStorage.setItem('edu_arena_api_key', key);
    setShowModal(false);
  };

  const clearApiKey = () => {
    setApiKey('');
    localStorage.removeItem('edu_arena_api_key');
    setShowModal(true);
  };

  return (
    <ApiKeyContext.Provider value={{
      apiKey,
      saveApiKey,
      clearApiKey,
      showModal,
      setShowModal
    }}>
      {children}
    </ApiKeyContext.Provider>
  );
};