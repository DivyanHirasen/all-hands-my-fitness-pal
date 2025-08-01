import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, AppState } from '../types';
import { ArrowLeft, Search, Camera, Scan, Plus, Clock } from 'lucide-react';
import './FoodLoggingScreen.css';

interface FoodLoggingScreenProps {
  user: User;
  updateAppState: (updates: Partial<AppState>) => void;
}

const FoodLoggingScreen: React.FC<FoodLoggingScreenProps> = ({ user, updateAppState }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'breakfast' | 'lunch' | 'dinner' | 'snack'>('breakfast');
  const [searchQuery, setSearchQuery] = useState('');

  const mealTabs = [
    { id: 'breakfast', label: 'Breakfast', calories: 320 },
    { id: 'lunch', label: 'Lunch', calories: 450 },
    { id: 'dinner', label: 'Dinner', calories: 680 },
    { id: 'snack', label: 'Snacks', calories: 150 },
  ];

  const recentFoods = [
    { id: 1, name: 'Banana', calories: 95, brand: 'Fresh' },
    { id: 2, name: 'Greek Yogurt', calories: 130, brand: 'Chobani' },
    { id: 3, name: 'Oatmeal', calories: 150, brand: 'Quaker' },
    { id: 4, name: 'Chicken Breast', calories: 165, brand: 'Fresh' },
    { id: 5, name: 'Brown Rice', calories: 110, brand: 'Uncle Ben\'s' },
  ];

  const quickOptions = [
    { id: 'scan', label: 'Scan Barcode', icon: Scan, color: 'var(--primary-green)' },
    { id: 'camera', label: 'Meal Scan', icon: Camera, color: 'var(--secondary-green)' },
    { id: 'manual', label: 'Manual Entry', icon: Plus, color: 'var(--primary-green)' },
  ];

  return (
    <div className="screen">
      <div className="container">
        {/* Header */}
        <div className="screen-header">
          <button className="back-button" onClick={() => navigate('/home')}>
            <ArrowLeft size={24} />
          </button>
          <h1 className="screen-title">Log Food</h1>
          <div className="date-picker">
            <Clock size={20} />
          </div>
        </div>

        {/* Meal Tabs */}
        <div className="meal-tabs">
          {mealTabs.map((tab) => (
            <button
              key={tab.id}
              className={`meal-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id as any)}
            >
              <span className="tab-label">{tab.label}</span>
              <span className="tab-calories">{tab.calories} kcal</span>
            </button>
          ))}
        </div>

        {/* Search Bar */}
        <div className="search-section">
          <div className="search-bar">
            <Search size={20} className="search-icon" />
            <input
              type="text"
              placeholder="Search foods or scan barcode"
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

        {/* Recent Foods */}
        <div className="recent-foods card">
          <h3>Recent Foods</h3>
          <div className="food-list">
            {recentFoods.map((food) => (
              <div key={food.id} className="food-item">
                <div className="food-info">
                  <h4 className="food-name">{food.name}</h4>
                  <p className="food-brand">{food.brand}</p>
                </div>
                <div className="food-calories">
                  <span>{food.calories} kcal</span>
                  <button className="add-food-btn">
                    <Plus size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Nutrition Preview */}
        <div className="nutrition-preview card">
          <h3>Today's Nutrition</h3>
          <div className="nutrition-chart">
            <div className="chart-placeholder">
              <div className="pie-chart">
                <div className="chart-segment carbs" style={{ '--percentage': '45%' } as any}></div>
                <div className="chart-segment protein" style={{ '--percentage': '25%' } as any}></div>
                <div className="chart-segment fat" style={{ '--percentage': '30%' } as any}></div>
              </div>
              <div className="chart-legend">
                <div className="legend-item">
                  <div className="legend-color carbs"></div>
                  <span>Carbs 45%</span>
                </div>
                <div className="legend-item">
                  <div className="legend-color protein"></div>
                  <span>Protein 25%</span>
                </div>
                <div className="legend-item">
                  <div className="legend-color fat"></div>
                  <span>Fat 30%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodLoggingScreen;