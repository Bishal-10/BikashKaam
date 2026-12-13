export function JobCardSkeleton() {
  return (
    <div className="bg-white border border-[#DCE3ED] rounded-[16px] p-5 animate-pulse">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-slate-200" />
          <div className="space-y-2">
            <div className="h-4 w-40 bg-slate-200 rounded" />
            <div className="h-3 w-28 bg-slate-100 rounded" />
          </div>
        </div>
        <div className="w-8 h-8 rounded-full bg-slate-100" />
      </div>
      <div className="mt-4 flex gap-2">
        <div className="h-6 w-20 bg-slate-100 rounded-full" />
        <div className="h-6 w-24 bg-slate-100 rounded-full" />
      </div>
      <div className="mt-4 pt-4 border-t border-slate-100 flex justify-between items-center">
        <div className="h-4 w-28 bg-slate-200 rounded" />
        <div className="h-9 w-24 bg-slate-200 rounded-full" />
      </div>
    </div>
  );
}

export function LoadingSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {Array.from({ length: count }).map((_, i) => (
        <JobCardSkeleton key={i} />
      ))}
    </div>
  );
}
