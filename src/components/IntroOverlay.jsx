import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

function SplitChars({ text, className = '' }) {
  return Array.from(text).map((ch, i) => (
    <span
      key={`${ch}-${i}`}
      data-intro="char"
      className={`inline-block will-change-transform ${className}`}
      style={{ whiteSpace: ch === ' ' ? 'pre' : undefined }}
    >
      {ch === ' ' ? '\u00A0' : ch}
    </span>
  ));
}

export default function IntroOverlay({ onDone }) {
  const rootRef = useRef(null);
  const onDoneRef = useRef(onDone);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);

  useEffect(() => {
    if (!visible) return;

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      document.body.style.overflow = previousOverflow;
      setVisible(false);
      onDoneRef.current?.();
    };

    if (reduce || !rootRef.current) {
      const t = window.setTimeout(finish, 250);
      return () => {
        window.clearTimeout(t);
        document.body.style.overflow = previousOverflow;
      };
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: finish,
      });

      tl.fromTo(
        '[data-intro="eyebrow"]',
        { opacity: 0, y: 14, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: 'back.out(1.6)' }
      )
        .fromTo(
          '[data-intro="char"]',
          { opacity: 0, yPercent: 70, scale: 0.25, rotation: (i) => (i % 2 === 0 ? -10 : 10) },
          {
            opacity: 1,
            yPercent: 0,
            scale: 1,
            rotation: 0,
            duration: 0.7,
            stagger: 0.038,
            ease: 'back.out(2.4)',
          },
          0.12
        )
        .fromTo(
          '[data-intro="dot"]',
          { opacity: 0, scale: 0, y: 10 },
          { opacity: 1, scale: 1, y: 0, duration: 0.45, ease: 'back.out(3)' },
          '-=0.35'
        )
        .fromTo(
          '[data-intro="rule"]',
          { scaleX: 0, opacity: 0.2 },
          { scaleX: 1, opacity: 1, duration: 0.7, ease: 'power2.out' },
          0.75
        )
        .fromTo(
          '[data-intro="sub"]',
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.5 },
          0.9
        )
        .to({}, { duration: 0.55 })
        .to('[data-intro="content"]', { y: -28, opacity: 0, duration: 0.55, ease: 'power2.inOut' })
        .to(rootRef.current, { yPercent: -100, duration: 0.9, ease: 'expo.inOut' }, '-=0.2');
    }, rootRef);

    const skip = () => {
      ctx.kill();
      finish();
    };

    window.addEventListener('pointerdown', skip, { once: true });
    window.addEventListener('keydown', skip, { once: true });

    return () => {
      window.removeEventListener('pointerdown', skip);
      window.removeEventListener('keydown', skip);
      ctx.revert();
      document.body.style.overflow = previousOverflow;
    };
  }, [visible, onDone]);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[70] bg-canvas flex items-center justify-center overflow-hidden"
      role="status"
      aria-label="Welcome intro"
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-[-8rem] right-[-6rem] w-[22rem] h-[22rem] rounded-full border border-charcoal/10" />
        <div className="absolute bottom-[-6rem] left-[-4rem] w-[16rem] h-[16rem] rounded-[36px] border border-charcoal/10 rotate-12" />
        <div className="absolute top-[18%] left-[12%] w-2 h-2 rounded-full bg-accent/70" />
        <div className="absolute bottom-[18%] right-[14%] w-10 h-[2px] rounded-full bg-accent/60" />
      </div>

      <div
        data-intro="content"
        className="relative z-10 w-full max-w-[1100px] px-6 flex flex-col items-center justify-center text-center"
      >
        <p
          data-intro="eyebrow"
          className="text-[11px] sm:text-xs font-bold tracking-[0.32em] uppercase text-slate mb-5 sm:mb-7"
        >
          Creative Visual Portfolio
        </p>

        <h1
          className="w-full font-black text-charcoal tracking-[-0.04em] leading-[0.88] text-[clamp(2.8rem,10.5vw,7.6rem)]"
          style={{ fontFamily: 'var(--font-display)' }}
          aria-label="Welcome to My Portfolio"
        >
          <span className="block" aria-hidden="true">
            <SplitChars text="WELCOME TO" />
          </span>
          <span className="mt-1 sm:mt-2 flex flex-wrap items-end justify-center gap-x-[0.28em]" aria-hidden="true">
            <span className="inline-block">
              <SplitChars text="MY" />
            </span>
            <span className="inline-block">
              <SplitChars text="PORTFOLIO" />
              <span
                data-intro="dot"
                className="inline-block w-[0.22em] h-[0.22em] rounded-full bg-accent ml-[0.08em] align-baseline origin-bottom"
              />
            </span>
          </span>
        </h1>

        <div className="mt-8 sm:mt-10 flex items-center justify-center gap-4 w-full">
          <span data-intro="rule" className="block h-px w-14 sm:w-24 bg-accent/80 origin-center" aria-hidden="true" />
          <p
            data-intro="sub"
            className="text-sm sm:text-base font-medium text-slate italic tracking-wide"
          >
            Razya Fahmi
          </p>
          <span data-intro="rule" className="block h-px w-14 sm:w-24 bg-accent/80 origin-center" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
