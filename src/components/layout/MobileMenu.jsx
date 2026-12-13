import { useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, LayoutDashboard } from 'lucide-react';
import { NAV_ITEMS } from './Navbar';
import { CountrySelector } from './CountrySelector';
import { LanguageSelector } from './LanguageSelector';
import { BikashKaamCompactLogo } from '../../assets/branding/BikashKaamLogo';
import { useApp } from '../../context/AppContext';

export function MobileMenu({ isOpen, onClose }) {
  const { demoRole, language } = useApp();

  useEffect(() => {
    if (!isOpen) return;
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const dashboardRoute =
    demoRole?.role === 'employer'
      ? '/employer/dashboard'
      : demoRole?.role === 'admin'
        ? '/admin/dashboard'
        : '/seeker/dashboard';

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-[#0B234A]/50 backdrop-blur-[2px]"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.24 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-[320px] bg-white shadow-2xl flex flex-col border-l border-[#DCE3ED]"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#DCE3ED]">
              <Link to="/" onClick={onClose}>
                <BikashKaamCompactLogo className="w-[118px] h-auto" />
              </Link>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close mobile menu"
                className="min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center text-[#102B57] bg-[#F5F7FB] hover:bg-[#EAF1FC] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto flex-1 space-y-5">
              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                  Country & Language
                </p>
                <CountrySelector className="w-full" />
                <LanguageSelector className="w-full justify-center" />
              </div>

              <nav aria-label="Mobile links" className="space-y-1">
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `min-h-[44px] px-4 py-2.5 rounded-[10px] flex items-center justify-between text-[15px] font-semibold transition-colors ${
                        isActive
                          ? 'bg-[#102B57] text-white'
                          : 'text-[#1E293B] hover:bg-[#EAF1FC] hover:text-[#102B57]'
                      }`
                    }
                  >
                    <span>{language === 'ne' ? item.nepaliLabel : item.label}</span>
                  </NavLink>
                ))}
              </nav>
            </div>

            <div className="p-5 border-t border-[#DCE3ED] space-y-2.5 bg-[#F5F7FB]">
              {demoRole ? (
                <Link
                  to={dashboardRoute}
                  onClick={onClose}
                  className="w-full min-h-[46px] rounded-full bg-[#102B57] text-white font-semibold text-sm flex items-center justify-center gap-2"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Open {demoRole.role} Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={onClose}
                    className="w-full min-h-[46px] rounded-full bg-[#E0113F] hover:bg-[#BD0D32] text-white font-semibold text-sm flex items-center justify-center"
                  >
                    Sign In / Register
                  </Link>
                  <Link
                    to="/admin/login"
                    onClick={onClose}
                    className="w-full min-h-[44px] rounded-full bg-white border border-[#DCE3ED] text-[#102B57] font-semibold text-sm flex items-center justify-center"
                  >
                    Management Demo Login
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
