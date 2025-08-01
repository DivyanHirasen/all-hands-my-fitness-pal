import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User } from '../types';
import { ArrowLeft, Download, Award, TrendingUp, TrendingDown } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import './ProgressScreen.css';

interface ProgressScreenProps {
  user: User;
}

const ProgressScreen: React.FC<ProgressScreenProps> = ({ user }) => {
  const navigate = useNavigate();
  const [timeframe, setTimeframe] = useState<'daily' | 'weekly' | 'monthly'>('weekly');

  // Mock data for charts
  const weightData = [
    { date: '2024-01-01', weight: 72 },
    { date: '2024-01-08', weight: 71.5 },
    { date: '2024-01-15', weight: 71.2 },
    { date: '2024-01-22', weight: 70.8 },
    { date: '2024-01-29', weight: 70.5 },
    { date: '2024-02-05', weight: 70.2 },
    { date: '2024-02-12', weight: 70.0 },
  ];

  const caloriesData = [
    { date: 'Mon', consumed: 1800, target: 2000 },
    { date: 'Tue', consumed: 2100, target: 2000 },
    { date: 'Wed', consumed: 1950, target: 2000 },
    { date: 'Thu', consumed: 1750, target: 2000 },
    { date: 'Fri', consumed: 2200, target: 2000 },
    { date: 'Sat', consumed: 2050, target: 2000 },
    { date: 'Sun', consumed: 1900, target: 2000 },
  ];

  const macroData = [
    { name: 'Protein', value: 25, color: '#2E7D32' },
    { name: 'Carbs', value: 45, color: '#81C784' },
    { name: 'Fat', value: 30, color: '#A5D6A7' },
  ];

  const exerciseData = [
    { date: 'Mon', duration: 45, calories: 320 },
    { date: 'Tue', duration: 30, calories: 250 },
    { date: 'Wed', duration: 60, calories: 450 },
    { date: 'Thu', duration: 0, calories: 0 },
    { date: 'Fri', duration: 40, calories: 300 },
    { date: 'Sat', duration: 90, calories: 650 },
    { date: 'Sun', duration: 35, calories: 280 },
  ];

  const achievements = [
    { id: 1, title: '7-Day Streak', description: 'Logged meals for 7 consecutive days', icon: '🔥', unlocked: true },
    { id: 2, title: 'Water Champion', description: 'Met water goal for 5 days', icon: '💧', unlocked: true },
    { id: 3, title: 'Workout Warrior', description: 'Completed 10 workouts this month', icon: '💪', unlocked: false },
    { id: 4, title: 'Goal Getter', description: 'Reached calorie goal 20 times', icon: '🎯', unlocked: true },
    { id: 5, title: 'Consistency King', description: 'Used app for 30 consecutive days', icon: '👑', unlocked: false },
    { id: 6, title: 'Macro Master', description: 'Hit macro targets for 7 days', icon: '⚖️', unlocked: false },
  ];

  const stats = {
    weightLoss: 2.0,
    avgCalories: 1964,
    totalWorkouts: 18,
    streakDays: 12,
  };

  const timeframeOptions = [
    { value: 'daily', label: 'Daily' },
    { value: 'weekly', label: 'Weekly' },
    { value: 'monthly', label: 'Monthly' },
  ];

  return (
    <div className="screen">
      <div className="container">
        {/* Header */}
        <div className="screen-header">
          <button className="back-button" onClick={() => navigate('/home')}>
            <ArrowLeft size={24} />
          </button>
          <h1 className="screen-title">Progress</h1>
          <div className="header-actions">
            <select 
              value={timeframe} 
              onChange={(e) => setTimeframe(e.target.value as any)}
              className="timeframe-select"
            >
              {timeframeOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Key Stats */}
        <div className="key-stats card">
          <h3>Key Statistics</h3>
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-value">
                {stats.weightLoss}kg
                <TrendingDown size={16} className="trend-icon positive" />
              </div>
              <div className="stat-label">Weight Lost</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">
                {stats.avgCalories}
                <TrendingUp size={16} className="trend-icon neutral" />
              </div>
              <div className="stat-label">Avg Calories</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">
                {stats.totalWorkouts}
                <TrendingUp size={16} className="trend-icon positive" />
              </div>
              <div className="stat-label">Total Workouts</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">
                {stats.streakDays}
                <TrendingUp size={16} className="trend-icon positive" />
              </div>
              <div className="stat-label">Day Streak</div>
            </div>
          </div>
        </div>

        {/* Weight Progress */}
        <div className="chart-card card">
          <h3>Weight Progress</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={weightData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
                <XAxis 
                  dataKey="date" 
                  tick={{ fontSize: 12 }}
                  tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                />
                <YAxis tick={{ fontSize: 12 }} domain={['dataMin - 1', 'dataMax + 1']} />
                <Tooltip 
                  formatter={(value) => [`${value}kg`, 'Weight']}
                  labelFormatter={(label) => new Date(label).toLocaleDateString()}
                />
                <Line 
                  type="monotone" 
                  dataKey="weight" 
                  stroke="#2E7D32" 
                  strokeWidth={3}
                  dot={{ fill: '#2E7D32', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Calories Progress */}
        <div className="chart-card card">
          <h3>Calories Consumed vs Target</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={caloriesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
                <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="target" fill="#A5D6A7" name="Target" />
                <Bar dataKey="consumed" fill="#2E7D32" name="Consumed" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Macro Breakdown */}
        <div className="chart-card card">
          <h3>Macro Breakdown (This Week)</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={macroData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {macroData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value}%`} />
              </PieChart>
            </ResponsiveContainer>
            <div className="macro-legend">
              {macroData.map((macro) => (
                <div key={macro.name} className="legend-item">
                  <div 
                    className="legend-color" 
                    style={{ backgroundColor: macro.color }}
                  ></div>
                  <span>{macro.name}: {macro.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Exercise Progress */}
        <div className="chart-card card">
          <h3>Exercise Duration (Minutes)</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={exerciseData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
                <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="duration" fill="#81C784" name="Duration (min)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Achievements */}
        <div className="achievements card">
          <div className="achievements-header">
            <h3>Achievements</h3>
            <Award size={20} />
          </div>
          <div className="achievements-grid">
            {achievements.map((achievement) => (
              <div 
                key={achievement.id} 
                className={`achievement-item ${achievement.unlocked ? 'unlocked' : 'locked'}`}
              >
                <div className="achievement-icon">
                  {achievement.unlocked ? achievement.icon : '🔒'}
                </div>
                <div className="achievement-content">
                  <h4>{achievement.title}</h4>
                  <p>{achievement.description}</p>
                </div>
                {achievement.unlocked && (
                  <div className="achievement-badge">
                    <Award size={16} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Export Data */}
        <div className="export-section card">
          <h3>Export Data</h3>
          <p>Download your progress data for external analysis</p>
          <button className="btn-secondary export-btn">
            <Download size={20} />
            Export CSV
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProgressScreen;
