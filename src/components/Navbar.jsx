import React from 'react';
import { Shield, LogOut } from 'lucide-react';
import { logout } from '../utils/authLogic';

/**
 * Navbar Component
 * Displays the application header with branding and logout functionality
 */
const Navbar = ({ user, onLogout }) => {
  const handleLogout = () => {
    logout();
    onLogout();
  };

  return (
    <nav className="bg-cyber-surface border-b border-cyber-border">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Title */}
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Shield className="w-10 h-10 text-cyber-primary animate-pulse-glow" />
              <div className="absolute inset-0 bg-cyber-primary blur-xl opacity-30"></div>
            </div>
            <div>
              <h1 className="text-2xl font-display font-bold text-cyber-primary tracking-wider animate-flicker">
                SECUREAUTH
              </h1>
              <p className="text-xs text-gray-500 font-mono tracking-widest">
                SECURITY OPERATIONS CENTER
              </p>
            </div>
          </div>

          {/* User Info and Logout */}
          {user && (
            <div className="flex items-center space-x-4">
              <div className="text-right hidden sm:block">
                <p className="text-sm text-gray-400 font-mono">AUTHENTICATED</p>
                <p className="text-xs text-cyber-primary font-mono">{user.email}</p>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 bg-cyber-danger/10 border border-cyber-danger 
                         text-cyber-danger px-4 py-2 rounded hover:bg-cyber-danger hover:text-white 
                         transition-all duration-300 font-mono text-sm"
              >
                <LogOut className="w-4 h-4" />
                <span>LOGOUT</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
