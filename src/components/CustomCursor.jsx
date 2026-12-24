import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const PARTICLE_COUNT = 22;
const INTERACTIVE_SELECTOR = 'a, button, [role="button"], input, textarea, select, label, [data-scroll-cta]';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const trailRef = useRef(null);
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

    const dot = dotRef.current;
    const ring = ringRef.current;
    const trail = trailRef.current;
    const particles = particleRefs.current.filter(Boolean);
    if (!dot || !ring || !trail) return;

    gsap.set([dot, ring, trail, ...particles], { xPercent: -50, yPercent: -50, opacity: 0 });
    gsap.set(dot, { scale: 1 });
    gsap.set([ring, trail], { scale: 1 });

    const dotX = gsap.quickTo(dot, 'x', { duration: 0.06, ease: 'power3.out' });
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.06, ease: 'power3.out' });
    const ringX = gsap.quickTo(ring, 'x', { duration: 0.2, ease: 'power3.out' });
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.2, ease: 'power3.out' });
    const trailX = gsap.quickTo(trail, 'x', { duration: 0.42, ease: 'power3.out' });
    const trailY = gsap.quickTo(trail, 'y', { duration: 0.42, ease: 'power3.out' });

    let visible = false;
    let interactive = false;
    let lastSpawn = 0;
    let lastX = 0;
    let lastY = 0;
    let particleIdx = 0;

    const show = () => {
      if (visible) return;
      visible = true;
      gsap.to([dot, ring, trail], { opacity: 1, duration: 0.2, overwrite: 'auto' });
    };

    const hide = () => {
      if (!visible) return;
      visible = false;
      gsap.to([dot, ring, trail], { opacity: 0, duration: 0.18, overwrite: 'auto' });
    };

    const setInteractiveState = (isOn) => {
      if (interactive === isOn) return;
      interactive = isOn;
      gsap.to(ring, {
        scale: isOn ? 1.55 : 1,
        borderColor: isOn ? 'rgba(223, 169, 70, 0.95)' : 'rgba(223, 169, 70, 0.65)',
        backgroundColor: isOn ? 'rgba(223, 169, 70, 0.12)' : 'rgba(223, 169, 70, 0)',
        duration: 0.3,
        ease: 'back.out(2)',
        overwrite: 'auto',
      });
      gsap.to(dot, { scale: isOn ? 0.55 : 1, duration: 0.25, ease: 'power2.out', overwrite: 'auto' });
      gsap.to(trail, { scale: isOn ? 1.12 : 1, duration: 0.35, ease: 'power2.out', overwrite: 'auto' });
    };

    const spawnParticle = (x, y, burst = false) => {
      if (!particles.length) return;
      const p = particles[particleIdx];
      particleIdx = (particleIdx + 1) % particles.length;
      const angle = Math.random() * Math.PI * 2;
      const dist = burst ? 16 + Math.random() * 26 : 4 + Math.random() * 14;
      const size = burst ? 3 + Math.random() * 2.5 : 2 + Math.random() * 2;
      const isCharcoal = particleIdx % 4 === 0;

      p.style.width = `${size}px`;
      p.style.height = `${size}px`;
      p.style.backgroundColor = isCharcoal ? '#F1F0EC' : '#DFA946';

      gsap.fromTo(
        p,
        {
          x,
          y,
          scale: 1,
          opacity: burst ? 0.85 : 0.55 + Math.random() * 0.25,
        },
        {
          x: x + Math.cos(angle) * dist,
          y: y + Math.sin(angle) * dist - (burst ? 4 : 2),
          scale: 0,
          opacity: 0,
          duration: burst ? 0.55 + Math.random() * 0.25 : 0.42 + Math.random() * 0.25,
          ease: 'power2.out',
          overwrite: true,
        }
      );
    };

    const onMove = (e) => {
      const { clientX: x, clientY: y } = e;
      show();
      dotX(x);
      dotY(y);
      ringX(x);
      ringY(y);
      trailX(x);
      trailY(y);
      setInteractiveState(!!e.target?.closest?.(INTERACTIVE_SELECTOR));

      const now = performance.now();
      const moved = Math.hypot(x - lastX, y - lastY);
      if (now - lastSpawn > 26 && moved > 7) {
        spawnParticle(x, y);
        lastSpawn = now;
        lastX = x;
        lastY = y;
      }
    };

    const onDown = (e) => {
      for (let i = 0; i < 5; i += 1) spawnParticle(e.clientX, e.clientY, true);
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
      gsap.killTweensOf([dot, ring, trail, ...particles]);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="fixed inset-0 z-[100] pointer-events-none" aria-hidden="true">
      <div
        ref={trailRef}
        className="fixed left-0 top-0 h-10 w-10 rounded-full border border-charcoal/25"
      />
      <div
        ref={ringRef}
        className="fixed left-0 top-0 h-7 w-7 rounded-full border border-accent/65"
      />
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-accent"
      />
      {Array.from({ length: PARTICLE_COUNT }).map((_, i) => (
        <div
          key={i}
          ref={(el) => {
            particleRefs.current[i] = el;
          }}
          className="fixed left-0 top-0 h-0.5 w-0.5 rounded-full bg-accent"
        />
      ))}
    </div>
  );
}
