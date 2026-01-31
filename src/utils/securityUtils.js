/**
 * Security Utilities
 * Contains helper functions for password strength analysis and security validations
 */

/**
 * Analyzes password strength based on multiple criteria
 * @param {string} password - The password to analyze
 * @returns {object} - Contains score, strength level, and feedback
 */
export const analyzePasswordStrength = (password) => {
  if (!password) {
    return { score: 0, strength: 'None', color: 'gray', feedback: [] };
  }

  let score = 0;
  const feedback = [];

  // Length check (most important factor)
  if (password.length >= 8) {
    score += 20;
  } else {
    feedback.push('Use at least 8 characters');
  }
  
  if (password.length >= 12) {
    score += 10;
  }

  // Uppercase letters
  if (/[A-Z]/.test(password)) {
    score += 20;
  } else {
    feedback.push('Add uppercase letters');
  }

  // Lowercase letters
  if (/[a-z]/.test(password)) {
    score += 20;
  } else {
    feedback.push('Add lowercase letters');
  }

  // Numbers
  if (/[0-9]/.test(password)) {
    score += 20;
  } else {
    feedback.push('Add numbers');
  }

  // Special characters
  if (/[^A-Za-z0-9]/.test(password)) {
    score += 10;
  } else {
    feedback.push('Add special characters');
  }

  // Determine strength level and color
  let strength, color;
  if (score < 40) {
    strength = 'Weak';
    color = '#ff0055';
  } else if (score < 70) {
    strength = 'Medium';
    color = '#ffaa00';
  } else {
    strength = 'Strong';
    color = '#00ff88';
  }

  return { score, strength, color, feedback };
};

/**
 * Formats timestamp for display in security logs
 * @param {number} timestamp - Unix timestamp
 * @returns {string} - Formatted date string
 */
export const formatTimestamp = (timestamp) => {
  const date = new Date(timestamp);
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
};

/**
 * Detects suspicious activity patterns in login attempts
 * @param {array} attempts - Array of login attempt objects
 * @returns {object} - Contains isSuspicious flag and reason
 */
export const detectSuspiciousActivity = (attempts) => {
  if (!attempts || attempts.length === 0) {
    return { isSuspicious: false, reason: null };
  }

  // Check for multiple failed attempts in short time
  const recentAttempts = attempts.filter(
    attempt => Date.now() - attempt.timestamp < 5 * 60 * 1000 // Last 5 minutes
  );

  const recentFailures = recentAttempts.filter(a => !a.success).length;

  if (recentFailures >= 3) {
    return {
      isSuspicious: true,
      reason: `${recentFailures} failed login attempts in the last 5 minutes`
    };
  }

  // Check for rapid successive attempts
  if (recentAttempts.length >= 10) {
    return {
      isSuspicious: true,
      reason: `${recentAttempts.length} login attempts in the last 5 minutes`
    };
  }

  return { isSuspicious: false, reason: null };
};

/**
 * Generates a unique ID for tracking attempts
 * @returns {string} - Unique identifier
 */
export const generateAttemptId = () => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};
