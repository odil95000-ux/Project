import { Link } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';

interface LogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
}

export default function Logo({ variant = 'dark', size = 'md' }: LogoProps) {
  const textColor = variant === 'light' ? 'text-white' : 'text-navy-700';
  const iconBg = 'bg-gradient-to-br from-electric-500 to-violet-500';

  const sizes = {
    sm: { icon: 'w-8 h-8', iconInner: 'w-4 h-4', text: 'text-lg' },
    md: { icon: 'w-10 h-10', iconInner: 'w-5 h-5', text: 'text-xl' },
    lg: { icon: 'w-12 h-12', iconInner: 'w-6 h-6', text: 'text-2xl' },
  };

  const s = sizes[size];

  return (
    <Link to="/" className="flex items-center gap-2.5 group">
      <div className={`${s.icon} ${iconBg} rounded-xl flex items-center justify-center shadow-glow group-hover:shadow-glow-violet transition-shadow duration-300`}>
        <GraduationCap className={`${s.iconInner} text-white`} strokeWidth={2.5} />
      </div>
      <span className={`${s.text} font-display font-extrabold ${textColor} tracking-tight`}>
        SCORELY
      </span>
    </Link>
  );
}
