import { Info } from 'lucide-react';

export function DemoBanner({ message = 'Interactive Frontend Demo: All listings, profiles, and submissions use fictional sample data stored locally in your browser.' }) {
  return (
    <div className="bg-[#EAF1FC] border border-[#DCE3ED] rounded-[12px] px-4 py-2.5 flex items-start sm:items-center gap-2.5 text-xs sm:text-sm text-[#102B57]">
      <Info className="w-4 h-4 text-[#073D91] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}
