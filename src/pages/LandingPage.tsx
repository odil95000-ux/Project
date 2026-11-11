import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Brain, Target, TrendingUp, Clock, BookOpen, Globe,
  CheckCircle2, ArrowRight, Zap, Award,
  ChevronDown, GraduationCap, BarChart3, Sparkles
} from 'lucide-react';
import Badge from '@/components/ui/Badge';
import ReviewsSection from '@/components/reviews/ReviewsSection';

const features = [
  {
    icon: Brain,
    title: 'AI-Powered Tutor',
    description: 'Get step-by-step guidance on SAT Math, English grammar, IELTS Writing, and more with our intelligent assistant.',
    color: 'from-electric-500 to-electric-600',
  },
  {
    icon: Target,
    title: 'Personalized Study Plans',
    description: 'We build a custom study schedule based on your current scores, target scores, exam date, and weak topics.',
    color: 'from-violet-500 to-violet-600',
  },
  {
    icon: TrendingUp,
    title: 'Performance Analytics',
    description: 'Track your progress with detailed analytics that identify strengths and pinpoint areas for improvement.',
    color: 'from-electric-500 to-violet-500',
  },
  {
    icon: BookOpen,
    title: 'Original Practice Questions',
    description: 'Practice with hundreds of original SAT and IELTS questions across all topics and difficulty levels.',
    color: 'from-violet-500 to-electric-500',
  },
  {
    icon: Globe,
    title: 'University Exploration',
    description: 'Discover universities worldwide with admission requirements, SAT/IELTS scores, tuition, and scholarships.',
    color: 'from-electric-500 to-electric-600',
  },
  {
    icon: Clock,
    title: 'Timed Practice Tests',
    description: 'Simulate real exam conditions with full-length practice tests, question navigation, and mark-for-review.',
    color: 'from-violet-500 to-violet-600',
  },
];

const faqs = [
  {
    question: 'Are the practice questions real SAT or IELTS questions?',
    answer: 'No. All practice questions on SCORELY are 100% original, written by our team. We never reproduce copyrighted College Board or IELTS test content. Our questions are designed to cover the same skills and topics tested on the real exams.',
  },
  {
    question: 'Are the estimated scores official?',
    answer: 'No. Score estimates and IELTS band estimates provided by SCORELY are unofficial estimates for practice purposes only. They are not official SAT or IELTS results and should not be used as a guarantee of your actual test performance.',
  },
  {
    question: 'Is there a free plan?',
    answer: 'Yes! Our Free plan includes limited SAT and IELTS practice, a basic dashboard, a basic study planner, limited AI Tutor access, and university exploration — all at no cost. You can upgrade to Premium anytime for expanded features.',
  },
  {
    question: 'What is the launch promotional price?',
    answer: 'Our Premium plan is normally $9.90/month, but during our special launch period it is available for just $7.70/month. This promotional price is the actual price you pay.',
  },
  {
    question: 'Does SCORELY work on mobile devices?',
    answer: 'Yes. SCORELY is fully responsive and works on Android smartphones, iPhones, tablets, and desktop computers. On supported devices, you can also install SCORELY as a Progressive Web App (PWA) for quick access.',
  },
  {
    question: 'Can I access SCORELY from anywhere in the world?',
    answer: 'Yes. SCORELY is an international platform designed for students worldwide. As long as you have an internet connection, you can access all features from any country.',
  },
];

