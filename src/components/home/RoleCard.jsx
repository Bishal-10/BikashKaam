import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export function RoleCard({
  icon: Icon,
  iconBgClass,
  title,
  nepaliSubtitle,
  description,
  buttonText,
  buttonColorClass,
  borderClass = 'border-[#DCE3ED] hover:border-[#073D91]/50',
  to,
}) {
  const navigate = useNavigate();

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => navigate(to)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          navigate(to);
        }
      }}
      className={`group cursor-pointer bg-white rounded-[16px] border ${borderClass} p-5 sm:p-6 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between text-left h-full`}
    >
      <div>
        <div
          className={`w-12 h-12 rounded-[12px] flex items-center justify-center mb-4 ${iconBgClass}`}
        >
          <Icon className="w-6 h-6" aria-hidden="true" />
        </div>
        <h2 className="text-[19px] sm:text-[20px] font-bold text-[#102B57] leading-snug">
          {title}
        </h2>
        <p className="text-sm font-semibold font-nepali text-[#E0113F] mt-1">
          {nepaliSubtitle}
        </p>
        <p className="text-[14px] text-[#64748B] leading-relaxed mt-2.5">
          {description}
        </p>
      </div>

      <div className="mt-5 pt-2">
        <span
          className={`w-full min-h-[44px] px-4 py-2.5 rounded-full text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors ${buttonColorClass}`}
        >
          <span>{buttonText}</span>
          <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </span>
      </div>
    </div>
  );
}
