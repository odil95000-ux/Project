import { Link } from 'react-router-dom';
import {
  TrendingUp, Target, Flame, BookOpen, Clock, Award,
  ChevronRight, CheckCircle2, Circle, AlertTriangle,
  BarChart3, ArrowRight, Zap, Inbox
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useDashboardStats } from '@/hooks/useDashboardStats';
import type { SatAttempt } from '@/types';
import Badge from '@/components/ui/Badge';
import Spinner from '@/components/ui/Spinner';

const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function timeAgo(dateStr: string): string {
  const date = new Date(dateStr);
  const hours = Math.floor((Date.now() - date.getTime()) / (1000 * 60 * 60));
  if (hours < 1) return 'Just now';
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days} days ago`;
  return date.toLocaleDateString();
}

export default function DashboardPage() {
  const { profile, user } = useAuth();
  const stats = useDashboardStats(user?.id);

  const currentSat = profile?.current_sat_score ?? 1050;
  const targetSat = profile?.target_sat_score ?? 1500;
  const currentIelts = profile?.current_ielts_band ?? 6.0;
  const targetIelts = profile?.target_ielts_band ?? 7.5;
  const streak = profile?.study_streak_days ?? 0;
  const completedExercises = stats.totalAttempts;

  const satProgress = targetSat > 400 ? Math.min(100, Math.round(((currentSat - 400) / (targetSat - 400)) * 100)) : 0;
  const ieltsProgress = Math.min(100, Math.round((currentIelts / targetIelts) * 100));
  const maxWeekly = Math.max(...stats.weeklyActivity.map((d) => d.count), 1);
  const weakTopics = stats.domainBreakdown.filter((d) => d.mastery < 70).slice(0, 4);

  return (
    <div className="pt-20 lg:pt-24 bg-light-gray min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl lg:text-3xl font-display font-extrabold text-navy-700">
              Welcome back, {profile?.full_name || user?.email?.split('@')[0] || 'Student'}
            </h1>
            <p className="text-navy-400 mt-1">Here's your learning progress for today.</p>
          </div>
          <Link to="/profile" className="btn-secondary text-sm self-start sm:self-auto">
            Edit Profile
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Score Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* SAT Score Card */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-electric-50 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-electric-600" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-navy-700">SAT Score</h3>
                  <p className="text-xs text-navy-400">Set in your profile</p>
                </div>
              </div>
              <Badge variant="info">SAT</Badge>
            </div>

            <div className="flex items-end gap-4 mb-4">
              <div>
                <p className="text-xs text-navy-400 mb-1">Current</p>
                <p className="text-3xl font-display font-extrabold text-navy-700">{currentSat}</p>
              </div>
              <ArrowRight className="w-5 h-5 text-navy-300 mb-2" />
              <div>
                <p className="text-xs text-navy-400 mb-1">Target</p>
                <p className="text-3xl font-display font-extrabold text-electric-600">{targetSat}</p>
              </div>
            </div>

            <div className="mb-2">
              <div className="flex justify-between text-xs text-navy-400 mb-1.5">
                <span>Progress to target</span>
                <span>{satProgress}%</span>
              </div>
              <div className="h-3 bg-navy-50 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-electric-500 to-violet-500 rounded-full transition-all duration-500"
                  style={{ width: `${satProgress}%` }}
                />
              </div>
            </div>
            <p className="text-xs text-navy-400 mt-3">
              {targetSat - currentSat > 0
                ? `${targetSat - currentSat} points to reach your target.`
                : 'Target reached. Consider raising your goal.'}
            </p>
          </div>

          {/* IELTS Band Card */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-violet-50 flex items-center justify-center">
                  <Award className="w-5 h-5 text-violet-600" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-navy-700">IELTS Band</h3>
                  <p className="text-xs text-navy-400">Set in your profile</p>
                </div>
              </div>
              <Badge variant="violet">IELTS</Badge>
            </div>

            <div className="flex items-end gap-4 mb-4">
              <div>
                <p className="text-xs text-navy-400 mb-1">Current</p>
                <p className="text-3xl font-display font-extrabold text-navy-700">{currentIelts.toFixed(1)}</p>
              </div>
              <ArrowRight className="w-5 h-5 text-navy-300 mb-2" />
              <div>
                <p className="text-xs text-navy-400 mb-1">Target</p>
                <p className="text-3xl font-display font-extrabold text-violet-600">{targetIelts.toFixed(1)}</p>
              </div>
            </div>

            <div className="mb-2">
              <div className="flex justify-between text-xs text-navy-400 mb-1.5">
                <span>Progress to target</span>
                <span>{ieltsProgress}%</span>
              </div>
              <div className="h-3 bg-navy-50 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-violet-500 to-electric-500 rounded-full transition-all duration-500"
                  style={{ width: `${ieltsProgress}%` }}
                />
              </div>
            </div>
            <p className="text-xs text-navy-400 mt-3">
              {targetIelts - currentIelts > 0
                ? `${(targetIelts - currentIelts).toFixed(1)} bands to reach your target.`
                : 'Target reached. Consider raising your goal.'}
            </p>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {[
            { icon: Flame, label: 'Study Streak', value: `${streak}`, unit: 'days', color: 'text-amber-500', bg: 'bg-amber-50' },
            { icon: CheckCircle2, label: 'Questions Answered', value: `${completedExercises}`, unit: 'total attempts', color: 'text-green-500', bg: 'bg-green-50' },
            { icon: Target, label: 'Accuracy', value: `${stats.accuracy}%`, unit: 'correct rate', color: 'text-electric-500', bg: 'bg-electric-50' },
            { icon: BookOpen, label: 'Topics Practiced', value: `${stats.domainBreakdown.length}`, unit: 'domains', color: 'text-violet-500', bg: 'bg-violet-50' },
          ].map((stat, i) => (
            <div key={i} className="card p-5">
              <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center mb-3`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <p className="text-2xl font-display font-extrabold text-navy-700">{stat.value}</p>
              <p className="text-xs text-navy-400 mt-0.5">{stat.unit}</p>
              <p className="text-xs font-medium text-navy-500 mt-2">{stat.label}</p>
            </div>
          ))}
        </div>

        {stats.loading ? (
          <div className="flex justify-center py-12"><Spinner size="lg" /></div>
        ) : stats.error ? (
          <div className="card p-6 text-center text-navy-400">{stats.error}</div>
        ) : stats.totalAttempts === 0 ? (
          /* Empty state for new users */
          <div className="card p-12 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-navy-50 mb-4">
              <Inbox className="w-8 h-8 text-navy-300" />
            </div>
            <h2 className="text-xl font-display font-bold text-navy-700 mb-2">Start your first practice</h2>
            <p className="text-sm text-navy-400 mb-6 max-w-md mx-auto">
              You haven't answered any questions yet. Pick a subject below to begin practicing and your progress will appear here.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/sat" className="btn-primary">
                <TrendingUp className="w-4 h-4" />
                Practice SAT Math
              </Link>
              <Link to="/sat-rw" className="btn-secondary">
                <BookOpen className="w-4 h-4" />
                SAT Reading & Writing
              </Link>
              <Link to="/ielts" className="btn-secondary">
                <Award className="w-4 h-4" />
                IELTS Practice
              </Link>
            </div>
          </div>
        ) : (
          <>
            {/* Main Grid */}
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Recent Attempts */}
              <div className="lg:col-span-2 card p-6">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <BookOpen className="w-5 h-5 text-electric-600" />
                    <h3 className="font-display font-bold text-navy-700">Recent Activity</h3>
                  </div>
                  <Badge variant="default">{stats.totalAttempts} total</Badge>
                </div>

                <div className="space-y-2">
                  {stats.recentAttempts.length === 0 ? (
                    <p className="text-sm text-navy-400 py-4 text-center">No recent activity yet.</p>
                  ) : (
                    stats.recentAttempts.map((attempt) => {
                      const a = attempt as SatAttempt & { sat_questions?: { domain: string; question_text: string } };
                      return (
                        <div key={attempt.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-navy-50/50 transition-colors">
                          {attempt.is_correct ? (
                            <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                          ) : attempt.is_correct === false ? (
                            <Circle className="w-5 h-5 text-red-400 flex-shrink-0" />
                          ) : (
                            <Circle className="w-5 h-5 text-navy-200 flex-shrink-0" />
                          )}
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-navy-700 truncate">
                              {a.sat_questions?.domain || 'Practice question'}
                            </p>
                            <p className="text-xs text-navy-400">{timeAgo(attempt.created_at)}</p>
                          </div>
                          <Badge variant={attempt.is_correct ? 'success' : attempt.is_correct === false ? 'error' : 'default'}>
                            {attempt.is_correct ? 'Correct' : attempt.is_correct === false ? 'Incorrect' : 'Skipped'}
                          </Badge>
                        </div>
                      );
                    })
                  )}
                </div>

                <Link to="/sat" className="mt-4 flex items-center justify-center gap-2 py-3 rounded-xl border border-navy-100 text-navy-600 hover:border-electric-300 hover:text-electric-600 transition-colors text-sm font-medium">
                  Continue Practicing
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Weak Topics */}
              <div className="card p-6">
                <div className="flex items-center gap-3 mb-5">
                  <Target className="w-5 h-5 text-violet-600" />
                  <h3 className="font-display font-bold text-navy-700">Topic Mastery</h3>
                </div>

                {weakTopics.length === 0 ? (
                  <div className="text-center py-4">
                    <p className="text-sm text-navy-400 mb-2">No weak topics identified yet.</p>
                    <p className="text-xs text-navy-300">Practice more to see your strengths and gaps.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {weakTopics.map((topic, i) => (
                      <div key={i}>
                        <div className="flex items-center justify-between mb-1.5">
                          <p className="text-sm font-medium text-navy-700">{topic.domain}</p>
                          <span className="text-xs text-navy-400">{topic.mastery}%</span>
                        </div>
                        <div className="h-2 bg-navy-50 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${topic.mastery < 40 ? 'bg-red-400' : topic.mastery < 60 ? 'bg-amber-400' : 'bg-green-400'}`}
                            style={{ width: `${topic.mastery}%` }}
                          />
                        </div>
                        <p className="text-xs text-navy-300 mt-1">{topic.correct}/{topic.total} correct</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Grid */}
            <div className="grid lg:grid-cols-3 gap-6 mt-6">
              {/* Weekly Activity Chart */}
              <div className="lg:col-span-2 card p-6">
                <div className="flex items-center gap-3 mb-5">
                  <BarChart3 className="w-5 h-5 text-electric-600" />
                  <h3 className="font-display font-bold text-navy-700">Weekly Practice Activity</h3>
                </div>

                <div className="flex items-end justify-between gap-2 h-48">
                  {stats.weeklyActivity.map((d) => {
                    const day = new Date(d.date + 'T00:00:00');
                    return (
                      <div key={d.date} className="flex-1 flex flex-col items-center gap-2">
                        <div className="w-full flex-1 flex items-end">
                          <div
                            className="w-full bg-gradient-to-t from-electric-500 to-violet-400 rounded-t-lg transition-all duration-500 hover:from-electric-600 hover:to-violet-500"
                            style={{ height: d.count > 0 ? `${(d.count / maxWeekly) * 100}%` : '4px' }}
                            title={`${d.count} questions`}
                          />
                        </div>
                        <span className="text-xs text-navy-400 font-medium">{dayLabels[day.getDay()]}</span>
                        <span className="text-xs text-navy-300">{d.count}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* All topics breakdown */}
              <div className="card p-6">
                <div className="flex items-center gap-3 mb-5">
                  <Zap className="w-5 h-5 text-violet-600" />
                  <h3 className="font-display font-bold text-navy-700">All Topics</h3>
                </div>

                {stats.domainBreakdown.length === 0 ? (
                  <p className="text-sm text-navy-400 text-center py-4">No data yet.</p>
                ) : (
                  <div className="space-y-3">
                    {stats.domainBreakdown.map((topic, i) => (
                      <div key={i} className="flex items-center justify-between">
                        <p className="text-sm font-medium text-navy-700 flex-1 min-w-0 truncate">{topic.domain}</p>
                        <Badge variant={topic.mastery >= 70 ? 'success' : topic.mastery >= 50 ? 'warning' : 'error'}>
                          {topic.mastery}%
                        </Badge>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </>
        )}

        {/* Quick Actions */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          {[
            { label: 'Practice SAT Math', path: '/sat', icon: TrendingUp, color: 'from-electric-500 to-electric-600' },
            { label: 'IELTS Preparation', path: '/ielts', icon: Award, color: 'from-violet-500 to-violet-600' },
            { label: 'AI Tutor', path: '/ai-tutor', icon: Zap, color: 'from-electric-500 to-violet-500' },
            { label: 'Study Planner', path: '/planner', icon: Target, color: 'from-violet-500 to-electric-500' },
          ].map((action, i) => (
            <Link
              key={i}
              to={action.path}
              className="card card-hover p-5 group"
            >
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                <action.icon className="w-5 h-5 text-white" />
              </div>
              <p className="text-sm font-semibold text-navy-700">{action.label}</p>
              <div className="flex items-center gap-1 mt-2 text-xs text-electric-600 font-medium">
                Get started <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

import type { SatAttempt } from '@/types';
