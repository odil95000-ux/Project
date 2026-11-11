import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function Spinner({ size = 'md', className }: SpinnerProps) {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-10 h-10',
  };

  return (
    <div
      className={cn(
        'animate-spin rounded-full border-2 border-navy-100 border-t-electric-500',
        sizes[size],
        className
      )}
      role="status"
      aria-label="Loading"
    />
  );
}

interface LoadingScreenProps {
  message?: string;
}

export function LoadingScreen({ message = 'Loading...' }: LoadingScreenProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-light-gray">
      <Spinner size="lg" />
      <p className="text-navy-400 text-sm font-medium">{message}</p>
    </div>
  );
}

interface ErrorStateProps {
  message?: string;
  children?: ReactNode;
}

export function ErrorState({ message = 'Something went wrong', children }: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-20 px-4">
      <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center">
        <svg className="w-8 h-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      </div>
      <p className="text-navy-600 font-medium">{message}</p>
      {children}
    </div>
  );
}
