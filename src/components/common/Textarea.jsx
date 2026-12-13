import { forwardRef } from 'react';

export const Textarea = forwardRef(function Textarea(
  { label, error, className = '', id, required, rows = 4, ...props },
  ref
) {
  const areaId = id || props.name;
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={areaId}
          className="block text-sm font-semibold text-[#102B57] mb-1.5"
        >
          {label} {required && <span className="text-[#E0113F]">*</span>}
        </label>
      )}
      <textarea
        ref={ref}
        id={areaId}
        rows={rows}
        className={`w-full rounded-[10px] border bg-white px-3.5 py-2.5 text-[15px] text-[#1E293B] placeholder:text-[#94A3B8] transition-colors focus:border-[#073D91] focus:ring-2 focus:ring-[#073D91]/15 focus:outline-none ${
          error ? 'border-[#E0113F]' : 'border-[#D9DEE7]'
        } ${className}`}
        {...props}
      />
      {error && (
        <p className="mt-1 text-xs font-medium text-[#E0113F]" role="alert">
          {error}
        </p>
      )}
    </div>
  );
});
