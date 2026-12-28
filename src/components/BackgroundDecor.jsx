import React from 'react';

const TONES = {
  charcoal: {
    plus: 'text-charcoal/20',
    stroke: 'text-charcoal/25',
    ring: 'border-charcoal/12',
    squircle: 'border-charcoal/15',
  },
  amber: {
    plus: 'text-accent/38',
    stroke: 'text-accent/45',
    ring: 'border-accent/26',
    squircle: 'border-accent/28 bg-accent/[0.04]',
  },
};

/** Tiny monoline plus-sign grid used as a quiet editorial texture. */
function PlusGrid({ className = '', cols = 4, rows = 4, tone = 'charcoal' }) {
  return (
    <div
      data-anim="bg-decor"
      data-bg-drift
      className={`grid gap-3 sm:gap-4 ${TONES[tone].plus} ${className}`}
      style={{ gridTemplateColumns: `repeat(${cols}, 0.85rem)` }}
      aria-hidden="true"
    >
      {Array.from({ length: cols * rows }).map((_, i) => (
        <svg key={i} viewBox="0 0 12 12" className="w-3.5 h-3.5 stroke-current" fill="none">
          <path d="M6 1v10M1 6h10" strokeWidth="1.35" strokeLinecap="round" />
        </svg>
      ))}
    </div>
  );
}

