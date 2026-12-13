const STATUS_STYLES = {
  Applied: 'bg-blue-50 text-[#073D91] border-blue-200',
  'Under Review': 'bg-amber-50 text-amber-800 border-amber-200',
  'Pending Review': 'bg-amber-50 text-amber-800 border-amber-200',
  Shortlisted: 'bg-purple-50 text-purple-800 border-purple-200',
  'Interview Scheduled': 'bg-indigo-50 text-indigo-800 border-indigo-200',
  Scheduled: 'bg-indigo-50 text-indigo-800 border-indigo-200',
  Selected: 'bg-[#E8F7EF] text-[#166047] border-[#B5DFCA]',
  Approved: 'bg-[#E8F7EF] text-[#166047] border-[#B5DFCA]',
  Active: 'bg-[#E8F7EF] text-[#166047] border-[#B5DFCA]',
  Rejected: 'bg-red-50 text-[#BD0D32] border-red-200',
  Closed: 'bg-slate-100 text-slate-600 border-slate-300',
  'Pending Confirmation': 'bg-amber-50 text-amber-800 border-amber-200',
  Open: 'bg-amber-50 text-amber-800 border-amber-200',
  Resolved: 'bg-[#E8F7EF] text-[#166047] border-[#B5DFCA]',
};

export function StatusBadge({ status, className = '' }) {
  const style = STATUS_STYLES[status] || 'bg-slate-100 text-slate-700 border-slate-200';
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border whitespace-nowrap ${style} ${className}`}
    >
      {status}
    </span>
  );
}
