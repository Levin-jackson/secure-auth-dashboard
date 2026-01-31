import React, { useState } from 'react';
import LoginForm from '../components/LoginForm';
import { attemptLogin, setCurrentUser } from '../utils/authLogic';

/**
 * Login Page
 * Main authentication page with login form
 */
const Login = ({ onLoginSuccess }) => {
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleLogin = async (email, password) => {
    // Clear previous messages
    setError('');
    setSuccess('');

    // Attempt login
    const result = attemptLogin(email, password);

    if (result.success) {
      setSuccess(result.message);
      setCurrentUser(email);
      
      // Redirect to dashboard after short delay
      setTimeout(() => {
        onLoginSuccess();
      }, 1000);
    } else {
      setError(result.message);
    }
  };

  return (
    <LoginForm 
      onLogin={handleLogin} 
      error={error} 
      success={success} 
    />
  );
};

export default Login;
