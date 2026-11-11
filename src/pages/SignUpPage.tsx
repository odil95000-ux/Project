import { useState, FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, ArrowRight, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import Logo from '@/components/ui/Logo';
import Spinner from '@/components/ui/Spinner';

export default function SignUpPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      setLoading(false);
      return;
    }

    const { error: signUpError } = await signUp(email, password, fullName);
    if (signUpError) {
      setError(signUpError);
      setLoading(false);
      return;
    }

    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex">
      {/* Left side - form */}
      <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 lg:px-8 bg-white">
        <div className="w-full max-w-md mx-auto">
          <div className="mb-8">
            <Logo size="md" />
          </div>

          <h1 className="text-3xl font-display font-extrabold text-navy-700 mb-2">Create your account</h1>
          <p className="text-navy-400 mb-8">Start learning smarter today. It's free.</p>

          {error && (
            <div className="mb-6 flex items-start gap-3 p-4 rounded-xl bg-red-50 border border-red-100">
              <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-navy-600 mb-2">Full Name</label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-navy-300" />
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                  className="input-field pl-12"
                  placeholder="Sarah Khan"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-navy-600 mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-navy-300" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="input-field pl-12"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-navy-600 mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-navy-300" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  className="input-field pl-12"
                  placeholder="At least 6 characters"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3.5"
            >
              {loading ? <Spinner size="sm" /> : (
                <>
                  Create Account
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-navy-400">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-electric-600 hover:text-electric-700">
              Sign in
            </Link>
          </p>

          <div className="mt-8 p-4 rounded-xl bg-navy-50 border border-navy-100">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-navy-400">
                By signing up, you agree to our Terms of Service and Privacy Policy. Your data is private and secure.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right side - visual */}
      <div className="hidden lg:flex flex-1 bg-navy-700 relative items-center justify-center p-12">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="absolute top-1/4 -right-32 w-96 h-96 bg-electric-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -left-32 w-96 h-96 bg-violet-500/20 rounded-full blur-3xl" />
        <div className="relative max-w-md text-center">
          <h2 className="text-4xl font-display font-extrabold text-white leading-tight">
            Learn Smarter.<br />
            <span className="gradient-text">Score Higher.</span>
          </h2>
          <p className="mt-6 text-navy-100 text-lg leading-relaxed">
            Join students around the world preparing for the SAT and IELTS with AI-powered learning.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-4">
            <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
              <p className="text-3xl font-display font-extrabold text-white">Original</p>
              <p className="text-sm text-navy-200 mt-1">Practice Questions</p>
            </div>
            <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
              <p className="text-3xl font-display font-extrabold text-white">AI-Powered</p>
              <p className="text-sm text-navy-200 mt-1">Learning Tools</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
