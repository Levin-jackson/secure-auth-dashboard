import React, { useState } from 'react';
import { Mail, Lock, AlertCircle, CheckCircle, Eye, EyeOff } from 'lucide-react';
import PasswordStrength from './PasswordStrength';

/**
 * LoginForm Component
 * Handles user authentication with visual feedback
 */
const LoginForm = ({ onLogin, error, success }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordStrength, setShowPasswordStrength] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(email, password);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8 animate-slide-up">
          <div className="inline-block relative mb-4">
            <div className="w-20 h-20 bg-cyber-primary/10 rounded-full flex items-center justify-center border-2 border-cyber-primary">
              <Lock className="w-10 h-10 text-cyber-primary" />
            </div>
            <div className="absolute inset-0 bg-cyber-primary blur-2xl opacity-20 rounded-full"></div>
          </div>
          <h1 className="text-4xl font-display font-bold text-cyber-primary mb-2 tracking-wider animate-flicker">
            SECUREAUTH
          </h1>
          <p className="text-gray-400 font-mono text-sm tracking-widest">
            AUTHENTICATION PORTAL
          </p>
        </div>

        {/* Login Form */}
        <div className="cyber-card scan-line" style={{ animationDelay: '0.2s' }}>
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Input */}
            <div>
              <label className="block text-xs font-mono text-gray-400 mb-2 tracking-wider">
                EMAIL ADDRESS
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="cyber-input pl-11"
                  placeholder="user@example.com"
                  required
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-xs font-mono text-gray-400 mb-2 tracking-wider">
                PASSWORD
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setShowPasswordStrength(true)}
                  className="cyber-input pl-11 pr-11"
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-cyber-primary transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>

              {/* Password Strength Meter */}
              {showPasswordStrength && <PasswordStrength password={password} />}
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-cyber-danger/10 border border-cyber-danger rounded p-3 flex items-start space-x-3 animate-slide-up">
                <AlertCircle className="w-5 h-5 text-cyber-danger flex-shrink-0 mt-0.5" />
                <p className="text-sm text-cyber-danger font-mono">{error}</p>
              </div>
            )}

            {/* Success Message */}
            {success && (
              <div className="bg-cyber-primary/10 border border-cyber-primary rounded p-3 flex items-start space-x-3 animate-slide-up">
                <CheckCircle className="w-5 h-5 text-cyber-primary flex-shrink-0 mt-0.5" />
                <p className="text-sm text-cyber-primary font-mono">{success}</p>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full cyber-button"
            >
              AUTHENTICATE
            </button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-6 pt-6 border-t border-cyber-border">
            <p className="text-xs font-mono text-gray-500 mb-2 tracking-wider">DEMO CREDENTIALS</p>
            <div className="bg-cyber-bg rounded p-3 space-y-1">
              <p className="text-xs font-mono text-gray-400">
                <span className="text-gray-600">Email:</span>{' '}
                <span className="text-cyber-primary">demo@secureauth.com</span>
              </p>
              <p className="text-xs font-mono text-gray-400">
                <span className="text-gray-600">Password:</span>{' '}
                <span className="text-cyber-primary">SecurePass123!</span>
              </p>
            </div>
            <p className="text-xs font-mono text-gray-600 mt-2">
              Try entering wrong credentials 5 times to trigger account lockout
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
