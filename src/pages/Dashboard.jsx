import React, { useState, useEffect } from 'react';
import { Activity, Clock, Shield, Trash2, Database } from 'lucide-react';
import SecurityAlerts from '../components/SecurityAlerts';
import AttemptsChart from '../components/AttemptsChart';
import { getLoginAttempts, getLoginStats, clearLoginHistory } from '../utils/authLogic';
import { formatTimestamp } from '../utils/securityUtils';

/**
 * Dashboard Page
 * Main security dashboard displaying analytics and logs
 */
const Dashboard = () => {
  const [attempts, setAttempts] = useState([]);
  const [stats, setStats] = useState({ total: 0, successful: 0, failed: 0 });

  // Load data on component mount and set up refresh interval
  useEffect(() => {
    loadData();
    
    // Refresh data every 5 seconds to catch any changes
    const interval = setInterval(loadData, 5000);
    return () => clearInterval(interval);
  }, []);

  const loadData = () => {
    const loginAttempts = getLoginAttempts();
    setAttempts(loginAttempts);
    setStats(getLoginStats());
  };

  const handleClearHistory = () => {
    if (window.confirm('Are you sure you want to clear all login history? This action cannot be undone.')) {
      clearLoginHistory();
      loadData();
    }
  };

  // Get recent attempts (last 10)
  const recentAttempts = [...attempts].reverse().slice(0, 10);

  return (
    <div className="container mx-auto px-6 py-8">
      {/* Page Header */}
      <div className="mb-8 animate-slide-up">
        <h2 className="text-3xl font-display font-bold text-cyber-primary mb-2 tracking-wider">
          SECURITY DASHBOARD
        </h2>
        <p className="text-gray-400 font-mono text-sm">
          Real-time monitoring and analysis of authentication events
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Total Attempts */}
        <div className="cyber-card border-cyber-info/30 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <div className="flex items-center justify-between mb-4">
            <Activity className="w-8 h-8 text-cyber-info" />
            <span className="text-xs font-mono text-gray-500 bg-cyber-bg px-2 py-1 rounded">
              TOTAL
            </span>
          </div>
          <p className="text-4xl font-display font-bold text-gray-100 mb-2">{stats.total}</p>
          <p className="text-sm font-mono text-gray-400">Login Attempts</p>
        </div>

        {/* Successful Logins */}
        <div className="cyber-card border-cyber-primary/30 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center justify-between mb-4">
            <Shield className="w-8 h-8 text-cyber-primary" />
            <span className="text-xs font-mono text-gray-500 bg-cyber-bg px-2 py-1 rounded">
              SUCCESS
            </span>
          </div>
          <p className="text-4xl font-display font-bold text-cyber-primary mb-2">{stats.successful}</p>
          <p className="text-sm font-mono text-gray-400">Successful Logins</p>
        </div>

        {/* Failed Attempts */}
        <div className="cyber-card border-cyber-danger/30 animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <div className="flex items-center justify-between mb-4">
            <Database className="w-8 h-8 text-cyber-danger" />
            <span className="text-xs font-mono text-gray-500 bg-cyber-bg px-2 py-1 rounded">
              FAILED
            </span>
          </div>
          <p className="text-4xl font-display font-bold text-cyber-danger mb-2">{stats.failed}</p>
          <p className="text-sm font-mono text-gray-400">Failed Attempts</p>
        </div>
      </div>

      {/* Security Alerts */}
      <div className="mb-8 animate-slide-up" style={{ animationDelay: '0.4s' }}>
        <SecurityAlerts attempts={attempts} />
      </div>

      {/* Charts */}
      <div className="mb-8 animate-slide-up" style={{ animationDelay: '0.5s' }}>
        <AttemptsChart attempts={attempts} />
      </div>

      {/* Recent Activity Log */}
      <div className="cyber-card animate-slide-up" style={{ animationDelay: '0.6s' }}>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <Clock className="w-6 h-6 text-cyber-primary" />
            <h3 className="font-display font-bold text-cyber-primary tracking-wider">
              RECENT ACTIVITY LOG
            </h3>
          </div>
          <button
            onClick={handleClearHistory}
            className="flex items-center space-x-2 bg-cyber-danger/10 border border-cyber-danger 
                     text-cyber-danger px-3 py-2 rounded hover:bg-cyber-danger hover:text-white 
                     transition-all duration-300 text-xs font-mono"
          >
            <Trash2 className="w-4 h-4" />
            <span>CLEAR HISTORY</span>
          </button>
        </div>

        {recentAttempts.length === 0 ? (
          <div className="text-center py-8">
            <Activity className="w-12 h-12 text-gray-600 mx-auto mb-3" />
            <p className="text-gray-500 font-mono text-sm">No activity recorded yet</p>
          </div>
        ) : (
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {recentAttempts.map((attempt, index) => (
              <div
                key={attempt.id || index}
                className="bg-cyber-bg border border-cyber-border rounded p-4 hover:border-cyber-primary/50 
                         transition-colors duration-300"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span
                        className={`px-2 py-1 rounded text-xs font-display font-bold tracking-wider ${
                          attempt.success
                            ? 'bg-cyber-primary/20 text-cyber-primary border border-cyber-primary/50'
                            : 'bg-cyber-danger/20 text-cyber-danger border border-cyber-danger/50'
                        }`}
                      >
                        {attempt.success ? 'SUCCESS' : 'FAILED'}
                      </span>
                      <span className="text-xs font-mono text-gray-500">
                        {formatTimestamp(attempt.timestamp)}
                      </span>
                    </div>
                    <p className="text-sm font-mono text-gray-300 mb-1">
                      <span className="text-gray-500">Email:</span> {attempt.email}
                    </p>
                    <p className="text-xs font-mono text-gray-500">
                      <span className="text-gray-600">Reason:</span> {attempt.reason}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
