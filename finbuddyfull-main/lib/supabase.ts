import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

// Database types
export type Profile = {
  id: string;
  name: string | null;
  email: string;
  avatar_url: string | null;
  financial_goal: string | null;
  risk_tolerance: 'low' | 'medium' | 'high' | null;
  monthly_investment_budget: number | null;
  created_at: string;
  updated_at: string;
};

export type UserPreferences = {
  id: string;
  user_id: string;
  dark_mode: boolean;
  notifications_enabled: boolean;
  language: string;
  created_at: string;
  updated_at: string;
};

export type Lesson = {
  id: string;
  title: string;
  description: string | null;
  icon: string | null;
  content: any;
  difficulty: 'beginner' | 'intermediate' | 'advanced' | null;
  duration_minutes: number | null;
  order_index: number | null;
  is_locked: boolean;
  created_at: string;
};

export type UserLessonProgress = {
  id: string;
  user_id: string;
  lesson_id: string;
  completed: boolean;
  progress_percentage: number;
  time_spent_minutes: number;
  completed_at: string | null;
  created_at: string;
  updated_at: string;
};

export type ChatMessage = {
  id: string;
  user_id: string;
  message: string;
  is_user: boolean;
  metadata: any;
  created_at: string;
};

export type Insight = {
  id: string;
  title: string;
  description: string;
  icon: string | null;
  category: string | null;
  priority: number;
  is_active: boolean;
  created_at: string;
};

export type UserInvestment = {
  id: string;
  user_id: string;
  investment_type: 'stock' | 'mutual_fund' | 'etf' | 'crypto' | 'other';
  name: string;
  symbol: string | null;
  quantity: number | null;
  purchase_price: number | null;
  current_price: number | null;
  purchase_date: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
};

export type UserAchievement = {
  id: string;
  user_id: string;
  achievement_type: string;
  title: string;
  description: string | null;
  icon: string | null;
  earned_at: string;
};

export type LearningStreak = {
  id: string;
  user_id: string;
  streak_count: number;
  last_activity_date: string | null;
  longest_streak: number;
  created_at: string;
  updated_at: string;
};
