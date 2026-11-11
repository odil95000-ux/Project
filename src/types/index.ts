export interface StudentProfile {
  id: string;
  user_id: string;
  full_name: string | null;
  avatar_url: string | null;
  current_sat_score: number;
  target_sat_score: number;
  current_ielts_band: number;
  target_ielts_band: number;
  study_streak_days: number;
  last_study_date: string | null;
  completed_exercises: number;
  total_study_minutes: number;
  created_at: string;
  updated_at: string;
}

export interface UserPreferences {
  id: string;
  user_id: string;
  exam_date: string | null;
  available_study_hours: number;
  notification_enabled: boolean;
  preferred_topics: string[];
  created_at: string;
  updated_at: string;
}

export interface SatQuestion {
  id: string;
  section: 'math' | 'reading_writing';
  domain: string;
  skill: string | null;
  difficulty: 'easy' | 'medium' | 'hard';
  question_type: 'multiple_choice' | 'student_response';
  question_text: string;
  choices: string[] | null;
  correct_answer: string;
  explanation: string | null;
  created_at: string;
}

export interface SatAttempt {
  id: string;
  user_id: string;
  question_id: string;
  user_answer: string | null;
  is_correct: boolean | null;
  time_spent_seconds: number | null;
  marked_for_review: boolean;
  attempt_session: string | null;
  created_at: string;
}

export interface IeltsExercise {
  id: string;
  module: 'reading' | 'listening' | 'writing' | 'speaking';
  task_type: string | null;
  difficulty: 'easy' | 'medium' | 'hard';
  title: string;
  content: Record<string, unknown>;
  transcript: string | null;
  created_at: string;
}

export interface StudyPlan {
  id: string;
  user_id: string;
  title: string;
  tasks: StudyTask[];
  target_exam_date: string | null;
  target_score: number | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface StudyTask {
  id: string;
  title: string;
  subject: string;
  topic: string;
  duration_minutes: number;
  completed: boolean;
  day: string;
}

export interface ProgressRecord {
  id: string;
  user_id: string;
  subject: string;
  topic: string;
  total_questions: number;
  correct_answers: number;
  mastery_level: number;
  last_practiced_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface Subscription {
  id: string;
  user_id: string;
  plan: 'free' | 'premium';
  status: 'active' | 'canceled' | 'expired';
  stripe_customer_id: string | null;
  stripe_subscription_id: string | null;
  current_period_end: string | null;
  created_at: string;
  updated_at: string;
}

export interface Review {
  id: string;
  user_id: string;
  rating: number;
  title: string | null;
  content: string;
  category: 'SAT' | 'IELTS' | 'AI Tutor' | null;
  is_approved: boolean;
  created_at: string;
  updated_at: string;
}

export type AuthUser = {
  id: string;
  email: string;
} | null;
