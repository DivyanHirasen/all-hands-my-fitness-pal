import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, AppState } from '../types';
import { ArrowLeft, Search, Watch, Plus, Clock, Zap } from 'lucide-react';
import './ExerciseLoggingScreen.css';

interface ExerciseLoggingScreenProps {
  user: User;
  updateAppState: (updates: Partial<AppState>) => void;
}

const ExerciseLoggingScreen: React.FC<ExerciseLoggingScreenProps> = ({ user, updateAppState }) => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'cardio' | 'strength' | 'yoga'>('cardio');

  const categories = [
    { id: 'cardio', label: 'Cardio', icon: '🏃‍♂️' },
    { id: 'strength', label: 'Strength', icon: '💪' },
    { id: 'yoga', label: 'Yoga', icon: '🧘‍♀️' },
  ];

  const quickOptions = [
    { id: 'browse', label: 'Browse Exercises', icon: Search, color: 'var(--primary-green)' },
    { id: 'sync', label: 'Sync Wearable', icon: Watch, color: 'var(--secondary-green)' },
    { id: 'custom', label: 'Custom Exercise', icon: Plus, color: 'var(--primary-green)' },
  ];

  const recentExercises = [
    { id: 1, name: 'Running', duration: 30, calories: 300, category: 'cardio' },
    { id: 2, name: 'Push-ups', duration: 15, calories: 80, category: 'strength' },
    { id: 3, name: 'Yoga Flow', duration: 45, calories: 150, category: 'yoga' },
    { id: 4, name: 'Cycling', duration: 60, calories: 400, category: 'cardio' },
    { id: 5, name: 'Bench Press', duration: 20, calories: 120, category: 'strength' },
  ];

  const popularExercises = {
    cardio: [
      { name: 'Treadmill', calories: 10 },
      { name: 'Cycling', calories: 8 },
      { name: 'Swimming', calories: 12 },
      { name: 'Elliptical', calories: 9 },
    ],
    strength: [
      { name: 'Bench Press', calories: 6 },
      { name: 'Squats', calories: 8 },
      { name: 'Deadlifts', calories: 7 },
      { name: 'Pull-ups', calories: 5 },
    ],
    yoga: [
      { name: 'Vinyasa Flow', calories: 3 },
      { name: 'Hot Yoga', calories: 4 },
      { name: 'Hatha Yoga', calories: 2 },
      { name: 'Power Yoga', calories: 5 },
    ],
  };

  const filteredRecentExercises = recentExercises.filter(exercise =>
    exercise.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="screen">
      <div className="container">
        {/* Header */}
        <div className="screen-header">
          <button className="back-button" onClick={() => navigate('/home')}>
            <ArrowLeft size={24} />
          </button>
          <h1 className="screen-title">Log Exercise</h1>
          <div className="date-picker">
            <Clock size={20} />
          </div>
        </div>

        {/* Search Bar */}
        <div className="search-section">
          <div className="search-bar">
            <Search size={20} className="search-icon" />
            <input
              type="text"
              placeholder="Search exercises"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
        </div>

        {/* Quick Options */}
        <div className="quick-options card">
          <h3>Quick Options</h3>
          <div className="options-grid">
            {quickOptions.map((option) => (
              <button
                key={option.id}
                className="option-button"
                style={{ borderColor: option.color }}
              >
                <option.icon size={24} style={{ color: option.color }} />
                <span>{option.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Exercise Categories */}
        <div className="categories card">
          <h3>Exercise Categories</h3>
          <div className="category-tabs">
            {categories.map((category) => (
              <button
                key={category.id}
                className={`category-tab ${activeCategory === category.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(category.id as any)}
              >
                <span className="category-icon">{category.icon}</span>
                <span className="category-label">{category.label}</span>
              </button>
            ))}
          </div>

          {/* Popular Exercises for Selected Category */}
          <div className="popular-exercises">
            <h4>Popular {categories.find(c => c.id === activeCategory)?.label} Exercises</h4>
            <div className="exercise-grid">
              {popularExercises[activeCategory].map((exercise, index) => (
                <div key={index} className="exercise-card">
                  <h5>{exercise.name}</h5>
                  <p>{exercise.calories} kcal/min</p>
                  <button className="add-exercise-btn">
                    <Plus size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Exercises */}
        <div className="recent-exercises card">
          <h3>Recent Exercises</h3>
          <div className="exercise-list">
            {filteredRecentExercises.map((exercise) => (
              <div key={exercise.id} className="exercise-item">
                <div className="exercise-info">
                  <h4 className="exercise-name">{exercise.name}</h4>
                  <div className="exercise-details">
                    <span className="duration">
                      <Clock size={14} />
                      {exercise.duration} min
                    </span>
                    <span className="calories">
                      <Zap size={14} />
                      {exercise.calories} kcal
                    </span>
                  </div>
                </div>
                <button className="add-exercise-btn">
                  <Plus size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Calorie Burn Preview */}
        <div className="calorie-preview card">
          <h3>Today's Calorie Burn</h3>
          <div className="burn-stats">
            <div className="burn-item">
              <div className="burn-value">320</div>
              <div className="burn-label">Calories Burned</div>
            </div>
            <div className="burn-item">
              <div className="burn-value">45</div>
              <div className="burn-label">Minutes Active</div>
            </div>
            <div className="burn-item">
              <div className="burn-value">2</div>
              <div className="burn-label">Workouts</div>
            </div>
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill"
              style={{ width: '65%', backgroundColor: 'var(--secondary-green)' }}
            />
          </div>
          <p className="progress-text">65% of daily goal achieved</p>
        </div>
      </div>
    </div>
  );
};

export default ExerciseLoggingScreen;