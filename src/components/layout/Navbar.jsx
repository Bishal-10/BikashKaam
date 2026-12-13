import { NavLink, Link } from 'react-router-dom';
import { LayoutDashboard } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const NAV_ITEMS = [
  { label: 'Home', nepaliLabel: 'गृहपृष्ठ', to: '/' },
  { label: 'About Us', nepaliLabel: 'हाम्रो बारेमा', to: '/about' },
  { label: 'Find Jobs', nepaliLabel: 'काम खोज्नुहोस्', to: '/jobs' },
  { label: 'Events', nepaliLabel: 'कार्यक्रमहरू', to: '/events' },
  { label: 'Post a Job', nepaliLabel: 'काम पोस्ट गर्नुहोस्', to: '/post-job' },
  { label: 'Advertise With Us', nepaliLabel: 'विज्ञापन', to: '/advertise' },
  { label: 'Help & Support', nepaliLabel: 'सहयोग', to: '/help' },
  { label: 'Contact Us', nepaliLabel: 'सम्पर्क', to: '/contact' },
];

export function Navbar() {
  const { demoRole, language } = useApp();

  const dashboardRoute =
    demoRole?.role === 'employer'
      ? '/employer/dashboard'
      : demoRole?.role === 'admin'
        ? '/admin/dashboard'
        : '/seeker/dashboard';

  return (
    <nav
      aria-label="Main navigation"
      className="hidden lg:flex items-center justify-between gap-2 pt-2 pb-2.5 border-t border-[#F0F4FB]"
    >
      <div className="flex items-center flex-wrap gap-1">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `px-3.5 py-2 rounded-full text-[14px] font-semibold transition-all duration-150 whitespace-nowrap ${
                isActive
                  ? 'bg-[#102B57] text-white shadow-sm'
                  : 'text-[#1E293B] hover:text-[#102B57] hover:bg-[#EAF1FC]'
              }`
            }
          >
            {language === 'ne' ? item.nepaliLabel : item.label}
          </NavLink>
        ))}
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {demoRole ? (
          <Link
            to={dashboardRoute}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#102B57] hover:bg-[#0B234A] text-white text-[14px] font-semibold transition-colors shadow-sm whitespace-nowrap"
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Dashboard</span>
          </Link>
        ) : (
          <Link
            to="/login"
            className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-[#E0113F] hover:bg-[#BD0D32] text-white text-[14px] font-semibold transition-colors shadow-sm whitespace-nowrap"
          >
            {language === 'ne' ? 'साइन इन / दर्ता' : 'Sign In / Register'}
          </Link>
        )}
      </div>
    </nav>
  );
}
