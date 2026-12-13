import { Link } from 'react-router-dom';
import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';
import toast from 'react-hot-toast';
import { BikashKaamFooterLogo } from '../../assets/branding/BikashKaamLogo';

export function Footer() {
  const handleSocialDemo = (platform) => {
    toast(`${platform} link placeholder — BikashKaam is a frontend demo.`);
  };

  return (
    <footer className="bg-[#102B57] text-white mt-16 border-t-4 border-[#E0113F]">
      <div className="bk-container py-12 sm:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <Link to="/" className="inline-block">
              <BikashKaamFooterLogo />
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed">
              BikashKaam connects Nepali talent with employment opportunities across Nepal and
              around the world.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              {[
                { name: 'Facebook', Icon: Facebook },
                { name: 'Instagram', Icon: Instagram },
                { name: 'LinkedIn', Icon: Linkedin },
                { name: 'YouTube', Icon: Youtube },
              ].map(({ name, Icon }) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => handleSocialDemo(name)}
                  aria-label={`BikashKaam ${name} (Demo)`}
                  className="w-10 h-10 rounded-full bg-[#0B234A] hover:bg-[#E0113F] text-slate-200 hover:text-white flex items-center justify-center transition-colors border border-white/10"
                >
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>

          {/* Column 2: Explore */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/jobs" className="hover:text-white transition-colors">
                  Find Jobs
                </Link>
              </li>
              <li>
                <Link to="/events" className="hover:text-white transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link to="/post-job" className="hover:text-white transition-colors">
                  Post a Job
                </Link>
              </li>
              <li>
                <Link to="/advertise" className="hover:text-white transition-colors">
                  Advertise With Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Support */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Support
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link to="/help" className="hover:text-white transition-colors">
                  Help &amp; Support
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-white transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-white transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link to="/cookie-policy" className="hover:text-white transition-colors">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link to="/anti-scam" className="hover:text-white transition-colors">
                  Anti-Scam Information
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Accounts */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Accounts
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link to="/login?role=seeker" className="hover:text-white transition-colors">
                  Job Seeker Login
                </Link>
              </li>
              <li>
                <Link to="/login?role=employer" className="hover:text-white transition-colors">
                  Employer Login
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-white transition-colors">
                  Create Account
                </Link>
              </li>
              <li>
                <Link to="/admin/login" className="hover:text-white transition-colors">
                  Management Login
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Divider & Copyright */}
        <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-slate-300">
          <p>© 2026 BikashKaam. All rights reserved.</p>
          <p className="text-slate-400 text-center sm:text-right">
            Frontend Recruitment Marketplace Demo · Fictional sample data only
          </p>
        </div>
      </div>
    </footer>
  );
}
