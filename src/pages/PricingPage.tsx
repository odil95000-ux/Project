import { Check, X, Sparkles, Zap, Crown, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Badge from '@/components/ui/Badge';

const freeFeatures = [
  { text: 'Limited SAT practice', included: true },
  { text: 'Limited IELTS practice', included: true },
  { text: 'Basic dashboard', included: true },
  { text: 'Basic study planner', included: true },
  { text: 'Limited AI Tutor access', included: true },
  { text: 'University exploration', included: true },
  { text: 'Expanded SAT practice library', included: false },
  { text: 'Expanded IELTS practice library', included: false },
  { text: 'More AI Tutor requests', included: false },
  { text: 'Advanced performance analytics', included: false },
  { text: 'Personalized study plans', included: false },
  { text: 'IELTS Writing feedback', included: false },
  { text: 'IELTS Speaking practice', included: false },
  { text: 'Detailed explanations', included: false },
  { text: 'Advanced progress tracking', included: false },
];

const premiumFeatures = [
  { text: 'Expanded SAT practice library', included: true },
  { text: 'Expanded IELTS practice library', included: true },
  { text: 'More AI Tutor requests', included: true },
  { text: 'Advanced performance analytics', included: true },
  { text: 'Personalized study plans', included: true },
  { text: 'IELTS Writing feedback', included: true },
  { text: 'IELTS Speaking practice', included: true },
  { text: 'Detailed explanations', included: true },
  { text: 'Advanced progress tracking', included: true },
  { text: 'Limited SAT practice', included: true },
  { text: 'Limited IELTS practice', included: true },
  { text: 'Basic dashboard', included: true },
  { text: 'Basic study planner', included: true },
  { text: 'Limited AI Tutor access', included: true },
  { text: 'University exploration', included: true },
];

export default function PricingPage() {
  return (
    <div className="pt-20 lg:pt-24 bg-light-gray min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <Badge variant="violet" className="mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Pricing
          </Badge>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-navy-700">
            Choose your <span className="gradient-text">learning plan</span>
          </h1>
          <p className="mt-4 text-lg text-navy-400">
            Start free, upgrade when you're ready. No hidden fees, cancel anytime.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-12">
          {/* Free Plan */}
          <div className="card p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-navy-50 flex items-center justify-center">
                <Zap className="w-6 h-6 text-navy-500" />
              </div>
              <div>
                <h3 className="text-xl font-display font-bold text-navy-700">Free Plan</h3>
                <p className="text-xs text-navy-400">Get started at no cost</p>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-display font-extrabold text-navy-700">$0</span>
                <span className="text-navy-400">/month</span>
              </div>
              <p className="text-sm text-navy-400 mt-1">Free forever</p>
            </div>

            <Link to="/signup" className="btn-secondary w-full mb-6">
              Get Started Free
            </Link>

            <div className="space-y-3">
              {freeFeatures.map((feature, i) => (
                <div key={i} className="flex items-center gap-3">
                  {feature.included ? (
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                  ) : (
                    <X className="w-5 h-5 text-navy-200 flex-shrink-0" />
                  )}
                  <span className={`text-sm ${feature.included ? 'text-navy-600' : 'text-navy-300'}`}>
                    {feature.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Premium Plan */}
          <div className="card p-8 relative border-2 border-violet-300 shadow-glow-violet">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <Badge variant="violet" className="bg-gradient-to-r from-electric-500 to-violet-500 text-white shadow-glow">
                <Crown className="w-3.5 h-3.5" />
                SPECIAL LAUNCH PRICE
              </Badge>
            </div>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-electric-500 to-violet-500 flex items-center justify-center">
                <Crown className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-display font-bold text-navy-700">Premium Plan</h3>
                <p className="text-xs text-navy-400">Everything you need to succeed</p>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-baseline gap-2">
                <span className="text-lg text-navy-300 line-through">$9.90</span>
                <span className="text-4xl font-display font-extrabold gradient-text">$7.70</span>
                <span className="text-navy-400">/month</span>
              </div>
              <p className="text-sm text-violet-600 font-medium mt-1">Save $2.20/month during launch</p>
            </div>

            <button disabled className="btn-primary w-full mb-6 opacity-90 cursor-not-allowed">
              Upgrade to Premium
              <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-xs text-center text-navy-400 -mt-4 mb-6">
              Payment integration coming soon
            </p>

            <div className="space-y-3">
              {premiumFeatures.map((feature, i) => (
                <div key={i} className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-sm text-navy-600">{feature.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Comparison note */}
        <div className="max-w-4xl mx-auto card p-6">
          <h3 className="text-lg font-display font-bold text-navy-700 mb-3">Plan Comparison</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-navy-100">
                  <th className="text-left py-3 font-semibold text-navy-600">Feature</th>
                  <th className="text-center py-3 font-semibold text-navy-600">Free</th>
                  <th className="text-center py-3 font-semibold text-violet-600">Premium</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: 'SAT Practice Questions', free: 'Limited', premium: 'Full library' },
                  { feature: 'IELTS Practice', free: 'Limited', premium: 'Full library' },
                  { feature: 'AI Tutor', free: 'Limited requests', premium: 'More requests' },
                  { feature: 'Performance Analytics', free: 'Basic', premium: 'Advanced' },
                  { feature: 'Study Planner', free: 'Basic', premium: 'Personalized' },
                  { feature: 'IELTS Writing Feedback', free: '—', premium: 'Included' },
                  { feature: 'IELTS Speaking Practice', free: '—', premium: 'Included' },
                  { feature: 'Detailed Explanations', free: '—', premium: 'Included' },
                  { feature: 'Progress Tracking', free: 'Basic', premium: 'Advanced' },
                  { feature: 'University Exploration', free: 'Included', premium: 'Included' },
                  { feature: 'Price', free: '$0/mo', premium: '$7.70/mo' },
                ].map((row, i) => (
                  <tr key={i} className="border-b border-navy-50">
                    <td className="py-3 text-navy-600">{row.feature}</td>
                    <td className="text-center py-3 text-navy-400">{row.free}</td>
                    <td className="text-center py-3 text-violet-600 font-medium">{row.premium}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="text-center text-xs text-navy-400 mt-8 max-w-2xl mx-auto">
          Prices are displayed for informational purposes. Payment integration will be added in a future update.
          We will never claim a payment has succeeded unless a payment provider confirms it.
        </p>
      </div>
    </div>
  );
}
