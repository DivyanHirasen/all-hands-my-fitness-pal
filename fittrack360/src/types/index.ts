// FitTrack360 Type Definitions

export interface User {
  id: string;
  name: string;
  email: string;
  age: number;
  height: number; // in cm
  weight: number; // in kg
  gender: 'male' | 'female' | 'other';
  activityLevel: 'sedentary' | 'lightly_active' | 'active' | 'very_active';
  goals: Goal[];
  dietaryPreferences: string[];
  profileImage?: string;
  createdAt: Date;
}

export interface Goal {
  id: string;
  type: 'lose_weight' | 'gain_muscle' | 'maintain';
  targetWeight?: number;
  targetCalories: number;
  targetProtein: number;
  targetCarbs: number;
  targetFat: number;
  targetWater: number; // in ml
  targetSteps: number;
}

export interface Food {
  id: string;
  name: string;
  brand?: string;
  barcode?: string;
  calories: number; // per 100g
  protein: number; // per 100g
  carbs: number; // per 100g
  fat: number; // per 100g
  fiber?: number; // per 100g
  sugar?: number; // per 100g
  sodium?: number; // per 100g
  servingSize: number; // in grams
  servingUnit: string;
}

export interface FoodEntry {
  id: string;
  userId: string;
  foodId: string;
  food: Food;
  quantity: number; // in grams
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  date: Date;
  calories: number; // calculated
  protein: number; // calculated
  carbs: number; // calculated
  fat: number; // calculated
}

export interface Exercise {
  id: string;
  name: string;
  category: 'cardio' | 'strength' | 'yoga' | 'sports' | 'other';
  caloriesPerMinute: number; // average for 70kg person
  description?: string;
}

export interface ExerciseEntry {
  id: string;
  userId: string;
  exerciseId: string;
  exercise: Exercise;
  duration: number; // in minutes
  intensity: 'low' | 'moderate' | 'high';
  caloriesBurned: number; // calculated
  date: Date;
  notes?: string;
}

export interface WaterEntry {
  id: string;
  userId: string;
  amount: number; // in ml
  date: Date;
}

export interface WeightEntry {
  id: string;
  userId: string;
  weight: number; // in kg
  date: Date;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  type: 'streak' | 'milestone' | 'challenge';
  requirement: number;
  unlockedAt?: Date;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  type: 'steps' | 'calories' | 'water' | 'streak';
  target: number;
  duration: number; // in days
  participants: number;
  startDate: Date;
  endDate: Date;
  isActive: boolean;
}

export interface CommunityPost {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  title: string;
  content: string;
  category: 'tips' | 'recipes' | 'motivation' | 'questions';
  likes: number;
  comments: number;
  createdAt: Date;
}

export interface DailyStats {
  date: Date;
  caloriesConsumed: number;
  caloriesTarget: number;
  caloriesBurned: number;
  proteinConsumed: number;
  proteinTarget: number;
  carbsConsumed: number;
  carbsTarget: number;
  fatConsumed: number;
  fatTarget: number;
  waterConsumed: number;
  waterTarget: number;
  steps: number;
  stepsTarget: number;
  workouts: number;
}

export interface ProgressData {
  weight: WeightEntry[];
  calories: { date: Date; consumed: number; target: number }[];
  macros: { date: Date; protein: number; carbs: number; fat: number }[];
  exercise: { date: Date; duration: number; calories: number }[];
}

export interface OnboardingData {
  personalInfo: {
    age: number;
    height: number;
    weight: number;
    gender: 'male' | 'female' | 'other';
  };
  activityLevel: 'sedentary' | 'lightly_active' | 'active' | 'very_active';
  goals: 'lose_weight' | 'gain_muscle' | 'maintain';
  dietaryPreferences: string[];
}

export interface AppState {
  user: User | null;
  isAuthenticated: boolean;
  currentDate: Date;
  dailyStats: DailyStats | null;
  isLoading: boolean;
  error: string | null;
}