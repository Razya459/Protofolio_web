import React from 'react';
import { Camera, Clapperboard, Monitor, PenTool, Play, Film, SlidersHorizontal, User } from 'lucide-react';

/**
 * Two chunky amber opening quotation marks (“) placed before major display headings.
 */
export function QuoteMark({ className = '' }) {
  return (
    <span data-anim="quote-mark" className={`inline-flex items-center gap-[0.18em] shrink-0 select-none ${className}`} aria-hidden="true">
      <svg viewBox="0 0 18 30" className="w-[0.34em] h-[0.58em] fill-accent">
        <path d="M12.5 3C7.2 6.8 3.8 12.2 3.2 19.2C3 22.8 5.2 26 9 26C12.8 26 15.6 23.1 15.6 19.5C15.6 16.4 13.7 13.8 10.6 13.2C11.3 10.4 13.3 8 15.8 6.4L12.5 3Z" />
      </svg>
      <svg viewBox="0 0 18 30" className="w-[0.34em] h-[0.58em] fill-accent">
        <path d="M12.5 3C7.2 6.8 3.8 12.2 3.2 19.2C3 22.8 5.2 26 9 26C12.8 26 15.6 23.1 15.6 19.5C15.6 16.4 13.7 13.8 10.6 13.2C11.3 10.4 13.3 8 15.8 6.4L12.5 3Z" />
      </svg>
    </span>
  );
}

/**
 * Trailing amber circular period dot (.) placed after major display headings.
 */
export function AmberDot({ className = '' }) {
  return (
    <span
      data-anim="amber-dot"
      className={`inline-block w-[0.23em] h-[0.23em] rounded-full bg-accent ml-[0.1em] align-baseline ${className}`}
      aria-hidden="true"
    />
  );
}

/**
 * Thin horizontal section divider labeled on the left with a circular right-arrow badge (>).
 */
export function SectionDivider({ label, nextHref }) {
  return (
    <div
      data-anim="divider"
      className="relative z-10 flex items-center justify-between gap-4 pb-4 border-b border-rule/80 mb-12 md:mb-16"
    >
      <span
        data-anim="divider-line"
        className="absolute bottom-[-1px] left-0 w-full h-px bg-accent/70 origin-left scale-x-0 pointer-events-none"
        aria-hidden="true"
      />
      <div className="flex items-center gap-3">
        <span data-anim="divider-dot" className="w-1.5 h-1.5 rounded-full bg-accent/90" aria-hidden="true" />
        <span className="text-[13px] font-bold tracking-[0.08em] uppercase text-slate">{label}</span>
      </div>
      {nextHref ? (
        <a
          data-anim="divider-arrow"
          href={nextHref}
          aria-label={`Jump to next section after ${label}`}
          className="w-8 h-8 rounded-full border-[1.75px] border-charcoal flex items-center justify-center text-charcoal font-bold text-xs transition-colors hover:bg-accent hover:border-accent hover:text-viewport"
        >
          &gt;
        </a>
      ) : (
        <span
          data-anim="divider-arrow"
          className="w-8 h-8 rounded-full border-[1.75px] border-charcoal flex items-center justify-center text-charcoal font-bold text-xs"
          aria-hidden="true"
        >
          &gt;
        </span>
      )}
    </div>
  );
}

/**
 * Oversized hollow outlined watermark number (01, 02, 03, 04).
 */
export function HollowWatermark({ number, className = '' }) {
  return (
    <span
      data-anim="watermark"
      className={`text-hollow-watermark absolute font-[var(--font-display)] font-black leading-none select-none pointer-events-none z-0 ${className}`}
      style={{ fontFamily: 'var(--font-display)' }}
      aria-hidden="true"
    >
      {number}
    </span>
  );
}

/**
 * Thin monoline doodle icons placed lightly around major headlines.
 */
export function DoodleCamera({ className = '' }) {
  return (
    <span className={`inline-flex text-charcoal/55 pointer-events-none select-none ${className}`} aria-hidden="true">
      <Camera className="w-7 h-7" strokeWidth={1.6} />
    </span>
  );
}

export function DoodlePen({ className = '' }) {
  return (
    <span className={`inline-flex text-charcoal/55 pointer-events-none select-none ${className}`} aria-hidden="true">
      <PenTool className="w-6 h-6" strokeWidth={1.6} />
    </span>
  );
}

export function DoodlePlay({ className = '' }) {
  return (
    <span className={`inline-flex items-center justify-center w-9 h-9 rounded-full border-[1.5px] border-charcoal/45 text-charcoal/60 pointer-events-none select-none ${className}`} aria-hidden="true">
      <Play className="w-3.5 h-3.5 ml-0.5" strokeWidth={1.8} />
    </span>
  );
}

