import { useState, useEffect, FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  Star, MessageSquare, ArrowRight, AlertCircle, Trash2,
  Edit3, CheckCircle2, Plus, ArrowLeft
} from 'lucide-react';
import { useReviews, submitReview, updateReview, deleteReview, getMyReview } from '@/hooks/useReviews';
import { useAuth } from '@/context/AuthContext';
import type { Review } from '@/types';
import Badge from '@/components/ui/Badge';
import Spinner from '@/components/ui/Spinner';

const categories: Array<'SAT' | 'IELTS' | 'AI Tutor'> = ['SAT', 'IELTS', 'AI Tutor'];

function StarPicker({ value, onChange, disabled }: { value: number; onChange: (v: number) => void; disabled?: boolean }) {
  const [hover, setHover] = useState(0);
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <button
          key={i}
          type="button"
          disabled={disabled}
          onMouseEnter={() => setHover(i)}
          onMouseLeave={() => setHover(0)}
          onClick={() => onChange(i)}
          className="transition-transform hover:scale-110 disabled:opacity-50"
          aria-label={`${i} star${i > 1 ? 's' : ''}`}
        >
          <Star
            className={`w-7 h-7 ${(hover || value) >= i ? 'fill-amber-400 text-amber-400' : 'text-navy-200'}`}
          />
        </button>
      ))}
    </div>
  );
}

function timeAgo(dateStr: string): string {
  const date = new Date(dateStr);
  const days = Math.floor((Date.now() - date.getTime()) / (1000 * 60 * 60 * 24));
  if (days === 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 30) return `${days} days ago`;
  if (days < 365) return `${Math.floor(days / 30)} months ago`;
  return `${Math.floor(days / 365)} years ago`;
}