export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-navy-700 pt-28 lg:pt-36 pb-20 lg:pb-32">
        <div className="absolute inset-0 grid-pattern opacity-40" />
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-electric-500/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-violet-500/20 rounded-full blur-3xl animate-pulse-slow" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left animate-fade-in-up">
              <Badge variant="info" className="mb-6 bg-electric-500/20 text-electric-200 border border-electric-400/30">
                <Sparkles className="w-3.5 h-3.5" />
                AI-Powered EdTech Platform
              </Badge>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white leading-[1.1] tracking-tight">
                Your Future Starts With a{' '}
                <span className="gradient-text">Higher Score.</span>
              </h1>
              <p className="mt-6 text-lg text-navy-100 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Prepare smarter for the SAT and IELTS with personalized learning, AI-powered assistance, and practical exercises.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link to="/signup" className="btn-primary text-base px-8 py-4">
                  Start Learning Free
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link to="/sat" className="btn-secondary text-base px-8 py-4 bg-white/10 border-white/20 text-white hover:bg-white/20 hover:border-white/40">
                  Explore Courses
                </Link>
              </div>
              <div className="mt-10 flex items-center gap-6 justify-center lg:justify-start">
                <Link to="/signup" className="text-sm text-electric-200 hover:text-white transition-colors">
                  Free to start — no credit card required
                </Link>
              </div>
            </div>

            {/* Hero visual */}
            <div className="relative animate-fade-in-up hidden lg:block" style={{ animationDelay: '0.15s' }}>
              <div className="relative bg-gradient-to-br from-navy-600 to-navy-800 rounded-3xl p-6 shadow-2xl border border-white/10">
                {/* Mock dashboard */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-xs text-navy-200">Welcome back</p>
                    <p className="text-white font-semibold">Your Progress</p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-electric-400 to-violet-500 flex items-center justify-center text-sm font-bold text-white">SK</div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-xs text-navy-200">SAT Score</p>
                      <TrendingUp className="w-3.5 h-3.5 text-electric-400" />
                    </div>
                    <p className="text-2xl font-bold text-white">1,350</p>
                    <p className="text-xs text-green-400 mt-1">+180 pts</p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-xs text-navy-200">IELTS Band</p>
                      <Award className="w-3.5 h-3.5 text-violet-400" />
                    </div>
                    <p className="text-2xl font-bold text-white">7.0</p>
                    <p className="text-xs text-green-400 mt-1">+1.0 band</p>
                  </div>
                </div>

                <div className="bg-white/5 rounded-xl p-4 border border-white/10 mb-4">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-xs text-navy-200">Study Streak</p>
                    <Zap className="w-3.5 h-3.5 text-amber-400" />
                  </div>
                  <div className="flex items-center gap-2">
                    <p className="text-3xl font-bold text-white">23</p>
                    <p className="text-xs text-navy-200">days in a row</p>
                  </div>
                  <div className="mt-3 flex gap-1">
                    {Array.from({ length: 7 }).map((_, i) => (
                      <div key={i} className={`flex-1 h-2 rounded-full ${i < 6 ? 'bg-gradient-to-r from-electric-500 to-violet-500' : 'bg-white/10'}`} />
                    ))}
                  </div>
                </div>

                <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                  <p className="text-xs text-navy-200 mb-3">Today's Study Plan</p>
                  {[
                    { task: 'SAT Math — Algebra', done: true },
                    { task: 'IELTS Reading Practice', done: true },
                    { task: 'Vocabulary Review', done: false },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 py-1.5">
                      <CheckCircle2 className={`w-4 h-4 ${item.done ? 'text-green-400' : 'text-navy-300'}`} />
                      <span className={`text-sm ${item.done ? 'text-navy-300 line-through' : 'text-white'}`}>{item.task}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -top-4 -right-4 bg-white rounded-xl shadow-xl p-3 flex items-center gap-2 animate-pulse-slow">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-green-400 to-electric-500 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs text-navy-400">Score improvement</p>
                  <p className="text-sm font-bold text-navy-700">+23% this month</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* Features Section */}
      <section className="py-20 lg:py-28 bg-light-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="violet" className="mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              Features
            </Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-navy-700">
              Everything you need to{' '}
              <span className="gradient-text">score higher</span>
            </h2>
            <p className="mt-4 text-lg text-navy-400">
              A complete learning platform with AI-powered tools, original content, and personalized guidance.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <div
                key={i}
                className="card card-hover p-6 group"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-display font-bold text-navy-700 mb-2">{feature.title}</h3>
                <p className="text-sm text-navy-400 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="info" className="mb-4">
              <BarChart3 className="w-3.5 h-3.5" />
              How It Works
            </Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-navy-700">
              Start your journey in <span className="gradient-text">3 steps</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Create Your Account', description: 'Sign up for free and set your current scores, target scores, and exam date.', icon: GraduationCap },
              { step: '02', title: 'Get Your Study Plan', description: 'Our system creates a personalized study plan based on your goals and weak topics.', icon: Target },
              { step: '03', title: 'Practice & Improve', description: 'Work through daily tasks, track progress, and watch your scores climb.', icon: TrendingUp },
            ].map((item, i) => (
              <div key={i} className="relative">
                {i < 2 && (
                  <div className="hidden md:block absolute top-12 left-full w-full h-px bg-gradient-to-r from-electric-200 to-transparent -translate-x-1/2" />
                )}
                <div className="card p-8 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-electric-500 to-violet-500 mb-6">
                    <item.icon className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-sm font-display font-bold text-electric-500 mb-2">{item.step}</p>
                  <h3 className="text-xl font-display font-bold text-navy-700 mb-3">{item.title}</h3>
                  <p className="text-sm text-navy-400 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Real Student Reviews */}
      <ReviewsSection />

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-gradient-to-br from-navy-700 to-navy-800 rounded-3xl p-10 lg:p-16 overflow-hidden">
            <div className="absolute inset-0 grid-pattern opacity-30" />
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-electric-500/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-violet-500/20 rounded-full blur-3xl" />
            <div className="relative text-center">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white">
                Ready to start your <span className="gradient-text">journey?</span>
              </h2>
              <p className="mt-4 text-lg text-navy-100 max-w-xl mx-auto">
                Join students around the world who are learning smarter and scoring higher with SCORELY.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/signup" className="btn-primary text-base px-8 py-4">
                  Start Learning Free
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link to="/pricing" className="btn-secondary text-base px-8 py-4 bg-white/10 border-white/20 text-white hover:bg-white/20 hover:border-white/40">
                  View Pricing
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 lg:py-28 bg-light-gray">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge variant="violet" className="mb-4">
              <BookOpen className="w-3.5 h-3.5" />
              FAQ
            </Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-navy-700">
              Frequently asked <span className="gradient-text">questions</span>
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="card overflow-hidden">
                <button
                  className="w-full flex items-center justify-between p-5 text-left"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-semibold text-navy-700 pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-electric-500 flex-shrink-0 transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`}
                  />
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5 text-sm text-navy-400 leading-relaxed animate-slide-down">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
