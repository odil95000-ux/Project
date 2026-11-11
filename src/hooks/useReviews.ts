import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import type { Review } from '@/types';

interface UseReviewsResult {
  reviews: Review[];
  loading: boolean;
  error: string | null;
  avgRating: number;
  totalCount: number;
  refresh: () => void;
}

export function useReviews(limit = 50): UseReviewsResult {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const refresh = useCallback(() => setRefreshKey((k) => k + 1), []);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    (async () => {
      const { data, error: queryError } = await supabase
        .from('reviews')
        .select('id, user_id, rating, title, content, category, is_approved, created_at, updated_at')
        .eq('is_approved', true)
        .order('created_at', { ascending: false })
        .limit(limit);

      if (cancelled) return;
      if (queryError) {
        setError('Failed to load reviews.');
        setLoading(false);
        return;
      }
      setReviews((data as Review[]) || []);
      setError(null);
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [limit, refreshKey]);

  const totalCount = reviews.length;
  const avgRating = totalCount > 0
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / totalCount
    : 0;

  return { reviews, loading, error, avgRating, totalCount, refresh };
}

export interface ReviewInput {
  rating: number;
  title?: string;
  content: string;
  category?: 'SAT' | 'IELTS' | 'AI Tutor';
}

export async function submitReview(input: ReviewInput): Promise<{ error: string | null }> {
  const { error } = await supabase.from('reviews').insert({
    rating: input.rating,
    title: input.title || null,
    content: input.content,
    category: input.category || null,
  });
  if (error) return { error: error.message };
  return { error: null };
}

export async function updateReview(id: string, input: ReviewInput): Promise<{ error: string | null }> {
  const { error } = await supabase.from('reviews').update({
    rating: input.rating,
    title: input.title || null,
    content: input.content,
    category: input.category || null,
  }).eq('id', id);
  if (error) return { error: error.message };
  return { error: null };
}

export async function deleteReview(id: string): Promise<{ error: string | null }> {
  const { error } = await supabase.from('reviews').delete().eq('id', id);
  if (error) return { error: error.message };
  return { error: null };
}

export async function getMyReview(userId: string): Promise<Review | null> {
  const { data } = await supabase
    .from('reviews')
    .select('id, user_id, rating, title, content, category, is_approved, created_at, updated_at')
    .eq('user_id', userId)
    .maybeSingle();
  return (data as Review) || null;
}
