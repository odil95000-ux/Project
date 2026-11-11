/*
# SCORELY Core Schema — Phase 1

## Overview
Creates the foundational database tables for the SCORELY EdTech platform:
student profiles, user preferences, SAT questions, SAT attempts, IELTS
exercises/submissions, study plans, progress records, and subscription records.

## New Tables
1. **student_profiles** — Extended profile info for each student (current/target scores, study streak)
2. **user_preferences** — Per-user settings (notification prefs, study hours, exam date)
3. **sat_questions** — Original SAT practice questions (math + reading/writing)
4. **sat_attempts** — Student attempts at SAT questions (answers, correctness, timing)
5. **ielts_exercises** — Original IELTS practice exercises (reading, listening, writing, speaking)
6. **ielts_submissions** — Student submissions for IELTS exercises
7. **study_plans** — Personalized study plans with daily/weekly tasks
8. **progress_records** — Aggregated progress tracking per topic
9. **subscriptions** — Subscription tier records (free / premium)

## Security
- RLS enabled on ALL tables.
- Owner columns default to `auth.uid()` so inserts work without passing user_id.
- All policies scoped to `authenticated` users who own the rows.
- Grants limited to `authenticated` role (app requires sign-in).
- `service_role` granted on all tables for edge function access.

## Important Notes
1. SAT questions are original content — never copies of College Board questions.
2. `sat_questions` are publicly readable (auth not required to browse the question bank)
   but only admin-managed; students get full CRUD on their own attempts.
3. All student-data tables are owner-scoped via `auth.uid() = user_id`.
*/

-- ============================================================
-- 1. student_profiles
-- ============================================================
CREATE TABLE IF NOT EXISTS student_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text,
  avatar_url text,
  current_sat_score integer DEFAULT 1050,
  target_sat_score integer DEFAULT 1500,
  current_ielts_band numeric(2,1) DEFAULT 6.0,
  target_ielts_band numeric(2,1) DEFAULT 7.5,
  study_streak_days integer DEFAULT 0,
  last_study_date date,
  completed_exercises integer DEFAULT 0,
  total_study_minutes integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(user_id)
);

ALTER TABLE student_profiles ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON student_profiles TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON student_profiles TO service_role;

DROP POLICY IF EXISTS "select_own_profile" ON student_profiles;
CREATE POLICY "select_own_profile" ON student_profiles FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_profile" ON student_profiles;
CREATE POLICY "insert_own_profile" ON student_profiles FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_profile" ON student_profiles;
CREATE POLICY "update_own_profile" ON student_profiles FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_profile" ON student_profiles;
CREATE POLICY "delete_own_profile" ON student_profiles FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- ============================================================
-- 2. user_preferences
-- ============================================================
CREATE TABLE IF NOT EXISTS user_preferences (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  exam_date date,
  available_study_hours integer DEFAULT 10,
  notification_enabled boolean DEFAULT true,
  preferred_topics text[] DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(user_id)
);

ALTER TABLE user_preferences ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON user_preferences TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON user_preferences TO service_role;

DROP POLICY IF EXISTS "select_own_prefs" ON user_preferences;
CREATE POLICY "select_own_prefs" ON user_preferences FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_prefs" ON user_preferences;
CREATE POLICY "insert_own_prefs" ON user_preferences FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_prefs" ON user_preferences;
CREATE POLICY "update_own_prefs" ON user_preferences FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_prefs" ON user_preferences;
CREATE POLICY "delete_own_prefs" ON user_preferences FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- ============================================================
-- 3. sat_questions — original practice content
-- ============================================================
CREATE TABLE IF NOT EXISTS sat_questions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  section text NOT NULL CHECK (section IN ('math', 'reading_writing')),
  domain text NOT NULL,
  skill text,
  difficulty text NOT NULL CHECK (difficulty IN ('easy', 'medium', 'hard')),
  question_type text NOT NULL CHECK (question_type IN ('multiple_choice', 'student_response')),
  question_text text NOT NULL,
  choices jsonb,
  correct_answer text NOT NULL,
  explanation text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE sat_questions ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON sat_questions TO authenticated;
GRANT SELECT ON sat_questions TO anon;
GRANT ALL ON sat_questions TO service_role;

DROP POLICY IF EXISTS "read_sat_questions" ON sat_questions;
CREATE POLICY "read_sat_questions" ON sat_questions FOR SELECT
  TO anon, authenticated USING (true);

CREATE INDEX IF NOT EXISTS idx_sat_questions_section_domain ON sat_questions(section, domain);
CREATE INDEX IF NOT EXISTS idx_sat_questions_difficulty ON sat_questions(difficulty);

-- ============================================================
-- 4. sat_attempts — student answers to SAT questions
-- ============================================================
CREATE TABLE IF NOT EXISTS sat_attempts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  question_id uuid NOT NULL REFERENCES sat_questions(id) ON DELETE CASCADE,
  user_answer text,
  is_correct boolean,
  time_spent_seconds integer,
  marked_for_review boolean DEFAULT false,
  attempt_session text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE sat_attempts ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON sat_attempts TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON sat_attempts TO service_role;

