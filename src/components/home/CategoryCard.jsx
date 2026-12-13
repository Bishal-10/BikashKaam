import { Link } from 'react-router-dom';
import {
  Hammer,
  HardHat,
  Stethoscope,
  Laptop,
  Landmark,
  Building2,
  GraduationCap,
  UtensilsCrossed,
  Megaphone,
  Truck,
  Factory,
  Sprout,
  Cpu,
  Palette,
  Shield,
  Scale,
  HeartHandshake,
  Globe,
  ChevronRight,
} from 'lucide-react';

const ICON_MAP = {
  Hammer,
  HardHat,
  Stethoscope,
  Laptop,
  Landmark,
  Building2,
  GraduationCap,
  UtensilsCrossed,
  Megaphone,
  Truck,
  Factory,
  Sprout,
  Cpu,
  Palette,
  Shield,
  Scale,
  HeartHandshake,
  Globe,
};

export function CategoryCard({ category, jobCount }) {
  const Icon = ICON_MAP[category.icon] || Globe;

  return (
    <Link
      to={`/jobs?category=${encodeURIComponent(category.name)}`}
      className="group bg-white border border-[#DCE3ED] hover:border-[#073D91] rounded-[14px] p-4 sm:p-5 shadow-card hover:shadow-card-hover transition-all duration-200 flex items-center justify-between gap-3"
    >
      <div className="flex items-center gap-3.5 min-w-0">
        <div
          className={`w-11 h-11 rounded-[12px] flex items-center justify-center shrink-0 ${category.color}`}
        >
          <Icon className="w-5 h-5" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <h3 className="text-[15px] sm:text-base font-semibold text-[#102B57] group-hover:text-[#073D91] transition-colors truncate">
            {category.name}
          </h3>
          <p className="text-xs sm:text-[13px] text-[#64748B] mt-0.5">
            {jobCount} {jobCount === 1 ? 'available job' : 'available jobs'}
          </p>
        </div>
      </div>

      <ChevronRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#073D91] group-hover:translate-x-0.5 transition-all shrink-0" />
    </Link>
  );
}
