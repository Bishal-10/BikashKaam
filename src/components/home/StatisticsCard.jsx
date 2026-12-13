import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

function AnimatedNumber({ value }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(prefersReduced ? value : 0);

  useEffect(() => {
    if (!isInView) return;
    if (prefersReduced || typeof value !== 'number') {
      setDisplay(value);
      return;
    }

    let frameId;
    const duration = 650;
    const start = performance.now();

    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, value, prefersReduced]);

  return (
    <span ref={ref}>
      {typeof display === 'number' ? display.toLocaleString('en-US') : display}
    </span>
  );
}

export function StatisticsCard({ value, label, variant = 'navy' }) {
  if (variant === 'white') {
    return (
      <div className="bg-white border border-[#DCE3ED] rounded-[12px] px-4 py-3.5 text-center shadow-card">
        <div className="text-xl sm:text-2xl font-extrabold text-[#102B57]">
          {typeof value === 'number' ? <AnimatedNumber value={value} /> : value}
        </div>
        <div className="text-xs sm:text-[13px] font-medium text-[#64748B] mt-0.5">
          {label}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#102B57] rounded-[14px] h-[100px] px-4 flex flex-col items-center justify-center text-center shadow-card border border-[#0B234A]">
      <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
        {typeof value === 'number' ? <AnimatedNumber value={value} /> : value}
      </div>
      <div className="text-xs sm:text-sm font-medium text-[#BFDBFE] mt-1">
        {label}
      </div>
    </div>
  );
}
