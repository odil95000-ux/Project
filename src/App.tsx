import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '@/context/AuthContext';
import Layout from '@/components/layout/Layout';
import ProtectedRoute from '@/components/layout/ProtectedRoute';
import LandingPage from '@/pages/LandingPage';
import LoginPage from '@/pages/LoginPage';
import SignUpPage from '@/pages/SignUpPage';
import DashboardPage from '@/pages/DashboardPage';
import SatMathPage from '@/pages/SatMathPage';
import PricingPage from '@/pages/PricingPage';
import ReviewsPage from '@/pages/ReviewsPage';
import ComingSoonPage from '@/pages/ComingSoonPage';
import { BookOpen, Brain, GraduationCap } from 'lucide-react';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignUpPage />} />

          <Route
            path="/"
            element={
              <Layout>
                <LandingPage />
              </Layout>
            }
          />

          <Route
            path="/sat"
            element={
              <Layout>
                <SatMathPage />
              </Layout>
            }
          />

          <Route
            path="/ielts"
            element={
              <Layout>
                <ComingSoonPage
                  title="IELTS Preparation"
                  description="Interactive modules for Reading, Listening, Writing, and Speaking with AI-powered feedback, recording interfaces, and unofficial band score estimates."
                  features={[
                    'Reading module with original passages and questions',
                    'Listening module with audio player and transcripts',
                    'Writing Tasks 1 & 2 with AI-powered feedback based on IELTS criteria',
                    'Speaking Parts 1, 2, & 3 with recording interface',
                    'Unofficial estimated band scores',
                    'Feedback on fluency, vocabulary, grammar, and pronunciation',
                  ]}
                  badge="Phase 2 — Coming Soon"
                  icon={BookOpen}
                />
              </Layout>
            }
          />

          <Route
            path="/ai-tutor"
            element={
              <Layout>
                <ComingSoonPage
                  title="AI Tutor"
                  description="An AI-powered learning assistant that helps you solve SAT Math problems step by step, understand English grammar, improve IELTS Writing, practice Speaking, learn vocabulary, and understand your mistakes."
                  features={[
                    'Step-by-step SAT Math problem solving',
                    'English grammar explanations',
                    'IELTS Writing improvement guidance',
                    'IELTS Speaking practice',
                    'Vocabulary learning',
                    'Additional exercise generation',
                    'Mistake analysis and feedback',
                    'Secure server-side AI API integration',
                  ]}
                  badge="Phase 3 — Coming Soon"
                  icon={Brain}
                />
              </Layout>
            }
          />

          <Route
            path="/universities"
            element={
              <Layout>
                <ComingSoonPage
                  title="University Admissions"
                  description="Explore universities worldwide with search, country and major filters, admission requirements, SAT and IELTS requirements, tuition fees, scholarships, financial aid, and application deadlines."
                  features={[
                    'University search with filters',
                    'Country and major filters',
                    'Admission requirements',
                    'SAT and IELTS requirements',
                    'Tuition fees and scholarships',
                    'Financial aid information',
                    'Application deadlines',
                    'Application checklist',
                    'Verified vs. unverified information clearly distinguished',
                  ]}
                  badge="Phase 4 — Coming Soon"
                  icon={GraduationCap}
                />
              </Layout>
            }
          />

          <Route
            path="/pricing"
            element={
              <Layout>
                <PricingPage />
              </Layout>
            }
          />

          <Route
            path="/reviews"
            element={
              <Layout>
                <ReviewsPage />
              </Layout>
            }
          />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Layout>
                  <DashboardPage />
                </Layout>
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
