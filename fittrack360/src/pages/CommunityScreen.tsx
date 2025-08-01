import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User } from '../types';
import { ArrowLeft, Search, MessageCircle, Heart, Trophy, Users, Plus, Clock } from 'lucide-react';
import './CommunityScreen.css';

interface CommunityScreenProps {
  user: User;
}

const CommunityScreen: React.FC<CommunityScreenProps> = ({ user }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'forums' | 'challenges' | 'leaderboards'>('forums');

  const tabs = [
    { id: 'forums', label: 'Forums', icon: MessageCircle },
    { id: 'challenges', label: 'Challenges', icon: Trophy },
    { id: 'leaderboards', label: 'Leaderboards', icon: Users },
  ];

  const forumPosts = [
    {
      id: 1,
      title: 'Best Keto Recipes for Beginners',
      author: 'Sarah M.',
      avatar: '👩‍🍳',
      category: 'Recipes',
      replies: 23,
      likes: 45,
      timeAgo: '2 hours ago',
      preview: 'Just started keto and looking for some easy recipes to get started...',
    },
    {
      id: 2,
      title: 'Morning Workout Motivation Tips',
      author: 'Mike R.',
      avatar: '💪',
      category: 'Motivation',
      replies: 18,
      likes: 32,
      timeAgo: '4 hours ago',
      preview: 'Struggling to get up early for workouts? Here are my top 5 tips...',
    },
    {
      id: 3,
      title: 'How to Track Macros Effectively',
      author: 'Jenny L.',
      avatar: '📊',
      category: 'Tips',
      replies: 15,
      likes: 28,
      timeAgo: '6 hours ago',
      preview: 'New to macro tracking and feeling overwhelmed? Let me help...',
    },
    {
      id: 4,
      title: 'Healthy Meal Prep Ideas',
      author: 'Alex K.',
      avatar: '🥗',
      category: 'Recipes',
      replies: 31,
      likes: 67,
      timeAgo: '1 day ago',
      preview: 'Sunday meal prep session! Here are my go-to healthy recipes...',
    },
  ];

  const challenges = [
    {
      id: 1,
      title: '30-Day Step Challenge',
      description: 'Walk 10,000 steps daily for 30 days',
      participants: 1247,
      daysLeft: 12,
      progress: 60,
      joined: true,
      prize: '🏆 Digital Badge + Premium Week',
    },
    {
      id: 2,
      title: 'Water Warrior Week',
      description: 'Drink 8 glasses of water daily for 7 days',
      participants: 892,
      daysLeft: 3,
      progress: 85,
      joined: true,
      prize: '💧 Hydration Master Badge',
    },
    {
      id: 3,
      title: 'Protein Power Month',
      description: 'Meet your protein goal every day this month',
      participants: 634,
      daysLeft: 18,
      progress: 0,
      joined: false,
      prize: '💪 Protein Champion Title',
    },
    {
      id: 4,
      title: 'Mindful Eating Challenge',
      description: 'Practice mindful eating for 14 days',
      participants: 445,
      daysLeft: 8,
      progress: 0,
      joined: false,
      prize: '🧘‍♀️ Mindfulness Badge',
    },
  ];

  const leaderboards = [
    {
      id: 1,
      name: 'Weekly Steps',
      users: [
        { rank: 1, name: 'Emma S.', avatar: '🏃‍♀️', value: '87,432 steps', isUser: false },
        { rank: 2, name: 'You', avatar: '👤', value: '76,891 steps', isUser: true },
        { rank: 3, name: 'David M.', avatar: '🚶‍♂️', value: '72,156 steps', isUser: false },
        { rank: 4, name: 'Lisa K.', avatar: '🏃‍♀️', value: '68,943 steps', isUser: false },
        { rank: 5, name: 'Tom R.', avatar: '🚶‍♂️', value: '65,234 steps', isUser: false },
      ],
    },
    {
      id: 2,
      name: 'Workout Streak',
      users: [
        { rank: 1, name: 'Carlos J.', avatar: '💪', value: '28 days', isUser: false },
        { rank: 2, name: 'Maria L.', avatar: '🏋️‍♀️', value: '25 days', isUser: false },
        { rank: 3, name: 'You', avatar: '👤', value: '12 days', isUser: true },
        { rank: 4, name: 'John D.', avatar: '🏃‍♂️', value: '11 days', isUser: false },
        { rank: 5, name: 'Amy W.', avatar: '🧘‍♀️', value: '9 days', isUser: false },
      ],
    },
  ];

  const categories = ['All', 'Recipes', 'Tips', 'Motivation', 'Questions'];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredPosts = selectedCategory === 'All' 
    ? forumPosts 
    : forumPosts.filter(post => post.category === selectedCategory);

  const renderForums = () => (
    <div className="forums-content">
      {/* Categories */}
      <div className="categories">
        {categories.map((category) => (
          <button
            key={category}
            className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Posts */}
      <div className="posts-list">
        {filteredPosts.map((post) => (
          <div key={post.id} className="post-item">
            <div className="post-header">
              <div className="author-info">
                <span className="author-avatar">{post.avatar}</span>
                <div>
                  <h4 className="author-name">{post.author}</h4>
                  <span className="post-time">
                    <Clock size={12} />
                    {post.timeAgo}
                  </span>
                </div>
              </div>
              <span className="post-category">{post.category}</span>
            </div>
            <h3 className="post-title">{post.title}</h3>
            <p className="post-preview">{post.preview}</p>
            <div className="post-stats">
              <span className="stat">
                <MessageCircle size={14} />
                {post.replies} replies
              </span>
              <span className="stat">
                <Heart size={14} />
                {post.likes} likes
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderChallenges = () => (
    <div className="challenges-content">
      <div className="challenges-list">
        {challenges.map((challenge) => (
          <div key={challenge.id} className="challenge-item">
            <div className="challenge-header">
              <h3 className="challenge-title">{challenge.title}</h3>
              <span className="participants-count">
                <Users size={14} />
                {challenge.participants.toLocaleString()}
              </span>
            </div>
            <p className="challenge-description">{challenge.description}</p>
            <div className="challenge-prize">
              <span>🎁 {challenge.prize}</span>
            </div>
            {challenge.joined && (
              <div className="challenge-progress">
                <div className="progress-info">
                  <span>Progress: {challenge.progress}%</span>
                  <span>{challenge.daysLeft} days left</span>
                </div>
                <div className="progress-bar">
                  <div 
                    className="progress-fill"
                    style={{ width: `${challenge.progress}%` }}
                  />
                </div>
              </div>
            )}
            <div className="challenge-actions">
              {challenge.joined ? (
                <button className="btn-outline challenge-btn">
                  View Progress
                </button>
              ) : (
                <button className="btn-primary challenge-btn">
                  <Plus size={16} />
                  Join Challenge
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderLeaderboards = () => (
    <div className="leaderboards-content">
      {leaderboards.map((leaderboard) => (
        <div key={leaderboard.id} className="leaderboard-card card">
          <h3 className="leaderboard-title">{leaderboard.name}</h3>
          <div className="leaderboard-list">
            {leaderboard.users.map((user) => (
              <div 
                key={user.rank} 
                className={`leaderboard-item ${user.isUser ? 'current-user' : ''}`}
              >
                <div className="rank-badge">
                  {user.rank === 1 && '🥇'}
                  {user.rank === 2 && '🥈'}
                  {user.rank === 3 && '🥉'}
                  {user.rank > 3 && user.rank}
                </div>
                <div className="user-info">
                  <span className="user-avatar">{user.avatar}</span>
                  <span className="user-name">{user.name}</span>
                </div>
                <span className="user-value">{user.value}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="screen">
      <div className="container">
        {/* Header */}
        <div className="screen-header">
          <button className="back-button" onClick={() => navigate('/home')}>
            <ArrowLeft size={24} />
          </button>
          <h1 className="screen-title">Community</h1>
          <button className="search-button">
            <Search size={20} />
          </button>
        </div>

        {/* Tabs */}
        <div className="community-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`community-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id as any)}
            >
              <tab.icon size={20} />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="community-content">
          {activeTab === 'forums' && renderForums()}
          {activeTab === 'challenges' && renderChallenges()}
          {activeTab === 'leaderboards' && renderLeaderboards()}
        </div>
      </div>
    </div>
  );
};

export default CommunityScreen;

