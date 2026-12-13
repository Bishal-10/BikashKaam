import { CheckCircle2 } from 'lucide-react';

export function TrustBadge({ label }) {
  return (
    <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#E8F7EF] border border-[#B5DFCA] text-[#166047] text-xs sm:text-[13px] font-medium">
      <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
