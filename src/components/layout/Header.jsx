import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { BikashKaamCompactLogo } from '../../assets/branding/BikashKaamLogo';
import { CountrySelector } from './CountrySelector';
import { LanguageSelector } from './LanguageSelector';
import { Navbar } from './Navbar';
import { MobileMenu } from './MobileMenu';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white border-b-2 border-[#E0113F] shadow-header">
      <div className="bk-container">
        {/* First Row: Logo on left, Country & Currency dropdown on right */}
        <div className="flex items-center justify-between gap-3 py-2.5">
          <Link
            to="/"
            className="inline-flex items-center focus-visible:rounded-lg shrink-0"
            aria-label="BikashKaam Home"
          >
            <BikashKaamCompactLogo className="w-[110px] sm:w-[130px] h-auto" />
          </Link>

          <div className="flex items-center gap-2.5">
            <LanguageSelector className="hidden sm:inline-flex" />
            <CountrySelector className="w-[175px] sm:w-[220px]" />

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden min-w-[44px] min-h-[44px] rounded-[10px] border border-[#DCE3ED] bg-white hover:bg-[#F5F7FB] text-[#102B57] flex items-center justify-center transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Second Row: Horizontal desktop navigation */}
        <Navbar />
      </div>

      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </header>
  );
}
