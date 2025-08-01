import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { User, AppState } from './types';
import WelcomeScreen from './pages/WelcomeScreen';
import OnboardingScreen from './pages/OnboardingScreen';
import HomeScreen from './pages/HomeScreen';
import FoodLoggingScreen from './pages/FoodLoggingScreen';
import ExerciseLoggingScreen from './pages/ExerciseLoggingScreen';
import ProgressScreen from './pages/ProgressScreen';
import CommunityScreen from './pages/CommunityScreen';
import ProfileScreen from './pages/ProfileScreen';
import Navigation from './components/Navigation';
import './App.css';

function App() {
  const [appState, setAppState] = useState<AppState>({
    user: null,
    isAuthenticated: false,
    currentDate: new Date(),
    dailyStats: null,
    isLoading: false,
    error: null,
  });

  // Check for existing user session on app load
  useEffect(() => {
    const savedUser = localStorage.getItem('fittrack360_user');
    if (savedUser) {
      try {
        const user: User = JSON.parse(savedUser);
        setAppState(prev => ({
          ...prev,
          user,
          isAuthenticated: true,
        }));
      } catch (error) {
        console.error('Error parsing saved user:', error);
        localStorage.removeItem('fittrack360_user');
      }
    }
  }, []);

  const updateAppState = (updates: Partial<AppState>) => {
    setAppState(prev => ({ ...prev, ...updates }));
  };

  const login = (user: User) => {
    localStorage.setItem('fittrack360_user', JSON.stringify(user));
    setAppState(prev => ({
      ...prev,
      user,
      isAuthenticated: true,
    }));
  };

  const logout = () => {
    localStorage.removeItem('fittrack360_user');
    setAppState(prev => ({
      ...prev,
      user: null,
      isAuthenticated: false,
      dailyStats: null,
    }));
  };

  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Public Routes */}
          <Route 
            path="/welcome" 
            element={
              !appState.isAuthenticated ? (
                <WelcomeScreen onLogin={login} />
              ) : (
                <Navigate to="/home" replace />
              )
            } 
          />
          <Route 
            path="/onboarding" 
            element={
              !appState.isAuthenticated ? (
                <OnboardingScreen onComplete={login} />
              ) : (
                <Navigate to="/home" replace />
              )
            } 
          />

          {/* Protected Routes */}
          <Route 
            path="/home" 
            element={
              appState.isAuthenticated ? (
                <>
                  <HomeScreen 
                    user={appState.user!} 
                    dailyStats={appState.dailyStats}
                    updateAppState={updateAppState}
                  />
                  <Navigation />
                </>
              ) : (
                <Navigate to="/welcome" replace />
              )
            } 
          />
          <Route 
            path="/food" 
            element={
              appState.isAuthenticated ? (
                <>
                  <FoodLoggingScreen 
                    user={appState.user!}
                    updateAppState={updateAppState}
                  />
                  <Navigation />
                </>
              ) : (
                <Navigate to="/welcome" replace />
              )
            } 
          />
          <Route 
            path="/exercise" 
            element={
              appState.isAuthenticated ? (
                <>
                  <ExerciseLoggingScreen 
                    user={appState.user!}
                    updateAppState={updateAppState}
                  />
                  <Navigation />
                </>
              ) : (
                <Navigate to="/welcome" replace />
              )
            } 
          />
          <Route 
            path="/progress" 
            element={
              appState.isAuthenticated ? (
                <>
                  <ProgressScreen user={appState.user!} />
                  <Navigation />
                </>
              ) : (
                <Navigate to="/welcome" replace />
              )
            } 
          />
          <Route 
            path="/community" 
            element={
              appState.isAuthenticated ? (
                <>
                  <CommunityScreen user={appState.user!} />
                  <Navigation />
                </>
              ) : (
                <Navigate to="/welcome" replace />
              )
            } 
          />
          <Route 
            path="/profile" 
            element={
              appState.isAuthenticated ? (
                <>
                  <ProfileScreen 
                    user={appState.user!} 
                    onLogout={logout}
                    updateUser={(user) => updateAppState({ user })}
                  />
                  <Navigation />
                </>
              ) : (
                <Navigate to="/welcome" replace />
              )
            } 
          />

          {/* Default Route */}
          <Route 
            path="/" 
            element={
              <Navigate 
                to={appState.isAuthenticated ? "/home" : "/welcome"} 
                replace 
              />
            } 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
