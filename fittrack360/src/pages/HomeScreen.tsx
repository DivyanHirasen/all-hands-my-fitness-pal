import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, DailyStats, AppState } from '../types';
import { 
  Calendar, 
  User as UserIcon, 
  Utensils, 
  Dumbbell, 
  Droplets, 
  TrendingUp,
  Target,
  Award,
  Clock
} from 'lucide-react';
import './HomeScreen.css';

interface HomeScreenProps {
  user: User;
  dailyStats: DailyStats | null;
  updateAppState: (updates: Partial<AppState>) => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ user, dailyStats, updateAppState }) => {
  const navigate = useNavigate();
  const [currentDate] = useState(new Date());
  const [motivationalTip, setMotivationalTip] = useState('');

  const motivationalTips = [
    "Drink 8oz of water now! 💧",
    "Take a 5-minute walk to boost your energy! 🚶‍♀️",
    "Add some vegetables to your next meal! 🥗",
    "You're doing great! Keep up the momentum! 🌟",
    "Remember: progress, not perfection! 💪",
    "Stay hydrated throughout the day! 💧",
    "Every healthy choice counts! 🎯",
  ];

  // Mock daily stats - in a real app, this would come from an API
  const mockDailyStats: DailyStats = dailyStats || {
    date: currentDate,
    caloriesConsumed: 1450,
    caloriesTarget: user.goals[0]?.targetCalories || 2000,
    caloriesBurned: 320,
    proteinConsumed: 85,
    proteinTarget: user.goals[0]?.targetProtein || 150,
    carbsConsumed: 180,
    carbsTarget: user.goals[0]?.targetCarbs || 250,
    fatConsumed: 45,
    fatTarget: user.goals[0]?.targetFat || 67,
    waterConsumed: 1200,
    waterTarget: user.goals[0]?.targetWater || 2000,
    steps: 7500,
    stepsTarget: user.goals[0]?.targetSteps || 10000,
    workouts: 1,
  };

  useEffect(() => {
    // Set random motivational tip
    const randomTip = motivationalTips[Math.floor(Math.random() * motivationalTips.length)];
    setMotivationalTip(randomTip);

    // Update app state with mock daily stats
    updateAppState({ dailyStats: mockDailyStats });
  }, [updateAppState]);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const calculateProgress = (current: number, target: number) => {
    return Math.min((current / target) * 100, 100);
  };

  const getProgressColor = (percentage: number) => {
    if (percentage >= 100) return 'var(--primary-green)';
    if (percentage >= 75) return 'var(--secondary-green)';
    return 'var(--accent-green)';
  };

  const recentActivities = [
    { id: 1, type: 'food', description: 'Logged lunch: Grilled chicken salad', time: '2 hours ago', calories: 450 },
    { id: 2, type: 'exercise', description: 'Completed: 30min cardio workout', time: '4 hours ago', calories: 320 },
    { id: 3, type: 'water', description: 'Drank 500ml water', time: '1 hour ago', calories: 0 },
    { id: 4, type: 'food', description: 'Logged breakfast: Oatmeal with berries', time: '6 hours ago', calories: 280 },
  ];

  const quickActions = [
    { 
      id: 'log-food', 
      label: 'Log Food', 
      icon: Utensils, 
      color: 'var(--primary-green)', 
      path: '/food' 
    },
    { 
      id: 'log-exercise', 
      label: 'Log Exercise', 
      icon: Dumbbell, 
      color: 'var(--secondary-green)', 
      path: '/exercise' 
    },
    { 
      id: 'track-water', 
      label: 'Track Water', 
      icon: Droplets, 
      color: 'var(--primary-green)', 
      action: () => addWater(250) 
    },
    { 
      id: 'view-progress', 
      label: 'View Progress', 
      icon: TrendingUp, 
      color: 'var(--secondary-green)', 
      path: '/progress' 
    },
  ];

  const addWater = (amount: number) => {
    const newWaterConsumed = mockDailyStats.waterConsumed + amount;
    const updatedStats = { ...mockDailyStats, waterConsumed: newWaterConsumed };
    updateAppState({ dailyStats: updatedStats });
  };

  return (
    <div className="home-screen">
      <div className="container">
        {/* Header */}
        <header className="home-header">
          <div className="header-left">
            <h1 className="greeting">
              Hello, {user.name.split(' ')[0] || 'User'}! 👋
            </h1>
            <p className="date-display">
              <Calendar size={16} />
              {formatDate(currentDate)}
            </p>
          </div>
          <button 
            className="profile-button"
            onClick={() => navigate('/profile')}
            aria-label="View Profile"
          >
            <UserIcon size={24} />
          </button>
        </header>

        {/* Daily Summary Card */}
        <div className="daily-summary card">
          <div className="summary-header">
            <h2>Today's Summary</h2>
            <Target size={20} />
          </div>
          
          <div className="summary-grid">
            {/* Calories */}
            <div className="summary-item">
              <div className="summary-label">Calories</div>
              <div className="summary-values">
                <span className="current">{mockDailyStats.caloriesConsumed}</span>
                <span className="separator">/</span>
                <span className="target">{mockDailyStats.caloriesTarget}</span>
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-fill"
                  style={{ 
                    width: `${calculateProgress(mockDailyStats.caloriesConsumed, mockDailyStats.caloriesTarget)}%`,
                    backgroundColor: getProgressColor(calculateProgress(mockDailyStats.caloriesConsumed, mockDailyStats.caloriesTarget))
                  }}
                />
              </div>
            </div>

            {/* Steps */}
            <div className="summary-item">
              <div className="summary-label">Steps</div>
              <div className="summary-values">
                <span className="current">{mockDailyStats.steps.toLocaleString()}</span>
                <span className="separator">/</span>
                <span className="target">{mockDailyStats.stepsTarget.toLocaleString()}</span>
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-fill"
                  style={{ 
                    width: `${calculateProgress(mockDailyStats.steps, mockDailyStats.stepsTarget)}%`,
                    backgroundColor: getProgressColor(calculateProgress(mockDailyStats.steps, mockDailyStats.stepsTarget))
                  }}
                />
              </div>
            </div>

            {/* Water */}
            <div className="summary-item">
              <div className="summary-label">Water (ml)</div>
              <div className="summary-values">
                <span className="current">{mockDailyStats.waterConsumed}</span>
                <span className="separator">/</span>
                <span className="target">{mockDailyStats.waterTarget}</span>
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-fill"
                  style={{ 
                    width: `${calculateProgress(mockDailyStats.waterConsumed, mockDailyStats.waterTarget)}%`,
                    backgroundColor: getProgressColor(calculateProgress(mockDailyStats.waterConsumed, mockDailyStats.waterTarget))
                  }}
                />
              </div>
            </div>

            {/* Workouts */}
            <div className="summary-item">
              <div className="summary-label">Workouts</div>
              <div className="summary-values">
                <span className="current">{mockDailyStats.workouts}</span>
                <span className="separator">completed</span>
              </div>
              <div className="workout-indicator">
                {mockDailyStats.workouts > 0 ? (
                  <Award size={16} className="workout-badge" />
                ) : (
                  <span className="no-workout">No workouts yet</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="quick-actions card">
          <h2 className="section-title">Quick Actions</h2>
          <div className="actions-grid">
            {quickActions.map((action) => (
              <button
                key={action.id}
                className="action-button"
                onClick={() => action.path ? navigate(action.path) : action.action?.()}
                style={{ borderColor: action.color }}
              >
                <action.icon size={24} style={{ color: action.color }} />
                <span>{action.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="recent-activity card">
          <h2 className="section-title">Recent Activity</h2>
          <div className="activity-list">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="activity-item">
                <div className="activity-icon">
                  {activity.type === 'food' && <Utensils size={16} />}
                  {activity.type === 'exercise' && <Dumbbell size={16} />}
                  {activity.type === 'water' && <Droplets size={16} />}
                </div>
                <div className="activity-content">
                  <p className="activity-description">{activity.description}</p>
                  <div className="activity-meta">
                    <span className="activity-time">
                      <Clock size={12} />
                      {activity.time}
                    </span>
                    {activity.calories > 0 && (
                      <span className="activity-calories">
                        {activity.calories} kcal
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Motivational Banner */}
        <div className="motivational-banner">
          <div className="banner-content">
            <span className="banner-icon">💡</span>
            <p className="banner-text">{motivationalTip}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;