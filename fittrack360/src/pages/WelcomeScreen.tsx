import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User } from '../types';
import { Heart, Leaf, Activity, Utensils, TrendingUp } from 'lucide-react';
import './WelcomeScreen.css';

interface WelcomeScreenProps {
  onLogin: (user: User) => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onLogin }) => {
  const navigate = useNavigate();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [loginForm, setLoginForm] = useState({
    email: '',
    password: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGetStarted = () => {
    navigate('/onboarding');
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // Simulate login API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // For demo purposes, create a mock user
      const mockUser: User = {
        id: '1',
        name: 'Demo User',
        email: loginForm.email,
        age: 30,
        height: 170,
        weight: 70,
        gender: 'other',
        activityLevel: 'active',
        goals: [{
          id: '1',
          type: 'maintain',
          targetCalories: 2000,
          targetProtein: 150,
          targetCarbs: 250,
          targetFat: 67,
          targetWater: 2000,
          targetSteps: 10000,
        }],
        dietaryPreferences: [],
        createdAt: new Date(),
      };

      onLogin(mockUser);
    } catch (err) {
      setError('Invalid email or password');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="welcome-screen">
      <div className="welcome-content">
        {/* Header */}
        <div className="welcome-header">
          <div className="logo-container">
            <div className="logo-icon">
              <Heart size={32} className="heart-icon" />
              <Leaf size={24} className="leaf-icon" />
            </div>
            <h1 className="app-title">FitTrack360</h1>
          </div>
          <p className="app-subtitle">Your complete health and fitness companion</p>
        </div>

        {/* Hero Section */}
        <div className="hero-section">
          <div className="hero-illustration">
            <div className="illustration-item">
              <Activity size={48} />
              <span>Track</span>
            </div>
            <div className="illustration-item">
              <Heart size={48} />
              <span>Health</span>
            </div>
            <div className="illustration-item">
              <Leaf size={48} />
              <span>Nutrition</span>
            </div>
          </div>
          
          <div className="features-list">
            <div className="feature-item">
              <div className="feature-icon">
                <Utensils size={20} />
              </div>
              <span>Log meals and track nutrition</span>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <Activity size={20} />
              </div>
              <span>Record workouts and activities</span>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <TrendingUp size={20} />
              </div>
              <span>Monitor your progress</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="welcome-actions">
          <button 
            className="btn-primary get-started-btn"
            onClick={handleGetStarted}
          >
            Get Started
          </button>
          
          <button 
            className="btn-outline login-btn"
            onClick={() => setShowLoginModal(true)}
          >
            Log In
          </button>
        </div>
      </div>

      {/* Login Modal */}
      {showLoginModal && (
        <div className="modal-overlay" onClick={() => setShowLoginModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">Welcome Back</h2>
              <button 
                className="modal-close"
                onClick={() => setShowLoginModal(false)}
                aria-label="Close"
              >
                ×
              </button>
            </div>
            
            <form onSubmit={handleLogin} className="modal-body">
              {error && (
                <div className="error-message">
                  {error}
                </div>
              )}
              
              <div className="form-group">
                <label className="form-label" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  className="form-input"
                  value={loginForm.email}
                  onChange={(e) => setLoginForm(prev => ({ ...prev, email: e.target.value }))}
                  required
                  placeholder="Enter your email"
                />
              </div>
              
              <div className="form-group">
                <label className="form-label" htmlFor="password">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  className="form-input"
                  value={loginForm.password}
                  onChange={(e) => setLoginForm(prev => ({ ...prev, password: e.target.value }))}
                  required
                  placeholder="Enter your password"
                />
              </div>
              
              <div className="modal-footer">
                <button 
                  type="button"
                  className="btn-outline"
                  onClick={() => setShowLoginModal(false)}
                  disabled={isLoading}
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="btn-primary"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <span className="loading-spinner"></span>
                      Logging in...
                    </>
                  ) : (
                    'Log In'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default WelcomeScreen;