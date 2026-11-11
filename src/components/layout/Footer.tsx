import { Link } from 'react-router-dom';
import { Twitter, Linkedin, Youtube, Mail } from 'lucide-react';
import Logo from '@/components/ui/Logo';

const footerSections = [
  {
    title: 'Platform',
    links: [
      { label: 'SAT Preparation', path: '/sat' },
      { label: 'IELTS Preparation', path: '/ielts' },
      { label: 'AI Tutor', path: '/ai-tutor' },
      { label: 'Universities', path: '/universities' },
      { label: 'Pricing', path: '/pricing' },
      { label: 'Student Reviews', path: '/reviews' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-navy-700 text-navy-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <Logo variant="light" size="md" />
            <p className="mt-4 text-sm text-navy-200 max-w-sm leading-relaxed">
              Prepare smarter for the SAT and IELTS with personalized learning, AI-powered assistance, and practical exercises.
            </p>
            <p className="mt-4 text-sm font-display font-bold gradient-text">
              LEARN SMARTER. SCORE HIGHER.
            </p>
            <div className="flex items-center gap-3 mt-6">
              {[Twitter, Linkedin, Youtube, Mail].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-navy-600 hover:bg-electric-500 flex items-center justify-center transition-colors duration-200"
                  aria-label="Social link"
                >
                  <Icon className="w-4 h-4 text-white" />
                </a>
              ))}
            </div>
          </div>

          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="text-sm font-semibold text-white mb-4">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="text-sm text-navy-200 hover:text-electric-300 transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-navy-600 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-navy-300">
            © {new Date().getFullYear()} SCORELY. All rights reserved.
          </p>
          <p className="text-xs text-navy-300">
            SAT® is a trademark registered by the College Board, which is not affiliated with, and does not endorse, this product.
            IELTS® is a registered trademark of IDP Education Australia. SCORELY is not affiliated with or endorsed by these organizations.
          </p>
        </div>
      </div>
    </footer>
  );
}
