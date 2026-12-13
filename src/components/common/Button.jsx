import { forwardRef } from 'react';

const VARIANTS = {
  navy: 'bg-[#102B57] hover:bg-[#0B234A] text-white shadow-sm',
  royal: 'bg-[#073D91] hover:bg-[#063278] text-white shadow-sm',
  crimson: 'bg-[#E0113F] hover:bg-[#BD0D32] text-white shadow-sm',
  outline: 'bg-white border border-[#DCE3ED] hover:border-[#102B57] text-[#102B57]',
  ghost: 'bg-transparent hover:bg-[#EAF1FC] text-[#102B57]',
  danger: 'bg-red-600 hover:bg-red-700 text-white shadow-sm',
};

const SIZES = {
  sm: 'min-h-[38px] px-4 py-1.5 text-sm',
  md: 'min-h-[44px] px-5 py-2.5 text-[15px]',
  lg: 'min-h-[48px] px-6 py-3 text-base',
};

export const Button = forwardRef(function Button(
  {
    children,
    variant = 'navy',
    size = 'md',
    pill = true,
    className = '',
    type = 'button',
    ...props
  },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      className={`inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${
        pill ? 'rounded-full' : 'rounded-[10px]'
      } ${VARIANTS[variant] || VARIANTS.navy} ${SIZES[size] || SIZES.md} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
});
