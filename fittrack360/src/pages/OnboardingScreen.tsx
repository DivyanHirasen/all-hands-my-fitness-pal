import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, OnboardingData } from '../types';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';
import './OnboardingScreen.css';

interface OnboardingScreenProps {
  onComplete: (user: User) => void;
}

const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ onComplete }) => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [onboardingData, setOnboardingData] = useState<OnboardingData>({
    personalInfo: {
      age: 25,
      height: 170,
      weight: 70,
      gender: 'other',
    },
    activityLevel: 'active',
    goals: 'maintain',
    dietaryPreferences: [],
  });

  const totalSteps = 5;

  const steps = [
    {
      title: 'Personal Information',
      subtitle: 'Tell us about yourself',
    },
    {
      title: 'Activity Level',
      subtitle: 'How active are you?',
    },
    {
      title: 'Your Goals',
      subtitle: 'What do you want to achieve?',
    },
    {
      title: 'Dietary Preferences',
      subtitle: 'Any dietary restrictions?',
    },
    {
      title: 'Welcome!',
      subtitle: "Let's start your fitness journey",
    },
  ];

  const activityLevels = [
    { value: 'sedentary', label: 'Sedentary', description: 'Little to no exercise' },
    { value: 'lightly_active', label: 'Lightly Active', description: 'Light exercise 1-3 days/week' },
    { value: 'active', label: 'Active', description: 'Moderate exercise 3-5 days/week' },
    { value: 'very_active', label: 'Very Active', description: 'Hard exercise 6-7 days/week' },
  ];

  const goalOptions = [
    { value: 'lose_weight', label: 'Lose Weight', description: 'Create a calorie deficit' },
    { value: 'gain_muscle', label: 'Gain Muscle', description: 'Build lean muscle mass' },
    { value: 'maintain', label: 'Maintain', description: 'Stay healthy and fit' },
  ];

  const dietaryOptions = [
    'Vegetarian',
    'Vegan',
    'Keto',
    'Paleo',
    'Gluten-Free',
    'Dairy-Free',
    'Low-Carb',
    'Mediterranean',
  ];

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleComplete();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSkip = () => {
    navigate('/welcome');
  };

  const handleComplete = () => {
    // Calculate target calories based on user data
    const bmr = calculateBMR(onboardingData.personalInfo);
    const targetCalories = Math.round(bmr * getActivityMultiplier(onboardingData.activityLevel));
    
    const user: User = {
      id: Date.now().toString(),
      name: 'New User',
      email: 'user@fittrack360.com',
      age: onboardingData.personalInfo.age,
      height: onboardingData.personalInfo.height,
      weight: onboardingData.personalInfo.weight,
      gender: onboardingData.personalInfo.gender,
      activityLevel: onboardingData.activityLevel,
      goals: [{
        id: '1',
        type: onboardingData.goals,
        targetCalories,
        targetProtein: Math.round(onboardingData.personalInfo.weight * 1.6),
        targetCarbs: Math.round(targetCalories * 0.5 / 4),
        targetFat: Math.round(targetCalories * 0.25 / 9),
        targetWater: 2000,
        targetSteps: 10000,
      }],
      dietaryPreferences: onboardingData.dietaryPreferences,
      createdAt: new Date(),
    };

    onComplete(user);
  };

  const calculateBMR = (personalInfo: OnboardingData['personalInfo']) => {
    const { age, height, weight, gender } = personalInfo;
    
    if (gender === 'male') {
      return 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age);
    } else {
      return 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age);
    }
  };

  const getActivityMultiplier = (activityLevel: string) => {
    switch (activityLevel) {
      case 'sedentary': return 1.2;
      case 'lightly_active': return 1.375;
      case 'active': return 1.55;
      case 'very_active': return 1.725;
      default: return 1.55;
    }
  };

  const updatePersonalInfo = (field: string, value: any) => {
    setOnboardingData(prev => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        [field]: value,
      },
    }));
  };

  const toggleDietaryPreference = (preference: string) => {
    setOnboardingData(prev => ({
      ...prev,
      dietaryPreferences: prev.dietaryPreferences.includes(preference)
        ? prev.dietaryPreferences.filter(p => p !== preference)
        : [...prev.dietaryPreferences, preference],
    }));
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="step-content">
            <div className="form-group">
              <label className="form-label">Age</label>
              <input
                type="number"
                className="form-input"
                value={onboardingData.personalInfo.age}
                onChange={(e) => updatePersonalInfo('age', parseInt(e.target.value))}
                min="13"
                max="120"
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Height (cm)</label>
              <input
                type="number"
                className="form-input"
                value={onboardingData.personalInfo.height}
                onChange={(e) => updatePersonalInfo('height', parseInt(e.target.value))}
                min="100"
                max="250"
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Weight (kg)</label>
              <input
                type="number"
                className="form-input"
                value={onboardingData.personalInfo.weight}
                onChange={(e) => updatePersonalInfo('weight', parseInt(e.target.value))}
                min="30"
                max="300"
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Gender</label>
              <div className="radio-group">
                {['male', 'female', 'other'].map((gender) => (
                  <label key={gender} className="radio-option">
                    <input
                      type="radio"
                      name="gender"
                      value={gender}
                      checked={onboardingData.personalInfo.gender === gender}
                      onChange={(e) => updatePersonalInfo('gender', e.target.value)}
                    />
                    <span className="radio-label">
                      {gender.charAt(0).toUpperCase() + gender.slice(1)}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        );

      case 1:
        return (
          <div className="step-content">
            <div className="option-grid">
              {activityLevels.map((level) => (
                <button
                  key={level.value}
                  className={`option-card ${onboardingData.activityLevel === level.value ? 'selected' : ''}`}
                  onClick={() => setOnboardingData(prev => ({ ...prev, activityLevel: level.value as any }))}
                >
                  <h3>{level.label}</h3>
                  <p>{level.description}</p>
                  {onboardingData.activityLevel === level.value && (
                    <Check className="check-icon" size={20} />
                  )}
                </button>
              ))}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="step-content">
            <div className="option-grid">
              {goalOptions.map((goal) => (
                <button
                  key={goal.value}
                  className={`option-card ${onboardingData.goals === goal.value ? 'selected' : ''}`}
                  onClick={() => setOnboardingData(prev => ({ ...prev, goals: goal.value as any }))}
                >
                  <h3>{goal.label}</h3>
                  <p>{goal.description}</p>
                  {onboardingData.goals === goal.value && (
                    <Check className="check-icon" size={20} />
                  )}
                </button>
              ))}
            </div>
          </div>
        );

      case 3:
        return (
          <div className="step-content">
            <div className="checkbox-grid">
              {dietaryOptions.map((preference) => (
                <label key={preference} className="checkbox-option">
                  <input
                    type="checkbox"
                    checked={onboardingData.dietaryPreferences.includes(preference)}
                    onChange={() => toggleDietaryPreference(preference)}
                  />
                  <span className="checkbox-label">{preference}</span>
                  {onboardingData.dietaryPreferences.includes(preference) && (
                    <Check className="check-icon" size={16} />
                  )}
                </label>
              ))}
            </div>
          </div>
        );

      case 4:
        return (
          <div className="step-content welcome-step">
            <div className="welcome-icon">
              <Check size={48} />
            </div>
            <h2>You're all set!</h2>
            <p>
              Based on your information, we've calculated your daily targets:
            </p>
            <div className="targets-preview">
              <div className="target-item">
                <span className="target-label">Calories:</span>
                <span className="target-value">
                  {Math.round(calculateBMR(onboardingData.personalInfo) * getActivityMultiplier(onboardingData.activityLevel))}
                </span>
              </div>
              <div className="target-item">
                <span className="target-label">Protein:</span>
                <span className="target-value">{Math.round(onboardingData.personalInfo.weight * 1.6)}g</span>
              </div>
              <div className="target-item">
                <span className="target-label">Water:</span>
                <span className="target-value">2000ml</span>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="onboarding-screen">
      <div className="onboarding-container">
        {/* Header */}
        <div className="onboarding-header">
          <button className="back-button" onClick={handlePrevious} disabled={currentStep === 0}>
            <ChevronLeft size={24} />
          </button>
          <div className="step-info">
            <span className="step-counter">{currentStep + 1} of {totalSteps}</span>
          </div>
          <button className="skip-button" onClick={handleSkip}>
            Skip
          </button>
        </div>

        {/* Progress Indicator */}
        <div className="progress-indicator">
          {Array.from({ length: totalSteps }, (_, index) => (
            <div
              key={index}
              className={`progress-dot ${index <= currentStep ? 'active' : ''}`}
            />
          ))}
        </div>

        {/* Step Content */}
        <div className="step-container">
          <div className="step-header">
            <h1 className="step-title">{steps[currentStep].title}</h1>
            <p className="step-subtitle">{steps[currentStep].subtitle}</p>
          </div>

          {renderStepContent()}
        </div>

        {/* Navigation */}
        <div className="onboarding-navigation">
          <button
            className="btn-primary next-button"
            onClick={handleNext}
          >
            {currentStep === totalSteps - 1 ? 'Finish' : 'Next'}
            {currentStep < totalSteps - 1 && <ChevronRight size={20} />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default OnboardingScreen;