/** Six-ray monoline asterisk doodle. */
function Asterisk({ className = '', tone = 'charcoal' }) {
  return (
    <svg
      data-anim="bg-decor"
      data-bg-float
      viewBox="0 0 32 32"
      className={`w-8 h-8 stroke-current fill-none ${TONES[tone].stroke} ${className}`}
      aria-hidden="true"
    >
      <path d="M16 3v26M4.7 9.5l22.6 13M27.3 9.5L4.7 22.5" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

/** Thin crosshair mark with hollow center. */
function Crosshair({ className = '', tone = 'charcoal' }) {
  return (
    <svg
      data-anim="bg-decor"
      data-bg-float
      viewBox="0 0 36 36"
      className={`w-10 h-10 stroke-current fill-none ${TONES[tone].stroke} ${className}`}
      aria-hidden="true"
    >
      <rect x="12" y="12" width="12" height="12" strokeWidth="1.5" />
      <path d="M18 1v8M18 27v8M1 18h8M27 18h8" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/** Small cluster of amber dots with varied sizes. */
function AmberCluster({ className = '' }) {
  return (
    <div data-anim="bg-decor" data-bg-float className={`flex items-center gap-2.5 ${className}`} aria-hidden="true">
      <span className="w-2 h-2 rounded-full bg-accent/70 block" />
      <span className="w-3.5 h-3.5 rounded-full border-[1.5px] border-accent/50 block" />
      <span className="w-1.5 h-1.5 rounded-full bg-accent/45 block" />
    </div>
  );
}

/** Short amber accent bar. */
function AmberBar({ className = '' }) {
  return (
    <span
      data-anim="bg-decor"
      data-bg-drift
      className={`block h-[2px] rounded-full bg-accent/60 ${className}`}
      aria-hidden="true"
    />
  );
}

/** Rotating dashed ring outline. */
function DashedRing({ className = '', tone = 'charcoal' }) {
  return (
    <div
      data-anim="bg-decor"
      data-bg-spin
      className={`rounded-full border-[1.5px] border-dashed ${TONES[tone].ring} ${className}`}
      aria-hidden="true"
    />
  );
}

/** Rotating hollow rounded square. */
function HollowSquircle({ className = '', tone = 'charcoal' }) {
  return (
    <div
      data-anim="bg-decor"
      data-bg-spin
      className={`rounded-[22px] border-[1.5px] ${TONES[tone].squircle} ${className}`}
      aria-hidden="true"
    />
  );
}

/** Amber quarter-arc outline that spins gently with the scroll. */
function AmberArc({ className = '' }) {
  return (
    <div
      data-anim="bg-decor"
      data-bg-spin
      className={`rounded-full border-[1.5px] border-accent/35 border-b-transparent border-l-transparent ${className}`}
      aria-hidden="true"
    />
  );
}

const VARIANTS = {
  hero: (
    <>
      <PlusGrid className="hidden sm:grid absolute left-[3%] top-[12%]" />
      <DashedRing tone="amber" className="absolute -right-24 -top-24 w-[26rem] h-[26rem]" />
      <HollowSquircle className="absolute left-[7%] bottom-[22%] w-20 h-20 md:w-24 md:h-24" />
      <AmberArc className="absolute left-[26%] bottom-[9%] w-20 h-20" />
      <AmberBar className="absolute left-[43%] top-[5%] w-12" />
      <AmberCluster className="absolute right-[5%] bottom-[9%]" />
      <Asterisk tone="amber" className="absolute left-[3%] top-[40%]" />
      <Crosshair className="absolute right-[3%] top-[44%]" />
    </>
  ),
  about: (
    <>
      <PlusGrid className="hidden sm:grid absolute right-[3%] top-[12%]" />
      <DashedRing className="absolute -left-28 bottom-[-8rem] w-[25rem] h-[25rem]" />
      <HollowSquircle tone="amber" className="absolute right-[7%] bottom-[16%] w-20 h-20" />
      <AmberArc className="absolute left-[42%] top-[6%] w-16 h-16" />
      <AmberBar className="absolute left-[2%] top-[26%] w-12" />
      <AmberCluster className="absolute right-[42%] top-[7%]" />
      <Asterisk className="absolute right-[2%] top-[46%]" />
      <Crosshair tone="amber" className="absolute left-[48%] bottom-[8%]" />
    </>
  ),
  services: (
    <>
      <PlusGrid className="hidden sm:grid absolute left-[3%] top-[15%]" />
      <DashedRing tone="amber" className="absolute -right-32 bottom-[-9rem] w-[29rem] h-[29rem]" />
      <HollowSquircle className="absolute left-[5%] bottom-[13%] w-24 h-24" />
      <AmberArc className="absolute right-[9%] top-[24%] w-16 h-16" />
      <AmberBar className="absolute right-[5%] top-[12%] w-10" />
      <AmberCluster className="absolute left-[46%] bottom-[9%]" />
      <Asterisk tone="amber" className="absolute left-[2%] top-[42%]" />
      <Crosshair className="absolute right-[3%] bottom-[30%]" />
    </>
  ),
  projects: (
    <>
      <PlusGrid tone="amber" className="hidden sm:grid absolute right-[3%] top-[14%]" />
      <DashedRing className="absolute -left-36 top-[10%] w-[27rem] h-[27rem]" />
      <HollowSquircle tone="amber" className="absolute right-[7%] bottom-[14%] w-20 h-20" />
      <AmberArc className="absolute left-[6%] top-[42%] w-20 h-20" />
      <AmberBar className="absolute left-[3%] top-[18%] w-12" />
      <AmberCluster className="absolute right-[40%] top-[7%]" />
      <Asterisk className="absolute right-[2%] top-[48%]" />
      <Crosshair tone="amber" className="absolute left-[2%] bottom-[22%]" />
    </>
  ),
  footer: (
    <>
      <PlusGrid className="hidden sm:grid absolute left-[4%] top-[14%]" cols={3} rows={3} />
      <DashedRing tone="amber" className="absolute -right-32 bottom-[-10rem] w-[27rem] h-[27rem]" />
      <HollowSquircle className="absolute left-[8%] bottom-[14%] w-20 h-20" />
      <AmberArc className="absolute right-[10%] top-[30%] w-16 h-16" />
      <AmberBar className="absolute right-[8%] top-[18%] w-10" />
      <AmberCluster className="absolute right-[12%] bottom-[20%]" />
      <Asterisk tone="amber" className="absolute left-[3%] top-[44%]" />
    </>
  ),
};

export default function BackgroundDecor({ variant }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      {VARIANTS[variant] || null}
    </div>
  );
}
