import { Globe } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export function LanguageSelector({ className = '' }) {
  const { language, setLanguage } = useApp();

  return (
    <div
      className={`inline-flex items-center bg-[#F5F7FB] border border-[#DCE3ED] rounded-[10px] p-0.5 ${className}`}
      role="group"
      aria-label="Language selection"
    >
      <span className="px-2 text-[#64748B] hidden sm:inline-flex items-center" aria-hidden="true">
        <Globe className="w-3.5 h-3.5" />
      </span>
      <button
        type="button"
        onClick={() => setLanguage('en')}
        className={`min-h-[34px] px-2.5 py-1 rounded-[8px] text-xs font-semibold transition-colors ${
          language === 'en'
            ? 'bg-[#102B57] text-white'
            : 'text-[#64748B] hover:text-[#102B57]'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLanguage('ne')}
        className={`min-h-[34px] px-2.5 py-1 rounded-[8px] text-xs font-semibold font-nepali transition-colors ${
          language === 'ne'
            ? 'bg-[#102B57] text-white'
            : 'text-[#64748B] hover:text-[#102B57]'
        }`}
      >
        नेपाली
      </button>
    </div>
  );
}
