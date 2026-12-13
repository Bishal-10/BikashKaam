import { SearchX } from 'lucide-react';
import { Button } from './Button';

export function EmptyState({
  icon: Icon = SearchX,
  title = 'No matching opportunities found',
  description = 'Try clearing some filters, searching a different keyword, or switching countries.',
  actionLabel,
  onAction,
}) {
  return (
    <div className="bg-white border border-[#DCE3ED] rounded-[16px] p-8 sm:p-12 text-center shadow-card">
      <div className="w-14 h-14 mx-auto rounded-full bg-[#EAF1FC] text-[#073D91] flex items-center justify-center mb-4">
        <Icon className="w-7 h-7" aria-hidden="true" />
      </div>
      <h3 className="text-lg font-bold text-[#102B57]">{title}</h3>
      <p className="text-sm sm:text-[15px] text-[#64748B] max-w-md mx-auto mt-2">
        {description}
      </p>
      {actionLabel && onAction && (
        <div className="mt-6">
          <Button variant="royal" onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
}
