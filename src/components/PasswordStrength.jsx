import React, { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import { analyzePasswordStrength } from '../utils/securityUtils';

/**
 * PasswordStrength Component
 * Real-time password strength analyzer with visual feedback
 */
const PasswordStrength = ({ password }) => {
  const [analysis, setAnalysis] = useState({ score: 0, strength: 'None', color: 'gray', feedback: [] });

  useEffect(() => {
    const result = analyzePasswordStrength(password);
    setAnalysis(result);
  }, [password]);

  const getBarWidth = () => {
    return `${analysis.score}%`;
  };

  const requirements = [
    { label: 'At least 8 characters', met: password.length >= 8 },
    { label: 'Contains uppercase letter', met: /[A-Z]/.test(password) },
    { label: 'Contains lowercase letter', met: /[a-z]/.test(password) },
    { label: 'Contains number', met: /[0-9]/.test(password) },
    { label: 'Contains special character', met: /[^A-Za-z0-9]/.test(password) },
  ];

  if (!password) return null;

  return (
    <div className="mt-4 space-y-3 animate-slide-up">
      {/* Strength Indicator Bar */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-mono text-gray-400">PASSWORD STRENGTH</span>
          <span 
            className="text-xs font-display font-bold tracking-wider"
            style={{ color: analysis.color }}
          >
            {analysis.strength.toUpperCase()}
          </span>
        </div>
        <div className="h-2 bg-cyber-bg rounded-full overflow-hidden">
          <div
            className="h-full transition-all duration-500 ease-out rounded-full"
            style={{
              width: getBarWidth(),
              backgroundColor: analysis.color,
              boxShadow: `0 0 10px ${analysis.color}`,
            }}
          />
        </div>
      </div>

      {/* Requirements Checklist */}
      <div className="space-y-1">
        {requirements.map((req, index) => (
          <div
            key={index}
            className="flex items-center space-x-2 text-xs font-mono transition-all duration-300"
          >
            {req.met ? (
              <Check className="w-4 h-4 text-cyber-primary" />
            ) : (
              <X className="w-4 h-4 text-gray-600" />
            )}
            <span className={req.met ? 'text-gray-300' : 'text-gray-600'}>
              {req.label}
            </span>
          </div>
        ))}
      </div>

      {/* Score Display */}
      <div className="pt-2 border-t border-cyber-border">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono text-gray-500">SECURITY SCORE</span>
          <span 
            className="text-sm font-display font-bold"
            style={{ color: analysis.color }}
          >
            {analysis.score}/100
          </span>
        </div>
      </div>
    </div>
  );
};

export default PasswordStrength;
