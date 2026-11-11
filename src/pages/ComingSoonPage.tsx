import { Link } from 'react-router-dom';
import { Construction, ArrowLeft, Sparkles } from 'lucide-react';
import Badge from '@/components/ui/Badge';

interface ComingSoonPageProps {
  title: string;
  description: string;
  features: string[];
  badge?: string;
  icon?: typeof Construction;
}

export default function ComingSoonPage({ title, description, features, badge = 'Coming Soon', icon: Icon = Construction }: ComingSoonPageProps) {
  return (
    <div className="pt-20 lg:pt-24 bg-light-gray min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-navy-400 hover:text-electric-600 mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <div className="card p-8 lg:p-12 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-electric-500 to-violet-500 mb-6">
            <Icon className="w-10 h-10 text-white" />
          </div>

          <Badge variant="warning" className="mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            {badge}
          </Badge>

          <h1 className="text-3xl lg:text-4xl font-display font-extrabold text-navy-700 mb-4">{title}</h1>
          <p className="text-navy-400 leading-relaxed max-w-xl mx-auto mb-8">{description}</p>

          <div className="text-left max-w-md mx-auto">
            <p className="text-sm font-semibold text-navy-600 mb-4 text-center">Planned Features</p>
            <div className="space-y-3">
              {features.map((feature, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-navy-50/50">
                  <div className="w-2 h-2 rounded-full bg-gradient-to-r from-electric-500 to-violet-500 mt-2 flex-shrink-0" />
                  <p className="text-sm text-navy-600">{feature}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 p-4 rounded-xl bg-amber-50 border border-amber-100">
            <p className="text-xs text-amber-700">
              This feature is part of our development roadmap and will be available in a future update.
            </p>
          </div>

          <Link to="/signup" className="btn-primary mt-8">
            Get Started with Phase 1
            <ArrowLeft className="w-4 h-4 rotate-180" />
          </Link>
        </div>
      </div>
    </div>
  );
}