export default function ReviewsPage() {
  const { user } = useAuth();
  const { reviews, loading, avgRating, totalCount, refresh } = useReviews(50);

  const [myReview, setMyReview] = useState<Review | null>(null);
  const [myReviewLoading, setMyReviewLoading] = useState(false);

  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(false);
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<'SAT' | 'IELTS' | 'AI Tutor' | ''>('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    setMyReviewLoading(true);
    getMyReview(user.id).then((r) => {
      setMyReview(r);
      setMyReviewLoading(false);
    });
  }, [user]);

  const resetForm = () => {
    setRating(5);
    setTitle('');
    setContent('');
    setCategory('');
    setFormError(null);
    setEditing(false);
  };

  const openNewForm = () => {
    resetForm();
    setShowForm(true);
  };

  const openEditForm = () => {
    if (!myReview) return;
    setRating(myReview.rating);
    setTitle(myReview.title || '');
    setContent(myReview.content);
    setCategory(myReview.category || '');
    setEditing(true);
    setShowForm(true);
    setFormError(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSuccessMsg(null);

    if (content.trim().length < 10) {
      setFormError('Please write at least 10 characters in your review.');
      return;
    }

    setSubmitting(true);
    const input = {
      rating,
      title: title.trim() || undefined,
      content: content.trim(),
      category: (category || undefined) as 'SAT' | 'IELTS' | 'AI Tutor' | undefined,
    };

    if (editing && myReview) {
      const { error } = await updateReview(myReview.id, input);
      setSubmitting(false);
      if (error) {
        setFormError(error);
        return;
      }
      setSuccessMsg('Your review has been updated.');
    } else {
      const { error } = await submitReview(input);
      setSubmitting(false);
      if (error) {
        setFormError(error);
        return;
      }
      setSuccessMsg('Your review has been submitted. Thank you!');
    }

    if (user) {
      const updated = await getMyReview(user.id);
      setMyReview(updated);
    }
    refresh();
    setShowForm(false);
    resetForm();
  };

  const handleDelete = async () => {
    if (!myReview) return;
    if (!confirm('Are you sure you want to delete your review? This cannot be undone.')) return;
    const { error } = await deleteReview(myReview.id);
    if (error) {
      setFormError(error);
      return;
    }
    setMyReview(null);
    refresh();
    setSuccessMsg('Your review has been deleted.');
  };

  return (
    <div className="pt-20 lg:pt-24 bg-light-gray min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-navy-400 hover:text-electric-600 mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <div className="mb-8">
          <Badge variant="success" className="mb-3">
            <Star className="w-3.5 h-3.5" />
            Student Reviews
          </Badge>
          <h1 className="text-3xl lg:text-4xl font-display font-extrabold text-navy-700">
            Community Reviews
          </h1>
          <p className="text-navy-400 mt-2 max-w-2xl">
            Real reviews from SCORELY students. We never generate fake reviews or present demo content as genuine feedback.
          </p>

          {totalCount > 0 && (
            <div className="mt-4 flex items-center gap-3">
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className={`w-5 h-5 ${i <= Math.round(avgRating) ? 'fill-amber-400 text-amber-400' : 'text-navy-200'}`} />
                ))}
              </div>
              <span className="font-semibold text-navy-700">{avgRating.toFixed(1)} / 5</span>
              <span className="text-sm text-navy-400">({totalCount} review{totalCount !== 1 ? 's' : ''})</span>
            </div>
          )}
        </div>

        {/* Auth status / write review area */}
        <div className="card p-6 mb-8">
          {!user ? (
            <div className="text-center py-4">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-electric-50 mb-3">
                <MessageSquare className="w-7 h-7 text-electric-600" />
              </div>
              <h3 className="text-lg font-display font-bold text-navy-700 mb-1">Share your experience</h3>
              <p className="text-sm text-navy-400 mb-4">Sign in to write a review and help other students.</p>
              <div className="flex gap-3 justify-center">
                <Link to="/login" className="btn-secondary text-sm">Sign In</Link>
                <Link to="/signup" className="btn-primary text-sm">Create Account</Link>
              </div>
            </div>
          ) : myReviewLoading ? (
            <div className="flex justify-center py-4"><Spinner /></div>
          ) : myReview && !showForm ? (
            <div>
              <div className="flex items-center gap-3 mb-4">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                <p className="text-sm font-medium text-navy-700">You have already written a review.</p>
              </div>
              <div className="bg-navy-50/50 rounded-xl p-5">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className={`w-4 h-4 ${i <= myReview.rating ? 'fill-amber-400 text-amber-400' : 'text-navy-200'}`} />
                    ))}
                  </div>
                  {myReview.category && <Badge variant="info">{myReview.category}</Badge>}
                </div>
                {myReview.title && <p className="font-semibold text-navy-700 mb-1">{myReview.title}</p>}
                <p className="text-sm text-navy-600 leading-relaxed">{myReview.content}</p>
                <p className="text-xs text-navy-400 mt-2">{timeAgo(myReview.created_at)}</p>
              </div>
              <div className="flex gap-3 mt-4">
                <button onClick={openEditForm} className="btn-secondary text-sm">
                  <Edit3 className="w-4 h-4" />
                  Edit Review
                </button>
                <button onClick={handleDelete} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-colors">
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
              </div>
            </div>
          ) : !myReview && !showForm ? (
            <div className="text-center py-4">
              <h3 className="text-lg font-display font-bold text-navy-700 mb-1">Write a review</h3>
              <p className="text-sm text-navy-400 mb-4">Help other students by sharing your experience with SCORELY.</p>
              <button onClick={openNewForm} className="btn-primary text-sm">
                <Plus className="w-4 h-4" />
                Write a Review
              </button>
            </div>
          ) : null}

          {successMsg && (
            <div className="mt-4 flex items-start gap-3 p-4 rounded-xl bg-green-50 border border-green-100">
              <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-green-700">{successMsg}</p>
            </div>
          )}

          {showForm && (
            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-navy-600 mb-2">Your Rating</label>
                <StarPicker value={rating} onChange={setRating} disabled={submitting} />
              </div>

              <div>
                <label className="block text-sm font-medium text-navy-600 mb-2">Title (optional)</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  maxLength={100}
                  className="input-field"
                  placeholder="Summarize your experience"
                  disabled={submitting}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-navy-600 mb-2">Category (optional)</label>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setCategory('')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${category === '' ? 'bg-electric-500 text-white' : 'bg-white text-navy-500 hover:bg-navy-50 border border-navy-100'}`}
                  >
                    None
                  </button>
                  {categories.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCategory(c)}
                      disabled={submitting}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${category === c ? 'bg-electric-500 text-white' : 'bg-white text-navy-500 hover:bg-navy-50 border border-navy-100'}`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-navy-600 mb-2">Your Review</label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  required
                  minLength={10}
                  maxLength={1000}
                  rows={5}
                  className="input-field resize-none"
                  placeholder="Tell other students about your experience with SCORELY..."
                  disabled={submitting}
                />
                <p className="text-xs text-navy-400 mt-1">{content.length}/1000 characters</p>
              </div>

              {formError && (
                <div className="flex items-start gap-3 p-4 rounded-xl bg-red-50 border border-red-100">
                  <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-red-700">{formError}</p>
                </div>
              )}

              <div className="flex gap-3">
                <button type="submit" disabled={submitting} className="btn-primary">
                  {submitting ? <Spinner size="sm" /> : (
                    <>
                      {editing ? 'Update Review' : 'Submit Review'}
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => { setShowForm(false); resetForm(); }}
                  disabled={submitting}
                  className="btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>

        {/* All reviews */}
        {loading ? (
          <div className="flex justify-center py-12"><Spinner size="lg" /></div>
        ) : reviews.length === 0 ? (
          <div className="card p-12 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-navy-50 mb-4">
              <MessageSquare className="w-8 h-8 text-navy-300" />
            </div>
            <h3 className="text-lg font-display font-bold text-navy-700 mb-2">No reviews yet</h3>
            <p className="text-sm text-navy-400">
              Be the first to share your SCORELY experience.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {reviews.map((review) => (
              <div key={review.id} className="card p-6">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className={`w-4 h-4 ${i <= review.rating ? 'fill-amber-400 text-amber-400' : 'text-navy-200'}`} />
                    ))}
                  </div>
                  {review.category && (
                    <Badge variant={review.category === 'SAT' ? 'info' : review.category === 'IELTS' ? 'violet' : 'default'}>
                      {review.category}
                    </Badge>
                  )}
                </div>
                {review.title && <h3 className="font-display font-bold text-navy-700 mb-2">{review.title}</h3>}
                <p className="text-sm text-navy-600 leading-relaxed mb-4">"{review.content}"</p>
                <div className="flex items-center gap-3 pt-3 border-t border-navy-50">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-electric-400 to-violet-500 flex items-center justify-center text-xs font-bold text-white">
                    S
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-navy-700">SCORELY Student</p>
                    <p className="text-xs text-navy-400">{timeAgo(review.created_at)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
