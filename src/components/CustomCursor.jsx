import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const PARTICLE_COUNT = 16;
const INTERACTIVE_SELECTOR = 'a, button, [role="button"], input, textarea, select, label, [data-scroll-cta]';

/** Classic Windows arrow cursor translated into an 8-bit pixel bitmap. */
const ARROW_BITMAP = [
  'K...........',
  'KK..........',
  'KWK.........',
  'KWWK........',
  'KWWWK.......',
  'KWWWWK......',
  'KWWWWWK.....',
  'KWWWWWWK....',
  'KWWWWWWWK...',
  'KWWWWWWWWK..',
  'KWWWWWWWWWK.',
  'KWWWWWWWWWWK',
  'KWWWWWKKKKKK',
  'KWWK.KWWK...',
  'KWK..KWWK...',
  'KK...KWWK...',
  'K....KWWK...',
  '.....KWWK...',
  '......KWWK..',
  '.......KK...',
];

function PixelArrow() {
  return (
    <svg
      viewBox="0 0 12 20"
      width="24"
      height="40"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {ARROW_BITMAP.flatMap((row, r) =>
        Array.from(row).map((cell, c) =>
          cell === '.' ? null : (
            <rect
              key={`${r}-${c}`}
              x={c}
              y={r}
              width="1"
              height="1"
              className={
                cell === 'W'
                  ? 'fill-charcoal cursor-fill'
                  : r === 0 && c === 0
                    ? 'fill-accent'
                    : 'fill-viewport'
              }
            />
          )
        )
      )}
    </svg>
  );
}

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const cursorRef = useRef(null);
  const particleRefs = useRef([]);

  useEffect(() => {
    const finePointer = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;
    setEnabled(true);
    return () => document.documentElement.classList.remove('custom-cursor-active');
  }, []);

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add('custom-cursor-active');

    const cursor = cursorRef.current;
    const particles = particleRefs.current.filter(Boolean);
    if (!cursor) return;

    gsap.set(cursor, { opacity: 0, scale: 1 });
    gsap.set(particles, { xPercent: -50, yPercent: -50, opacity: 0 });

    // Hotspot stays at the arrow's top-left tip for snappy, native-like tracking
    const cursorX = gsap.quickTo(cursor, 'x', { duration: 0.02, ease: 'steps(1)' });
    const cursorY = gsap.quickTo(cursor, 'y', { duration: 0.02, ease: 'steps(1)' });

    let visible = false;
    let interactive = false;
    let particleIdx = 0;

    const show = () => {
      if (visible) return;
      visible = true;
      gsap.to(cursor, { opacity: 1, duration: 0.08, ease: 'steps(1)', overwrite: 'auto' });
    };

    const hide = () => {
      if (!visible) return;
      visible = false;
      gsap.to(cursor, { opacity: 0, duration: 0.08, ease: 'steps(1)', overwrite: 'auto' });
    };

    const setInteractiveState = (isOn) => {
      if (interactive === isOn) return;
      interactive = isOn;
      cursor.dataset.active = isOn ? 'true' : 'false';
      gsap.to(cursor, {
        scale: isOn ? 1.18 : 1,
        duration: 0.12,
        ease: 'steps(2)',
        overwrite: 'auto',
      });
    };

    /** Small square pixel burst on click only — no trail while moving. */
    const spawnParticle = (x, y) => {
      if (!particles.length) return;
      const p = particles[particleIdx];
      particleIdx = (particleIdx + 1) % particles.length;
      const angle = Math.random() * Math.PI * 2;
      const dist = 12 + Math.random() * 22;
      const size = 4 + Math.floor(Math.random() * 3) * 2;
      const isCharcoal = particleIdx % 4 === 0;

      p.style.width = `${size}px`;
      p.style.height = `${size}px`;
      p.style.backgroundColor = isCharcoal ? '#F1F0EC' : '#F6B519';

      gsap.fromTo(
        p,
        { x, y, scale: 1, opacity: 0.9 },
        {
          x: x + Math.cos(angle) * dist,
          y: y + Math.sin(angle) * dist - 4,
          scale: 0,
          opacity: 0,
          duration: 0.45 + Math.random() * 0.2,
          ease: 'steps(4)',
          overwrite: true,
        }
      );
    };

    const onMove = (e) => {
      const { clientX: x, clientY: y } = e;
      show();
      cursorX(x);
      cursorY(y);
      setInteractiveState(!!e.target?.closest?.(INTERACTIVE_SELECTOR));
    };

    const onDown = (e) => {
      for (let i = 0; i < 6; i += 1) spawnParticle(e.clientX, e.clientY);
      gsap.to(cursor, { scale: 0.82, duration: 0.06, ease: 'steps(1)', overwrite: 'auto' });
      gsap.to(cursor, {
        scale: interactive ? 1.18 : 1,
        duration: 0.14,
        delay: 0.06,
        ease: 'steps(2)',
        overwrite: 'auto',
      });
    };

    const onOut = (e) => {
      if (!e.relatedTarget) hide();
    };

    const onWindowLeave = () => hide();

    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerdown', onDown, { passive: true });
    document.addEventListener('mouseout', onOut, { passive: true });
    window.addEventListener('blur', onWindowLeave);

    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('mouseout', onOut);
      window.removeEventListener('blur', onWindowLeave);
      gsap.killTweensOf([cursor, ...particles]);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="fixed inset-0 z-[100] pointer-events-none" aria-hidden="true">
      {/* Main Windows-style pixel arrow */}
      <div ref={cursorRef} className="fixed left-0 top-0 origin-top-left">
        <PixelArrow />
      </div>

      {/* Square pixel sparks on click */}
      {Array.from({ length: PARTICLE_COUNT }).map((_, i) => (
        <div
          key={i}
          ref={(el) => {
            particleRefs.current[i] = el;
          }}
          className="fixed left-0 top-0 h-1 w-1 bg-accent"
        />
      ))}
    </div>
  );
}
