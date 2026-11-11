import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import type { SatAttempt } from '@/types';

export interface DashboardStats {
  totalAttempts: number;
  correctAttempts: number;
  accuracy: number;
  recentAttempts: SatAttempt[];
  domainBreakdown: { domain: string; total: number; correct: number; mastery: number }[];
  weeklyActivity: { date: string; count: number }[];
  loading: boolean;
  error: string | null;
}

export function useDashboardStats(userId: string | undefined): DashboardStats {
  const [stats, setStats] = useState<DashboardStats>({
    totalAttempts: 0,
    correctAttempts: 0,
    accuracy: 0,
    recentAttempts: [],
    domainBreakdown: [],
    weeklyActivity: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    if (!userId) {
      setStats((s) => ({ ...s, loading: false }));
      return;
    }
    let cancelled = false;
    (async () => {
      const { data: attempts, error } = await supabase
        .from('sat_attempts')
        .select(`
          id, user_id, question_id, user_answer, is_correct, time_spent_seconds,
          marked_for_review, attempt_session, created_at,
          sat_questions!inner ( id, domain, section, skill, difficulty, question_text, correct_answer )
        `)
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(200);

      if (cancelled) return;
      if (error) {
        setStats((s) => ({ ...s, loading: false, error: 'Failed to load your progress data.' }));
        return;
      }

      const allAttempts = (attempts as (SatAttempt & { sat_questions: { domain: string; section: string } })[]) || [];
      const total = allAttempts.length;
      const correct = allAttempts.filter((a) => a.is_correct).length;
      const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;

      const domainMap: Record<string, { total: number; correct: number }> = {};
      for (const a of allAttempts) {
        const domain = a.sat_questions?.domain || 'Unknown';
        if (!domainMap[domain]) domainMap[domain] = { total: 0, correct: 0 };
        domainMap[domain].total += 1;
        if (a.is_correct) domainMap[domain].correct += 1;
      }
      const domainBreakdown = Object.entries(domainMap).map(([domain, d]) => ({
        domain,
        total: d.total,
        correct: d.correct,
        mastery: d.total > 0 ? Math.round((d.correct / d.total) * 100) : 0,
      })).sort((a, b) => a.mastery - b.mastery);

      // weekly activity - last 7 days
      const now = new Date();
      const week: { date: string; count: number }[] = [];
      for (let i = 6; i >= 0; i--) {
        const d = new Date(now);
        d.setDate(d.getDate() - i);
        const dateStr = d.toISOString().split('T')[0];
        week.push({ date: dateStr, count: 0 });
      }
      for (const a of allAttempts) {
        const dateStr = a.created_at.split('T')[0];
        const entry = week.find((w) => w.date === dateStr);
        if (entry) entry.count += 1;
      }

      setStats({
        totalAttempts: total,
        correctAttempts: correct,
        accuracy,
        recentAttempts: allAttempts.slice(0, 8),
        domainBreakdown,
        weeklyActivity: week,
        loading: false,
        error: null,
      });
    })();
    return () => { cancelled = true; };
  }, [userId]);

  return stats;
}
