import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useApp } from '../../context/AppContext';

export function CountrySelector({ className = 'w-[220px]' }) {
  const { countries, selectedCountry, setSelectedCountryCode } = useApp();
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, []);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Select country and currency"
        className="w-full min-h-[42px] px-3.5 py-2 bg-white border border-[#DCE3ED] hover:border-[#102B57] rounded-[10px] flex items-center justify-between gap-2 text-sm font-semibold text-[#102B57] transition-colors shadow-sm"
      >
        <span className="flex items-center gap-2 truncate">
          <span className="text-base leading-none" aria-hidden="true">
            {selectedCountry.flag}
          </span>
          <span className="truncate">
            {selectedCountry.name} · {selectedCountry.currency}
          </span>
        </span>
        <ChevronDown
          className={`w-4 h-4 text-[#64748B] shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.15 }}
            role="listbox"
            aria-label="Available countries"
            className="absolute right-0 mt-1.5 w-full min-w-[220px] bg-white border border-[#DCE3ED] rounded-[12px] shadow-card-hover py-1.5 z-50"
          >
            {countries.map((country) => {
              const isSelected = country.id === selectedCountry.id;
              return (
                <li key={country.id}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      setSelectedCountryCode(country.id);
                      setOpen(false);
                    }}
                    className={`w-full min-h-[40px] px-3.5 py-2 flex items-center justify-between text-left text-sm transition-colors ${
                      isSelected
                        ? 'bg-[#EAF1FC] text-[#102B57] font-semibold'
                        : 'text-[#1E293B] hover:bg-[#F5F7FB]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="text-base" aria-hidden="true">
                        {country.flag}
                      </span>
                      <span>
                        {country.name} ·{' '}
                        <span className="text-[#64748B] font-medium">{country.currency}</span>
                      </span>
                    </span>
                    {isSelected && <Check className="w-4 h-4 text-[#073D91]" />}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
