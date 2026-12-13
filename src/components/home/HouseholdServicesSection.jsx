import { Link } from 'react-router-dom';
import {
  Sparkles,
  Baby,
  HeartPulse,
  ChefHat,
  Flower2,
  Wrench,
  Zap,
  Paintbrush,
  BookOpen,
  Car,
  Hammer,
  PackageOpen,
  ArrowRight,
} from 'lucide-react';
import { HOUSEHOLD_SERVICES } from '../../data/householdServices';

const SERVICE_ICONS = {
  Sparkles,
  Baby,
  HeartPulse,
  ChefHat,
  Flower2,
  Wrench,
  Zap,
  Paintbrush,
  BookOpen,
  Car,
  Hammer,
  PackageOpen,
};

export function HouseholdServicesSection() {
  return (
    <section className="py-14 sm:py-16 bg-white border-t border-[#DCE3ED]">
      <div className="bk-container">
        <div className="text-center max-w-2xl mx-auto mb-9">
          <h2 className="text-[24px] sm:text-[28px] font-bold text-[#102B57]">
            For Individuals &amp; Household Help
          </h2>
          <p className="text-[15px] text-[#64748B] mt-1.5">
            Find suitable help for your home and family.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {HOUSEHOLD_SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.icon] || Sparkles;
            return (
              <div
                key={service.id}
                className="bg-white border border-[#DCE3ED] hover:border-[#E0113F]/50 rounded-[14px] p-4 sm:p-5 shadow-card hover:shadow-card-hover transition-all duration-200 flex flex-col justify-between gap-4"
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-[12px] bg-[#EAF1FC] text-[#102B57] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-semibold text-[#102B57]">
                      {service.title}
                    </h3>
                    <p className="text-xs font-nepali text-[#E0113F] font-medium">
                      {service.nepaliTitle}
                    </p>
                    <p className="text-[13px] text-[#64748B] mt-1 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#F0F4FB] text-xs font-semibold">
                  <Link
                    to={`/jobs?category=${encodeURIComponent(service.category)}`}
                    className="text-[#073D91] hover:underline inline-flex items-center gap-1 min-h-[36px]"
                  >
                    Browse Workers
                  </Link>
                  <Link
                    to={`/post-job?title=${encodeURIComponent(service.defaultJobTitle)}&category=${encodeURIComponent(service.category)}`}
                    className="text-[#E0113F] hover:text-[#BD0D32] inline-flex items-center gap-1 min-h-[36px]"
                  >
                    Hire Help <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
