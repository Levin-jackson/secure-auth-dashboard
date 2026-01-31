import React from 'react';
import { AlertTriangle, Shield, Activity } from 'lucide-react';
import { detectSuspiciousActivity } from '../utils/securityUtils';

/**
 * SecurityAlerts Component
 * Displays security warnings and suspicious activity detection
 */
const SecurityAlerts = ({ attempts }) => {
  const suspiciousActivity = detectSuspiciousActivity(attempts);

  if (!suspiciousActivity.isSuspicious && attempts.length === 0) {
    return (
      <div className="cyber-card border-cyber-primary/30">
        <div className="flex items-start space-x-4">
          <Shield className="w-6 h-6 text-cyber-primary flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-display font-bold text-cyber-primary mb-1 tracking-wider">
              SYSTEM SECURE
            </h3>
            <p className="text-sm text-gray-400 font-mono">
              No security threats detected. All systems operational.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Suspicious Activity Alert */}
      {suspiciousActivity.isSuspicious && (
        <div className="cyber-card border-cyber-danger bg-cyber-danger/5 animate-slide-up">
          <div className="flex items-start space-x-4">
            <AlertTriangle className="w-6 h-6 text-cyber-danger flex-shrink-0 mt-1 animate-pulse" />
            <div>
              <h3 className="font-display font-bold text-cyber-danger mb-2 tracking-wider">
                ⚠ SUSPICIOUS ACTIVITY DETECTED
              </h3>
              <p className="text-sm text-gray-300 font-mono mb-3">
                {suspiciousActivity.reason}
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-cyber-danger/20 border border-cyber-danger/50 
                               rounded text-xs font-mono text-cyber-danger">
                  HIGH RISK
                </span>
                <span className="px-3 py-1 bg-cyber-bg border border-cyber-border 
                               rounded text-xs font-mono text-gray-400">
                  AUTOMATED DETECTION
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Activity Summary */}
      {attempts.length > 0 && (
        <div className="cyber-card border-cyber-info/30">
          <div className="flex items-start space-x-4">
            <Activity className="w-6 h-6 text-cyber-info flex-shrink-0 mt-1" />
            <div className="flex-1">
              <h3 className="font-display font-bold text-cyber-info mb-2 tracking-wider">
                ACTIVITY LOG
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-500 font-mono mb-1">TOTAL ATTEMPTS</p>
                  <p className="text-2xl font-display font-bold text-gray-200">{attempts.length}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-mono mb-1">FAILED ATTEMPTS</p>
                  <p className="text-2xl font-display font-bold text-cyber-danger">
                    {attempts.filter(a => !a.success).length}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SecurityAlerts;
