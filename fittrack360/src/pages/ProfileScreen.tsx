import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User } from '../types';
import { 
  ArrowLeft, 
  Edit, 
  Bell, 
  Smartphone, 
  Crown, 
  LogOut,
  Camera,
  Target,
  Activity,
  Droplets
} from 'lucide-react';
import './ProfileScreen.css';

interface ProfileScreenProps {
  user: User;
  onLogout: () => void;
  updateUser: (user: User) => void;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ user, onLogout, updateUser }) => {
  const navigate = useNavigate();
  const [showEditModal, setShowEditModal] = useState(false);
  const [editForm, setEditForm] = useState({
    name: user.name,
    age: user.age,
    height: user.height,
    weight: user.weight,
  });

  const stats = {
    totalDays: 45,
    currentStreak: 12,
    totalWorkouts: 28,
    caloriesLogged: 67500,
  };

  const goals = user.goals[0] || {
    targetCalories: 2000,
    targetProtein: 150,
    targetCarbs: 250,
    targetFat: 67,
    targetWater: 2000,
    targetSteps: 10000,
  };

  const handleEditSave = () => {
    const updatedUser = {
      ...user,
      name: editForm.name,
      age: editForm.age,
      height: editForm.height,
      weight: editForm.weight,
    };
    updateUser(updatedUser);
    setShowEditModal(false);
  };

  const settingsItems = [
    {
      id: 'goals',
      label: 'Edit Goals',
      icon: Target,
      description: 'Update your calorie and macro targets',
      action: () => console.log('Edit goals'),
    },
    {
      id: 'notifications',
      label: 'Notifications',
      icon: Bell,
      description: 'Manage your notification preferences',
      action: () => console.log('Notifications'),
    },
    {
      id: 'integrations',
      label: 'Integrations',
      icon: Smartphone,
      description: 'Connect fitness trackers and apps',
      action: () => console.log('Integrations'),
    },
    {
      id: 'premium',
      label: 'Upgrade to Premium',
      icon: Crown,
      description: 'Unlock advanced features and insights',
      action: () => console.log('Premium'),
      isPremium: true,
    },
  ];

  const achievements = [
    { id: 1, title: 'First Week', icon: '🎯', unlocked: true },
    { id: 2, title: 'Hydration Hero', icon: '💧', unlocked: true },
    { id: 3, title: 'Workout Warrior', icon: '💪', unlocked: true },
    { id: 4, title: 'Consistency King', icon: '👑', unlocked: false },
  ];

  return (
    <div className="screen">
      <div className="container">
        {/* Header */}
        <div className="screen-header">
          <button className="back-button" onClick={() => navigate('/home')}>
            <ArrowLeft size={24} />
          </button>
          <h1 className="screen-title">Profile</h1>
          <button className="edit-button" onClick={() => setShowEditModal(true)}>
            <Edit size={20} />
          </button>
        </div>

        {/* Profile Section */}
        <div className="profile-section card">
          <div className="profile-header">
            <div className="profile-avatar">
              <div className="avatar-placeholder">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <button className="avatar-edit-btn">
                <Camera size={16} />
              </button>
            </div>
            <div className="profile-info">
              <h2 className="profile-name">{user.name}</h2>
              <p className="profile-email">{user.email}</p>
              <div className="profile-stats">
                <div className="stat-item">
                  <span className="stat-value">{user.age}</span>
                  <span className="stat-label">years old</span>
                </div>
                <div className="stat-item">
                  <span className="stat-value">{user.height}</span>
                  <span className="stat-label">cm</span>
                </div>
                <div className="stat-item">
                  <span className="stat-value">{user.weight}</span>
                  <span className="stat-label">kg</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Activity Stats */}
        <div className="activity-stats card">
          <h3>Your Activity</h3>
          <div className="stats-grid">
            <div className="activity-stat">
              <div className="stat-icon">
                <Activity size={20} />
              </div>
              <div className="stat-content">
                <div className="stat-number">{stats.totalDays}</div>
                <div className="stat-text">Days Active</div>
              </div>
            </div>
            <div className="activity-stat">
              <div className="stat-icon">
                <Target size={20} />
              </div>
              <div className="stat-content">
                <div className="stat-number">{stats.currentStreak}</div>
                <div className="stat-text">Day Streak</div>
              </div>
            </div>
            <div className="activity-stat">
              <div className="stat-icon">
                <Activity size={20} />
              </div>
              <div className="stat-content">
                <div className="stat-number">{stats.totalWorkouts}</div>
                <div className="stat-text">Workouts</div>
              </div>
            </div>
            <div className="activity-stat">
              <div className="stat-icon">
                <Droplets size={20} />
              </div>
              <div className="stat-content">
                <div className="stat-number">{(stats.caloriesLogged / 1000).toFixed(0)}k</div>
                <div className="stat-text">Calories Logged</div>
              </div>
            </div>
          </div>
        </div>

        {/* Current Goals */}
        <div className="current-goals card">
          <h3>Current Goals</h3>
          <div className="goals-grid">
            <div className="goal-item">
              <span className="goal-label">Daily Calories</span>
              <span className="goal-value">{goals.targetCalories} kcal</span>
            </div>
            <div className="goal-item">
              <span className="goal-label">Protein</span>
              <span className="goal-value">{goals.targetProtein}g</span>
            </div>
            <div className="goal-item">
              <span className="goal-label">Carbs</span>
              <span className="goal-value">{goals.targetCarbs}g</span>
            </div>
            <div className="goal-item">
              <span className="goal-label">Fat</span>
              <span className="goal-value">{goals.targetFat}g</span>
            </div>
            <div className="goal-item">
              <span className="goal-label">Water</span>
              <span className="goal-value">{goals.targetWater}ml</span>
            </div>
            <div className="goal-item">
              <span className="goal-label">Steps</span>
              <span className="goal-value">{goals.targetSteps.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Achievements */}
        <div className="achievements card">
          <h3>Achievements</h3>
          <div className="achievements-grid">
            {achievements.map((achievement) => (
              <div 
                key={achievement.id} 
                className={`achievement-badge ${achievement.unlocked ? 'unlocked' : 'locked'}`}
              >
                <div className="badge-icon">
                  {achievement.unlocked ? achievement.icon : '🔒'}
                </div>
                <span className="badge-title">{achievement.title}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Settings */}
        <div className="settings card">
          <h3>Settings</h3>
          <div className="settings-list">
            {settingsItems.map((item) => (
              <button
                key={item.id}
                className={`setting-item ${item.isPremium ? 'premium' : ''}`}
                onClick={item.action}
              >
                <div className="setting-icon">
                  <item.icon size={20} />
                </div>
                <div className="setting-content">
                  <h4 className="setting-label">{item.label}</h4>
                  <p className="setting-description">{item.description}</p>
                </div>
                {item.isPremium && (
                  <div className="premium-badge">
                    <Crown size={16} />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Logout */}
        <div className="logout-section">
          <button className="logout-button" onClick={onLogout}>
            <LogOut size={20} />
            Log Out
          </button>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {showEditModal && (
        <div className="modal-overlay" onClick={() => setShowEditModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">Edit Profile</h2>
              <button 
                className="modal-close"
                onClick={() => setShowEditModal(false)}
              >
                ×
              </button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  className="form-input"
                  value={editForm.name}
                  onChange={(e) => setEditForm(prev => ({ ...prev, name: e.target.value }))}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Age</label>
                <input
                  type="number"
                  className="form-input"
                  value={editForm.age}
                  onChange={(e) => setEditForm(prev => ({ ...prev, age: parseInt(e.target.value) }))}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Height (cm)</label>
                <input
                  type="number"
                  className="form-input"
                  value={editForm.height}
                  onChange={(e) => setEditForm(prev => ({ ...prev, height: parseInt(e.target.value) }))}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Weight (kg)</label>
                <input
                  type="number"
                  className="form-input"
                  value={editForm.weight}
                  onChange={(e) => setEditForm(prev => ({ ...prev, weight: parseInt(e.target.value) }))}
                />
              </div>
            </div>
            <div className="modal-footer">
              <button 
                className="btn-outline"
                onClick={() => setShowEditModal(false)}
              >
                Cancel
              </button>
              <button 
                className="btn-primary"
                onClick={handleEditSave}
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileScreen;