export function DoodleMonitor({ className = '' }) {
  return (
    <span className={`inline-flex text-charcoal/55 pointer-events-none select-none ${className}`} aria-hidden="true">
      <Monitor className="w-7 h-7" strokeWidth={1.6} />
    </span>
  );
}

export function DoodleFilm({ className = '' }) {
  return (
    <span className={`inline-flex text-charcoal/55 pointer-events-none select-none ${className}`} aria-hidden="true">
      <Film className="w-6 h-6" strokeWidth={1.6} />
    </span>
  );
}

export function DoodleTimeline({ className = '' }) {
  return (
    <span className={`inline-flex text-charcoal/55 pointer-events-none select-none ${className}`} aria-hidden="true">
      <SlidersHorizontal className="w-6 h-6" strokeWidth={1.6} />
    </span>
  );
}

export function DoodleClapper({ className = '' }) {
  return (
    <span className={`inline-flex text-charcoal/55 pointer-events-none select-none ${className}`} aria-hidden="true">
      <Clapperboard className="w-6 h-6" strokeWidth={1.6} />
    </span>
  );
}

/**
 * Editorial portrait frame: renders the real photo in grayscale when provided,
 * otherwise a clean flat monoline cutout illustration (no debug-style labels).
 */
export function PortraitPlaceholder({ src, alt, caption = '', subcaption = '', className = '', style, loading, decoding, fetchPriority, draggable }) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        className={`w-full h-full object-contain grayscale contrast-110 ${className}`}
        style={style}
        loading={loading}
        decoding={decoding}
        fetchPriority={fetchPriority}
        draggable={draggable}
      />
    );
  }

  return (
    <div
      className={`w-full h-full bg-surface-subtle flex flex-col items-center justify-center text-center relative overflow-hidden ${className}`}
      role="img"
      aria-label={alt}
    >
      <div className="w-[62%] aspect-square rounded-full bg-accent/45 absolute top-[12%] right-[-14%]" aria-hidden="true" />
      <div className="w-[38%] h-[2px] bg-accent absolute bottom-[16%] left-[12%]" aria-hidden="true" />
      <svg
        viewBox="0 0 240 320"
        className="relative z-10 w-[74%] h-auto text-charcoal"
        fill="none"
        aria-hidden="true"
      >
        {/* Cap / headwear */}
        <path d="M78 108C78 74 97 54 122 54C147 54 166 74 166 108" fill="currentColor" />
        <path d="M72 110C92 102 154 102 184 112C186 114 184 119 178 119H76C70 119 68 113 72 110Z" fill="currentColor" />
        {/* Head */}
        <path d="M90 114V142C90 160 104 174 122 174C140 174 154 160 154 142V114" fill="currentColor" />
        {/* Neck + jacket / shoulders */}
        <path d="M108 170V192L122 204L136 192V170" fill="currentColor" />
        <path
          d="M42 312V270C42 232 68 206 100 198L122 226L144 198C176 206 202 232 202 270V312H42Z"
          fill="currentColor"
        />
        {/* Monoline jacket detail */}
        <path d="M122 226V312" stroke="var(--color-surface)" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M96 214L122 248L148 214" stroke="var(--color-surface)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

/**
 * Crisp square charcoal-bordered QR placeholder.
 */
export function QrPlaceholder() {
  return (
    <div
      className="w-24 h-24 rounded-2xl border-[3px] border-charcoal bg-surface p-2.5 flex items-center justify-center shrink-0"
      aria-hidden="true"
    >
      <svg viewBox="0 0 80 80" className="w-full h-full fill-charcoal">
        <rect x="4" y="4" width="24" height="24" rx="2" />
        <rect x="10" y="10" width="12" height="12" rx="1" fill="var(--color-surface)" />
        <rect x="13" y="13" width="6" height="6" />
        <rect x="52" y="4" width="24" height="24" rx="2" />
        <rect x="58" y="10" width="12" height="12" rx="1" fill="var(--color-surface)" />
        <rect x="61" y="13" width="6" height="6" />
        <rect x="4" y="52" width="24" height="24" rx="2" />
        <rect x="10" y="58" width="12" height="12" rx="1" fill="var(--color-surface)" />
        <rect x="13" y="61" width="6" height="6" />
        <rect x="35" y="12" width="8" height="8" rx="1" />
        <rect x="35" y="34" width="10" height="10" rx="1" fill="var(--color-accent)" />
        <rect x="52" y="36" width="8" height="8" rx="1" />
        <rect x="66" y="36" width="10" height="10" rx="1" />
        <rect x="36" y="54" width="12" height="12" rx="1" />
        <rect x="54" y="52" width="10" height="10" rx="1" />
        <rect x="66" y="64" width="10" height="12" rx="1" />
        <rect x="10" y="36" width="14" height="8" rx="1" />
      </svg>
    </div>
  );
}
