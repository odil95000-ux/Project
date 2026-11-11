import { useState, useEffect, useCallback } from 'react';
import {
  Clock, ChevronLeft, ChevronRight, Flag, CheckCircle2,
  XCircle, BookOpen, Calculator, Filter, Timer,
  AlertCircle, RotateCcw, Award
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/context/AuthContext';
import type { SatQuestion } from '@/types';
import Badge from '@/components/ui/Badge';
import Spinner, { ErrorState } from '@/components/ui/Spinner';

const satMathDomains = [
  { name: 'Algebra', icon: Calculator, description: 'Linear equations, inequalities, systems', color: 'from-electric-500 to-electric-600' },
  { name: 'Advanced Math', icon: BookOpen, description: 'Quadratics, polynomials, exponents, radicals', color: 'from-violet-500 to-violet-600' },
  { name: 'Problem-Solving and Data Analysis', icon: Filter, description: 'Ratios, percentages, statistics, probability', color: 'from-electric-500 to-violet-500' },
  { name: 'Geometry and Trigonometry', icon: Award, description: 'Area, angles, circles, trig functions', color: 'from-violet-500 to-electric-600' },
];

const difficulties: Array<'easy' | 'medium' | 'hard' | 'all'> = ['all', 'easy', 'medium', 'hard'];

type ViewMode = 'browse' | 'practice';

interface PracticeState {
  questions: SatQuestion[];
  currentIndex: number;
  answers: Record<string, string>;
  markedForReview: Set<string>;
  showExplanation: boolean;
  startTime: number;
  elapsedTime: number;
  submitted: boolean;
  sessionId: string;
}

export default function SatMathPage() {
  const { user } = useAuth();
  const [view, setView] = useState<ViewMode>('browse');
  const [questions, setQuestions] = useState<SatQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedDomain, setSelectedDomain] = useState<string | null>(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState<'easy' | 'medium' | 'hard' | 'all'>('all');

  const [practice, setPractice] = useState<PracticeState | null>(null);

  const loadQuestions = useCallback(async () => {
    setLoading(true);
    setError(null);

    let query = supabase.from('sat_questions').select('*').eq('section', 'math');

    if (selectedDomain) {
      query = query.eq('domain', selectedDomain);
    }
    if (selectedDifficulty !== 'all') {
      query = query.eq('difficulty', selectedDifficulty);
    }

    const { data, error: queryError } = await query.order('difficulty', { ascending: true });

    if (queryError) {
      setError('Failed to load questions. Please try again.');
      setLoading(false);
      return;
    }

    setQuestions((data as SatQuestion[]) || []);
    setLoading(false);
  }, [selectedDomain, selectedDifficulty]);

  useEffect(() => {
    loadQuestions();
  }, [loadQuestions]);

  const startPractice = (domain: string | null) => {
    const filtered = domain
      ? questions.filter((q) => q.domain === domain)
      : questions;

    if (filtered.length === 0) {
      setError('No questions available for this selection.');
      return;
    }

    setPractice({
      questions: filtered,
      currentIndex: 0,
      answers: {},
      markedForReview: new Set(),
      showExplanation: false,
      startTime: Date.now(),
      elapsedTime: 0,
      submitted: false,
      sessionId: `session_${Date.now()}`,
    });
    setView('practice');
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  // Timer effect
  useEffect(() => {
    if (!practice || practice.submitted) return;
    const interval = setInterval(() => {
      setPractice((prev) => {
        if (!prev) return prev;
        return { ...prev, elapsedTime: Math.floor((Date.now() - prev.startTime) / 1000) };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [practice?.submitted, practice?.startTime]);

  const handleAnswer = (questionId: string, answer: string) => {
    if (!practice || practice.showExplanation) return;
    setPractice({
      ...practice,
      answers: { ...practice.answers, [questionId]: answer },
    });
  };

  const toggleMarkForReview = (questionId: string) => {
    if (!practice) return;
    const newMarked = new Set(practice.markedForReview);
    if (newMarked.has(questionId)) {
      newMarked.delete(questionId);
    } else {
      newMarked.add(questionId);
    }
    setPractice({ ...practice, markedForReview: newMarked });
  };

  const nextQuestion = () => {
    if (!practice) return;
    setPractice({
      ...practice,
      currentIndex: Math.min(practice.currentIndex + 1, practice.questions.length - 1),
      showExplanation: false,
    });
  };

  const prevQuestion = () => {
    if (!practice) return;
    setPractice({
      ...practice,
      currentIndex: Math.max(practice.currentIndex - 1, 0),
      showExplanation: false,
    });
  };

  const showCurrentExplanation = () => {
    setPractice((prev) => prev ? { ...prev, showExplanation: true } : prev);
  };

  const submitPractice = async () => {
    if (!practice || !user) {
      setView('browse');
      return;
    }

    let correct = 0;
    const attempts = [];

    for (const q of practice.questions) {
      const userAnswer = practice.answers[q.id] || '';
      const isCorrect = userAnswer === q.correct_answer;
      if (isCorrect) correct++;

      attempts.push({
        user_id: user.id,
        question_id: q.id,
        user_answer: userAnswer,
        is_correct: isCorrect,
        time_spent_seconds: Math.floor(practice.elapsedTime / practice.questions.length),
        marked_for_review: practice.markedForReview.has(q.id),
        attempt_session: practice.sessionId,
      });
    }

    const { error: insertError } = await supabase.from('sat_attempts').insert(attempts);
    if (insertError) {
      console.error('Failed to save attempts:', insertError.message);
    }

    setPractice({ ...practice, submitted: true });
  };

  const exitPractice = () => {
    setPractice(null);
    setView('browse');
  };

  // PRACTICE VIEW
  if (view === 'practice' && practice) {
    const q = practice.questions[practice.currentIndex];
    const userAnswer = practice.answers[q.id] || '';
    const isMarked = practice.markedForReview.has(q.id);
    const answered = practice.questions.filter((qq) => practice.answers[qq.id]).length;

    if (practice.submitted) {
      const correct = practice.questions.filter((qq) => practice.answers[qq.id] === qq.correct_answer).length;
      const score = Math.round((correct / practice.questions.length) * 100);

      return (
        <div className="pt-20 lg:pt-24 bg-light-gray min-h-screen">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="card p-8 text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-electric-500 to-violet-500 mb-6">
                <Award className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-3xl font-display font-extrabold text-navy-700 mb-2">Practice Complete!</h1>
              <p className="text-navy-400 mb-8">Here's how you did on this session.</p>

              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="bg-navy-50 rounded-xl p-5">
                  <p className="text-3xl font-display font-extrabold text-navy-700">{score}%</p>
                  <p className="text-xs text-navy-400 mt-1">Accuracy</p>
                </div>
                <div className="bg-green-50 rounded-xl p-5">
                  <p className="text-3xl font-display font-extrabold text-green-600">{correct}</p>
                  <p className="text-xs text-navy-400 mt-1">Correct</p>
                </div>
                <div className="bg-red-50 rounded-xl p-5">
                  <p className="text-3xl font-display font-extrabold text-red-500">{practice.questions.length - correct}</p>
                  <p className="text-xs text-navy-400 mt-1">Incorrect</p>
                </div>
              </div>

              <p className="text-sm text-navy-400 mb-6">
                Total time: {formatTime(practice.elapsedTime)} · {practice.questions.length} questions
              </p>

              <div className="space-y-3 mb-8 text-left">
                {practice.questions.map((qq, i) => {
                  const ua = practice.answers[qq.id] || 'Not answered';
                  const isCorrect = ua === qq.correct_answer;
                  return (
                    <div key={qq.id} className={`p-4 rounded-xl border ${isCorrect ? 'border-green-100 bg-green-50/50' : 'border-red-100 bg-red-50/50'}`}>
                      <div className="flex items-start gap-3">
                        {isCorrect ? (
                          <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                        )}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-navy-700">Q{i + 1}: {qq.question_text.substring(0, 80)}...</p>
                          {!isCorrect && (
                            <p className="text-xs text-navy-400 mt-1">
                              Your answer: {ua} · Correct: {qq.correct_answer}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex gap-3 justify-center">
                <button onClick={exitPractice} className="btn-primary">
                  Back to Topics
                </button>
                <button
                  onClick={() => {
                    const filtered = selectedDomain ? questions.filter(q => q.domain === selectedDomain) : questions;
                    setPractice({
                      questions: filtered,
                      currentIndex: 0,
                      answers: {},
                      markedForReview: new Set(),
                      showExplanation: false,
                      startTime: Date.now(),
                      elapsedTime: 0,
                      submitted: false,
                      sessionId: `session_${Date.now()}`,
                    });
                  }}
                  className="btn-secondary"
                >
                  <RotateCcw className="w-4 h-4" />
                  Try Again
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="pt-20 lg:pt-24 bg-light-gray min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Practice header */}
          <div className="flex items-center justify-between mb-6">
            <button onClick={exitPractice} className="btn-ghost text-sm">
              <ChevronLeft className="w-4 h-4" />
              Exit
            </button>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-navy-600">
                <Timer className="w-5 h-5 text-electric-600" />
                <span className="font-display font-bold text-lg tabular-nums">{formatTime(practice.elapsedTime)}</span>
              </div>
              <Badge variant="info">{answered}/{practice.questions.length} answered</Badge>
            </div>
          </div>

          {/* Progress bar */}
          <div className="h-1.5 bg-navy-100 rounded-full overflow-hidden mb-6">
            <div
              className="h-full bg-gradient-to-r from-electric-500 to-violet-500 rounded-full transition-all duration-300"
              style={{ width: `${((practice.currentIndex + 1) / practice.questions.length) * 100}%` }}
            />
          </div>

          {/* Question card */}
          <div className="card p-6 lg:p-8 mb-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Badge variant="default">Question {practice.currentIndex + 1} of {practice.questions.length}</Badge>
                <Badge variant={q.difficulty === 'easy' ? 'success' : q.difficulty === 'medium' ? 'warning' : 'error'}>
                  {q.difficulty.charAt(0).toUpperCase() + q.difficulty.slice(1)}
                </Badge>
              </div>
              <button
                onClick={() => toggleMarkForReview(q.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  isMarked ? 'bg-amber-50 text-amber-600' : 'text-navy-400 hover:bg-navy-50'
                }`}
              >
                <Flag className="w-3.5 h-3.5" />
                {isMarked ? 'Marked' : 'Mark for Review'}
              </button>
            </div>

            <p className="text-lg text-navy-700 mb-6 leading-relaxed">{q.question_text}</p>

            {/* Answer section */}
            {q.question_type === 'multiple_choice' && q.choices ? (
              <div className="space-y-3">
                {q.choices.map((choice, i) => {
                  const isSelected = userAnswer === choice;
                  const isCorrectChoice = practice.showExplanation && choice === q.correct_answer;
                  const isWrongChoice = practice.showExplanation && isSelected && choice !== q.correct_answer;

                  return (
                    <button
                      key={i}
                      onClick={() => handleAnswer(q.id, choice)}
                      disabled={practice.showExplanation}
                      className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-center gap-3 ${
                        isCorrectChoice
                          ? 'border-green-400 bg-green-50'
                          : isWrongChoice
                          ? 'border-red-400 bg-red-50'
                          : isSelected
                          ? 'border-electric-400 bg-electric-50'
                          : 'border-navy-100 hover:border-electric-200 hover:bg-navy-50/50'
                      }`}
                    >
                      <span className={`w-7 h-7 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                        isCorrectChoice
                          ? 'bg-green-500 text-white'
                          : isWrongChoice
                          ? 'bg-red-500 text-white'
                          : isSelected
                          ? 'bg-electric-500 text-white'
                          : 'bg-navy-100 text-navy-400'
                      }`}>
                        {String.fromCharCode(65 + i)}
                      </span>
                      <span className="text-navy-700">{choice}</span>
                      {isCorrectChoice && <CheckCircle2 className="w-5 h-5 text-green-500 ml-auto" />}
                      {isWrongChoice && <XCircle className="w-5 h-5 text-red-500 ml-auto" />}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div>
                <label className="block text-sm font-medium text-navy-600 mb-2">Enter your answer:</label>
                <input
                  type="text"
                  value={userAnswer}
                  onChange={(e) => handleAnswer(q.id, e.target.value)}
                  disabled={practice.showExplanation}
                  className={`input-field ${practice.showExplanation ? (
                    userAnswer === q.correct_answer ? 'border-green-400 bg-green-50' : 'border-red-400 bg-red-50'
                  ) : ''}`}
                  placeholder="Type your answer here..."
                />
                {practice.showExplanation && (
                  <p className={`mt-2 text-sm ${userAnswer === q.correct_answer ? 'text-green-600' : 'text-red-600'}`}>
                    {userAnswer === q.correct_answer ? 'Correct!' : `The correct answer is: ${q.correct_answer}`}
                  </p>
                )}
              </div>
            )}

            {/* Explanation */}
            {practice.showExplanation && q.explanation && (
              <div className="mt-6 p-5 rounded-xl bg-electric-50 border border-electric-100 animate-fade-in">
                <div className="flex items-start gap-3">
                  <BookOpen className="w-5 h-5 text-electric-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-electric-700 mb-1">Explanation</p>
                    <p className="text-sm text-navy-600 leading-relaxed">{q.explanation}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between gap-3">
            <button
              onClick={prevQuestion}
              disabled={practice.currentIndex === 0}
              className="btn-secondary disabled:opacity-30"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </button>

            <div className="flex items-center gap-2">
              {!practice.showExplanation && userAnswer && (
                <button onClick={showCurrentExplanation} className="btn-ghost text-sm">
                  <BookOpen className="w-4 h-4" />
                  Check Answer
                </button>
              )}
              {practice.currentIndex < practice.questions.length - 1 ? (
                <button onClick={nextQuestion} className="btn-primary">
                  Next
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button onClick={submitPractice} className="btn-primary bg-gradient-to-r from-green-500 to-electric-500 from-green-500 to-electric-500">
                  <CheckCircle2 className="w-4 h-4" />
                  Submit
                </button>
              )}
            </div>
          </div>

          {/* Question navigator */}
          <div className="mt-8 card p-5">
            <p className="text-sm font-semibold text-navy-700 mb-3">Question Navigator</p>
            <div className="flex flex-wrap gap-2">
              {practice.questions.map((qq, i) => {
                const isAnswered = !!practice.answers[qq.id];
                const isCurrent = i === practice.currentIndex;
                const isMarked = practice.markedForReview.has(qq.id);
                return (
                  <button
                    key={qq.id}
                    onClick={() => setPractice({ ...practice, currentIndex: i, showExplanation: false })}
                    className={`relative w-10 h-10 rounded-lg text-sm font-medium transition-all ${
                      isCurrent
                        ? 'bg-electric-500 text-white shadow-glow'
                        : isAnswered
                        ? 'bg-green-100 text-green-700 hover:bg-green-200'
                        : 'bg-navy-50 text-navy-400 hover:bg-navy-100'
                    }`}
                  >
                    {i + 1}
                    {isMarked && (
                      <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-amber-400 border-2 border-white" />
                    )}
                  </button>
                );
              })}
            </div>
            <div className="flex items-center gap-4 mt-4 text-xs text-navy-400">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-green-100" /> Answered
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-electric-500" /> Current
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-amber-400" /> Marked
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // BROWSE VIEW
  return (
    <div className="pt-20 lg:pt-24 bg-light-gray min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Badge variant="info" className="mb-3">SAT Preparation</Badge>
          <h1 className="text-3xl lg:text-4xl font-display font-extrabold text-navy-700">SAT Math Practice</h1>
          <p className="text-navy-400 mt-2 max-w-2xl">
            Practice with original SAT Math questions across all four domains. Choose a topic to start,
            or practice with all questions. Includes multiple-choice and student-produced response questions.
          </p>
        </div>

        {/* Info banner */}
        <div className="card p-4 mb-8 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-electric-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-navy-600">
              <span className="font-semibold">Original content.</span> All practice questions on SCORELY are 100% original.
              We never reproduce copyrighted College Board questions. Score estimates are unofficial.
            </p>
          </div>
        </div>

        {/* Difficulty filter */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <span className="text-sm font-medium text-navy-500 mr-2">Difficulty:</span>
          {difficulties.map((d) => (
            <button
              key={d}
              onClick={() => setSelectedDifficulty(d)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                selectedDifficulty === d
                  ? 'bg-electric-500 text-white'
                  : 'bg-white text-navy-500 hover:bg-navy-50 border border-navy-100'
              }`}
            >
              {d === 'all' ? 'All Levels' : d.charAt(0).toUpperCase() + d.slice(1)}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Spinner size="lg" />
          </div>
        ) : error ? (
          <ErrorState message={error}>
            <button onClick={loadQuestions} className="btn-primary mt-4">Try Again</button>
          </ErrorState>
        ) : questions.length === 0 ? (
          <ErrorState message="No questions found. Try adjusting your filters." />
        ) : (
          <>
            {/* Domain cards */}
            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              {satMathDomains.map((domain) => {
                const domainQuestions = questions.filter((q) => q.domain === domain.name);
                return (
                  <div key={domain.name} className="card card-hover p-6">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${domain.color} flex items-center justify-center mb-4`}>
                      <domain.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-lg font-display font-bold text-navy-700 mb-2">{domain.name}</h3>
                    <p className="text-sm text-navy-400 mb-4 leading-relaxed">{domain.description}</p>
                    <div className="flex items-center justify-between">
                      <Badge variant="default">{domainQuestions.length} questions</Badge>
                      <button
                        onClick={() => {
                          setSelectedDomain(domain.name);
                          startPractice(domain.name);
                        }}
                        disabled={domainQuestions.length === 0}
                        className="btn-primary text-sm"
                      >
                        Start Practice
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Full practice button */}
            <div className="card p-6 bg-gradient-to-br from-navy-700 to-navy-800 text-center">
              <h3 className="text-xl font-display font-bold text-white mb-2">Full Math Practice Session</h3>
              <p className="text-navy-200 text-sm mb-4">
                Practice with all {questions.length} available questions across every domain.
              </p>
              <button
                onClick={() => {
                  setSelectedDomain(null);
                  startPractice(null);
                }}
                className="btn-primary"
              >
                Start Full Practice
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* SAT R&W teaser */}
            <div className="mt-8 card p-6 border-dashed border-2 border-navy-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-navy-50 flex items-center justify-center">
                    <BookOpen className="w-6 h-6 text-navy-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-display font-bold text-navy-700">SAT Reading & Writing</h3>
                    <p className="text-sm text-navy-400">Coming in Phase 2 — Information & Ideas, Craft & Structure, Expression of Ideas, Standard English Conventions</p>
                  </div>
                </div>
                <Badge variant="warning">Coming Soon</Badge>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
