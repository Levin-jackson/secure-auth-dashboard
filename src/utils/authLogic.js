/**
 * Authentication Logic
 * Handles user authentication, login attempts tracking, and account locking
 */

// Demo credentials (in a real app, this would be handled by a backend)
const DEMO_USER = {
  email: 'demo@secureauth.com',
  password: 'SecurePass123!'
};

const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_DURATION = 15 * 60 * 1000; // 15 minutes in milliseconds

/**
 * Retrieves all login attempts from localStorage
 * @returns {array} - Array of attempt objects
 */
export const getLoginAttempts = () => {
  const attempts = localStorage.getItem('loginAttempts');
  return attempts ? JSON.parse(attempts) : [];
};

/**
 * Saves a new login attempt to localStorage
 * @param {object} attempt - Attempt object with email, success, timestamp
 */
export const saveLoginAttempt = (attempt) => {
  const attempts = getLoginAttempts();
  attempts.push({
    ...attempt,
    id: `attempt-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    timestamp: Date.now()
  });
  localStorage.setItem('loginAttempts', JSON.stringify(attempts));
};

/**
 * Gets consecutive failed attempts for a specific email
 * @param {string} email - User email
 * @returns {number} - Count of consecutive failures
 */
export const getConsecutiveFailures = (email) => {
  const attempts = getLoginAttempts();
  const userAttempts = attempts.filter(a => a.email === email);
  
  let consecutiveFailures = 0;
  // Count from most recent backwards
  for (let i = userAttempts.length - 1; i >= 0; i--) {
    if (!userAttempts[i].success) {
      consecutiveFailures++;
    } else {
      break; // Stop at first success
    }
  }
  
  return consecutiveFailures;
};

/**
 * Checks if an account is currently locked
 * @param {string} email - User email
 * @returns {object} - Contains isLocked flag and lockUntil timestamp
 */
export const isAccountLocked = (email) => {
  const lockData = localStorage.getItem(`accountLock-${email}`);
  
  if (!lockData) {
    return { isLocked: false, lockUntil: null };
  }
  
  const { lockUntil } = JSON.parse(lockData);
  
  if (Date.now() < lockUntil) {
    return { isLocked: true, lockUntil };
  } else {
    // Lock expired, remove it
    localStorage.removeItem(`accountLock-${email}`);
    return { isLocked: false, lockUntil: null };
  }
};

/**
 * Locks an account for a specified duration
 * @param {string} email - User email
 */
export const lockAccount = (email) => {
  const lockUntil = Date.now() + LOCKOUT_DURATION;
  localStorage.setItem(`accountLock-${email}`, JSON.stringify({ lockUntil }));
};

/**
 * Attempts to authenticate a user
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {object} - Contains success flag and message
 */
export const attemptLogin = (email, password) => {
  // Check if account is locked
  const lockStatus = isAccountLocked(email);
  if (lockStatus.isLocked) {
    const minutesLeft = Math.ceil((lockStatus.lockUntil - Date.now()) / 60000);
    saveLoginAttempt({ email, success: false, reason: 'Account locked' });
    return {
      success: false,
      message: `Account locked due to multiple failed attempts. Try again in ${minutesLeft} minutes.`,
      locked: true
    };
  }

  // Validate credentials
  const isValid = email === DEMO_USER.email && password === DEMO_USER.password;

  if (isValid) {
    saveLoginAttempt({ email, success: true, reason: 'Successful login' });
    // Reset any previous lock attempts
    localStorage.removeItem(`accountLock-${email}`);
    return {
      success: true,
      message: 'Login successful',
      locked: false
    };
  } else {
    const consecutiveFailures = getConsecutiveFailures(email) + 1;
    saveLoginAttempt({ email, success: false, reason: 'Invalid credentials' });

    // Lock account if max failures reached
    if (consecutiveFailures >= MAX_FAILED_ATTEMPTS) {
      lockAccount(email);
      return {
        success: false,
        message: `Account locked due to ${MAX_FAILED_ATTEMPTS} failed login attempts. Try again in 15 minutes.`,
        locked: true
      };
    }

    const attemptsLeft = MAX_FAILED_ATTEMPTS - consecutiveFailures;
    return {
      success: false,
      message: `Invalid credentials. ${attemptsLeft} attempt${attemptsLeft !== 1 ? 's' : ''} remaining before account lock.`,
      locked: false
    };
  }
};

/**
 * Logs out the current user
 */
export const logout = () => {
  localStorage.removeItem('currentUser');
};

/**
 * Gets the current logged-in user
 * @returns {object|null} - User object or null
 */
export const getCurrentUser = () => {
  const user = localStorage.getItem('currentUser');
  return user ? JSON.parse(user) : null;
};

/**
 * Sets the current user as logged in
 * @param {string} email - User email
 */
export const setCurrentUser = (email) => {
  localStorage.setItem('currentUser', JSON.stringify({ email, loginTime: Date.now() }));
};

/**
 * Gets statistics about login attempts
 * @returns {object} - Contains total, successful, failed counts
 */
export const getLoginStats = () => {
  const attempts = getLoginAttempts();
  return {
    total: attempts.length,
    successful: attempts.filter(a => a.success).length,
    failed: attempts.filter(a => !a.success).length
  };
};

/**
 * Clears all login attempts (for demo/testing purposes)
 */
export const clearLoginHistory = () => {
  localStorage.removeItem('loginAttempts');
  const keys = Object.keys(localStorage);
  keys.forEach(key => {
    if (key.startsWith('accountLock-')) {
      localStorage.removeItem(key);
    }
  });
};
