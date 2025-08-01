import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Utensils, Dumbbell, TrendingUp, Users } from 'lucide-react';
import './Navigation.css';

const Navigation: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: '/home', icon: Home, label: 'Home' },
    { path: '/food', icon: Utensils, label: 'Food' },
    { path: '/exercise', icon: Dumbbell, label: 'Exercise' },
    { path: '/progress', icon: TrendingUp, label: 'Progress' },
    { path: '/community', icon: Users, label: 'Community' },
  ];

  return (
    <nav className="bottom-navigation">
      {navItems.map(({ path, icon: Icon, label }) => (
        <button
          key={path}
          className={`nav-item ${location.pathname === path ? 'active' : ''}`}
          onClick={() => navigate(path)}
          aria-label={label}
        >
          <Icon size={24} />
          <span className="nav-label">{label}</span>
        </button>
      ))}
    </nav>
  );
};

export default Navigation;