DROP POLICY IF EXISTS "select_own_attempts" ON sat_attempts;
CREATE POLICY "select_own_attempts" ON sat_attempts FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_attempts" ON sat_attempts;
CREATE POLICY "insert_own_attempts" ON sat_attempts FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_attempts" ON sat_attempts;
CREATE POLICY "update_own_attempts" ON sat_attempts FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_attempts" ON sat_attempts;
CREATE POLICY "delete_own_attempts" ON sat_attempts FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS idx_sat_attempts_user ON sat_attempts(user_id);
CREATE INDEX IF NOT EXISTS idx_sat_attempts_session ON sat_attempts(attempt_session);

-- ============================================================
-- 5. ielts_exercises — original practice content
-- ============================================================
CREATE TABLE IF NOT EXISTS ielts_exercises (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  module text NOT NULL CHECK (module IN ('reading', 'listening', 'writing', 'speaking')),
  task_type text,
  difficulty text NOT NULL CHECK (difficulty IN ('easy', 'medium', 'hard')),
  title text NOT NULL,
  content jsonb NOT NULL,
  transcript text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE ielts_exercises ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON ielts_exercises TO authenticated;
GRANT SELECT ON ielts_exercises TO anon;
GRANT ALL ON ielts_exercises TO service_role;

DROP POLICY IF EXISTS "read_ielts_exercises" ON ielts_exercises;
CREATE POLICY "read_ielts_exercises" ON ielts_exercises FOR SELECT
  TO anon, authenticated USING (true);

CREATE INDEX IF NOT EXISTS idx_ielts_exercises_module ON ielts_exercises(module);

-- ============================================================
-- 6. ielts_submissions
-- ============================================================
CREATE TABLE IF NOT EXISTS ielts_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  exercise_id uuid NOT NULL REFERENCES ielts_exercises(id) ON DELETE CASCADE,
  submission_content jsonb NOT NULL,
  estimated_band numeric(2,1),
  feedback jsonb,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE ielts_submissions ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON ielts_submissions TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON ielts_submissions TO service_role;

DROP POLICY IF EXISTS "select_own_ielts_subs" ON ielts_submissions;
CREATE POLICY "select_own_ielts_subs" ON ielts_submissions FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_ielts_subs" ON ielts_submissions;
CREATE POLICY "insert_own_ielts_subs" ON ielts_submissions FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_ielts_subs" ON ielts_submissions;
CREATE POLICY "update_own_ielts_subs" ON ielts_submissions FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_ielts_subs" ON ielts_submissions;
CREATE POLICY "delete_own_ielts_subs" ON ielts_submissions FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- ============================================================
-- 7. study_plans
-- ============================================================
CREATE TABLE IF NOT EXISTS study_plans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL,
  tasks jsonb NOT NULL DEFAULT '[]',
  target_exam_date date,
  target_score integer,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE study_plans ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON study_plans TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON study_plans TO service_role;

DROP POLICY IF EXISTS "select_own_plans" ON study_plans;
CREATE POLICY "select_own_plans" ON study_plans FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_plans" ON study_plans;
CREATE POLICY "insert_own_plans" ON study_plans FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_plans" ON study_plans;
CREATE POLICY "update_own_plans" ON study_plans FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_plans" ON study_plans;
CREATE POLICY "delete_own_plans" ON study_plans FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- ============================================================
-- 8. progress_records
-- ============================================================
CREATE TABLE IF NOT EXISTS progress_records (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  subject text NOT NULL,
  topic text NOT NULL,
  total_questions integer DEFAULT 0,
  correct_answers integer DEFAULT 0,
  mastery_level integer DEFAULT 0,
  last_practiced_at timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(user_id, subject, topic)
);

ALTER TABLE progress_records ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON progress_records TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON progress_records TO service_role;

DROP POLICY IF EXISTS "select_own_progress" ON progress_records;
CREATE POLICY "select_own_progress" ON progress_records FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_progress" ON progress_records;
CREATE POLICY "insert_own_progress" ON progress_records FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_progress" ON progress_records;
CREATE POLICY "update_own_progress" ON progress_records FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_progress" ON progress_records;
CREATE POLICY "delete_own_progress" ON progress_records FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- ============================================================
-- 9. subscriptions
-- ============================================================
CREATE TABLE IF NOT EXISTS subscriptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  plan text NOT NULL DEFAULT 'free' CHECK (plan IN ('free', 'premium')),
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'canceled', 'expired')),
  stripe_customer_id text,
  stripe_subscription_id text,
  current_period_end timestamptz,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(user_id)
);

ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON subscriptions TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON subscriptions TO service_role;

DROP POLICY IF EXISTS "select_own_subscription" ON subscriptions;
CREATE POLICY "select_own_subscription" ON subscriptions FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

-- Only service_role can insert/update subscriptions (via Stripe webhook edge function)
-- Students can only read their own subscription status

-- ============================================================
-- updated_at trigger function
-- ============================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS trigger AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

DROP TRIGGER IF EXISTS update_student_profiles_updated_at ON student_profiles;
CREATE TRIGGER update_student_profiles_updated_at BEFORE UPDATE ON student_profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_user_preferences_updated_at ON user_preferences;
CREATE TRIGGER update_user_preferences_updated_at BEFORE UPDATE ON user_preferences FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_study_plans_updated_at ON study_plans;
CREATE TRIGGER update_study_plans_updated_at BEFORE UPDATE ON study_plans FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_progress_records_updated_at ON progress_records;
CREATE TRIGGER update_progress_records_updated_at BEFORE UPDATE ON progress_records FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_subscriptions_updated_at ON subscriptions;
CREATE TRIGGER update_subscriptions_updated_at BEFORE UPDATE ON subscriptions FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
