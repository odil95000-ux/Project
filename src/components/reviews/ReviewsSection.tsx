import { Link } from 'react-router-dom';
import { Star, MessageSquare, ArrowRight, Star as StarIcon } from 'lucide-react';
import { useReviews } from '@/hooks/useReviews';
import Badge from '@/components/ui/Badge';
import Spinner from '@/components/ui/Spinner';

function StarRow({ rating, size = 'w-4 h-4' }: { rating: number; size?: string }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`${size} ${i <= rating ? 'fill-amber-400 text-amber-400' : 'text-navy-200'}`}
        />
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

function initials(emailOrName: string): string {
  const parts = emailOrName.split(/[\s@.]/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return parts[0]?.substring(0, 2).toUpperCase() || 'S';
}

export default function ReviewsSection() {
  const { reviews, loading, avgRating, totalCount } = useReviews(6);

  return (
    <section className="py-20 lg:py-28 bg-light-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <Badge variant="success" className="mb-4">
            <StarIcon className="w-3.5 h-3.5" />
            Student Reviews
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-navy-700">
            What students say about <span className="gradient-text">SCORELY</span>
          </h2>

          {totalCount > 0 ? (
            <div className="mt-6 flex items-center justify-center gap-3">
              <StarRow rating={Math.round(avgRating)} size="w-5 h-5" />
              <span className="text-lg font-semibold text-navy-700">
                {avgRating.toFixed(1)} / 5
              </span>
              <span className="text-sm text-navy-400">
                ({totalCount} review{totalCount !== 1 ? 's' : ''})
              </span>
            </div>
          ) : (
            <p className="mt-4 text-sm text-navy-400">
              No student reviews yet. Be the first to share your experience.
            </p>
          )}
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <Spinner size="lg" />
          </div>
        ) : reviews.length === 0 ? (
          <div className="card p-12 text-center max-w-lg mx-auto">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-navy-50 mb-4">
              <MessageSquare className="w-8 h-8 text-navy-300" />
            </div>
            <h3 className="text-lg font-display font-bold text-navy-700 mb-2">
              No reviews yet
            </h3>
            <p className="text-sm text-navy-400 mb-6">
              Reviews from real SCORELY students will appear here. Sign in to leave your own review.
            </p>
            <Link to="/signup" className="btn-primary">
              Create an Account
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reviews.map((review) => (
                <div key={review.id} className="card p-6 flex flex-col">
                  <StarRow rating={review.rating} />
                  {review.title && (
                    <h3 className="mt-3 font-display font-bold text-navy-700">{review.title}</h3>
                  )}
                  <p className="mt-2 text-navy-600 leading-relaxed flex-1">"{review.content}"</p>
                  <div className="flex items-center gap-3 pt-4 mt-4 border-t border-navy-50">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-electric-400 to-violet-500 flex items-center justify-center text-xs font-bold text-white">
                      S
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-navy-700">SCORELY Student</p>
                      <p className="text-xs text-navy-400">{timeAgo(review.created_at)}</p>
                    </div>
                    {review.category && (
                      <Badge variant={review.category === 'SAT' ? 'info' : review.category === 'IELTS' ? 'violet' : 'default'}>
                        {review.category}
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-10">
              <Link to="/reviews" className="btn-secondary">
                View All Reviews
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
