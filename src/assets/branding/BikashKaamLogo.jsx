import compactLogoUrl from './compact-logo.svg';
import heroLogoUrl from './hero-logo.svg';

export function BikashKaamCompactLogo({ className = 'w-[125px] h-auto' }) {
  return (
    <img
      src={compactLogoUrl}
      alt="BikashKaam - Nepal's Job & Hiring Marketplace"
      className={className}
    />
  );
}

export function BikashKaamHeroLogo({ className = 'w-[280px] sm:w-[380px] md:w-[500px] h-auto' }) {
  return (
    <img
      src={heroLogoUrl}
      alt="BikashKaam (विकासकाम) - Himalayan Job & Hiring Marketplace"
      className={className}
    />
  );
}

export function BikashKaamFooterLogo({ className = 'w-[165px] h-auto' }) {
  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 56 44" className="w-11 h-9 shrink-0" fill="none" aria-hidden="true">
        <circle cx="33" cy="14" r="7.5" fill="#E0113F" />
        <path d="M5 35L19 14L27 25L36 11L50 35H5Z" fill="#1E3A6E" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="1.2" />
        <path d="M19 14L23 20L19.5 18.5L16 20.5L19 14Z" fill="#FFFFFF" />
        <path d="M36 11L40.5 18.5L36.5 17L32.5 19L36 11Z" fill="#FFFFFF" />
        <path d="M4 39C16 35 38 35 52 39" stroke="#E0113F" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      <div className="leading-none">
        <div className="text-[22px] font-extrabold tracking-tight">
          <span className="text-white">Bikash</span>
          <span className="text-[#FF3B66]">Kaam</span>
        </div>
        <div className="text-[11px] text-slate-300 font-nepali mt-0.5">विकासकाम</div>
      </div>
    </div>
  );
}
