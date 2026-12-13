import { forwardRef } from 'react';

export const Select = forwardRef(function Select(
  { label, error, icon: Icon, children, className = '', id, required, ...props },
  ref
) {
  const selectId = id || props.name;
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={selectId}
          className="block text-sm font-semibold text-[#102B57] mb-1.5"
        >
          {label} {required && <span className="text-[#E0113F]">*</span>}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <Icon
            className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
        )}
        <select
          ref={ref}
          id={selectId}
          className={`w-full min-h-[46px] rounded-[10px] border bg-white text-[15px] text-[#1E293B] transition-colors focus:border-[#073D91] focus:ring-2 focus:ring-[#073D91]/15 focus:outline-none ${
            Icon ? 'pl-10 pr-8' : 'px-3.5'
          } ${error ? 'border-[#E0113F]' : 'border-[#D9DEE7]'} ${className}`}
          {...props}
        >
          {children}
        </select>
      </div>
      {error && (
        <p className="mt-1 text-xs font-medium text-[#E0113F]" role="alert">
          {error}
        </p>
      )}
    </div>
  );
});
