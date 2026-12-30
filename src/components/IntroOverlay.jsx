import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Volume2, VolumeX } from 'lucide-react';

/** 8x8 blocky bitmaps — 2-pixel-thick strokes for a chunky Mojang-style wordmark. */
const GLYPHS = {
  P: ['11111110', '11000011', '11000011', '11111110', '11000000', '11000000', '11000000', '11000000'],
  O: ['00111100', '01111110', '11000011', '11000011', '11000011', '11000011', '01111110', '00111100'],
  R: ['11111111', '11000011', '11000011', '11111111', '11001100', '11000110', '11000011', '11000011'],
  T: ['11111111', '11111111', '00011000', '00011000', '00011000', '00011000', '00011000', '00011000'],
  F: ['11111111', '11111111', '11000000', '11111100', '11111100', '11000000', '11000000', '11000000'],
  L: ['11000000', '11000000', '11000000', '11000000', '11000000', '11000000', '11111111', '11111111'],
  I: ['00111100', '00111100', '00011000', '00011000', '00011000', '00011000', '00111100', '00111100'],
};

const WORDMARK = 'PORTOFOLIO';
const SUBTITLE = 'RAZYA';

/** Tiny synthesized 8-bit blips — no external audio assets required. */
function createRetroAudio() {
  let ctx = null;
  let muted = false;

  const ensure = () => {
    if (muted) return null;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!ctx) ctx = new AudioCtx();
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      return ctx.state === 'running' ? ctx : null;
    } catch {
      return null;
    }
  };

  const tone = (freq, endFreq, start, duration, volume = 0.055, type = 'square') => {
    const c = ensure();
    if (!c) return;
    const t = c.currentTime + start;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), t + duration);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(volume, t + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    osc.connect(gain).connect(c.destination);
    osc.start(t);
    osc.stop(t + duration + 0.01);
  };

  return {
    ensure,
    isMuted: () => muted,
    setMuted: (value) => {
      muted = value;
      if (!muted) ensure();
    },
    clack: (i) => {
      // Short chunky "block placed" thunk, pitch nudged up per letter
      const base = 185 + (i % 5) * 26;
      tone(base, base * 0.42, 0, 0.085, 0.05);
      tone(base * 2, base * 0.9, 0, 0.035, 0.018, 'triangle');
    },
    chord: () => {
      // Satisfying little retro cadence when the wordmark locks in
      [261.6, 329.6, 392.0].forEach((freq, i) => {
        tone(freq, freq * 0.99, i * 0.055, 0.24, 0.035, 'triangle');
      });
    },
  };
}

const BG_PIXELS = [
  { top: '14%', left: '11%', size: 10, accent: false },
  { top: '22%', left: '86%', size: 14, accent: true },
  { top: '72%', left: '9%', size: 14, accent: true },
  { top: '81%', left: '78%', size: 10, accent: false },
  { top: '38%', left: '6%', size: 6, accent: false },
  { top: '64%', left: '92%', size: 8, accent: false },
  { top: '9%', left: '63%', size: 8, accent: false },
  { top: '88%', left: '32%', size: 6, accent: true },
];

export default function IntroOverlay({ onDone }) {
  const rootRef = useRef(null);
  const onDoneRef = useRef(onDone);
  const audioRef = useRef(null);
  const [visible, setVisible] = useState(true);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);

  useEffect(() => {
    if (!visible) return;

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    let finished = false;
    const audio = createRetroAudio();
    audioRef.current = audio;
    audio.setMuted(muted);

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

      const letterStagger = 0.12;
      const letters = gsap.utils.toArray('[data-intro="letter"]');
      const lastLand = 0.18 + (letters.length - 1) * letterStagger + 0.38;
      const dotAt = lastLand + 0.08;
      const subAt = dotAt + 0.16;
      const exitAt = subAt + 1.15;

      // 1. Pixel grid & floating blocks snap on like an 8-bit boot screen
      tl.fromTo(
        '[data-intro="bg-pixel"]',
        { opacity: 0, scale: 0 },
        { opacity: 1, scale: 1, duration: 0.01, stagger: 0.04, ease: 'steps(1)' },
        0
      );

      // 2. Each blocky letter drops in, squashes on impact, and settles slightly askew
      letters.forEach((letter, i) => {
        const start = 0.18 + i * letterStagger;
        const pixels = letter.querySelectorAll('[data-intro="pixel"]');
        const dust = letter.querySelectorAll('[data-intro="dust-piece"]');

        tl.fromTo(
          letter,
          { opacity: 0, y: -92, scaleX: 0.7, scaleY: 1.35, rotation: i % 2 === 0 ? -7 : 7 },
          {
            opacity: 1,
            y: 0,
            scaleX: 1,
            scaleY: 1,
            rotation: i % 2 === 0 ? -1.5 : 1.5,
            duration: 0.4,
            ease: 'back.out(2.2)',
          },
          start
        )
          .to(letter, { scaleX: 1.2, scaleY: 0.76, duration: 0.07, ease: 'power2.in' }, start + 0.33)
          .to(letter, { scaleX: 1, scaleY: 1, duration: 0.32, ease: 'elastic.out(1.2, 0.42)' }, start + 0.4);

        // Individual pixels click into place block-by-block (stepped, no smooth tween)
        tl.fromTo(
          pixels,
          { opacity: 0, scale: 0.2 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.01,
            stagger: { each: 0.007, from: 'random' },
            ease: 'steps(1)',
          },
          start
        );

        // Dust pixels kick out from the base on landing
        tl.fromTo(
          dust,
          { opacity: 1, x: 0, y: 0, scale: 1 },
          {
            x: (d) => (d - 2) * 14,
            y: (d) => -12 - (d % 2) * 14,
            opacity: 0,
            scale: 0,
            duration: 0.34,
            ease: 'power2.out',
            immediateRender: false,
          },
          start + 0.35
        );

        tl.call(() => audio.clack(i), null, start + 0.35);
      });

      // 3. Pixel period, small "RAZYA" label, and a soft accent line
      tl.fromTo(
        '[data-intro="dot"]',
        { opacity: 0, scale: 0 },
        { opacity: 1, scale: 1, duration: 0.22, ease: 'back.out(3)' },
        dotAt
      )
        .fromTo(
          '[data-intro="sub"]',
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.32, ease: 'power3.out' },
          subAt
        )
        .fromTo(
          '[data-intro="sub-line"]',
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.36, ease: 'power2.out', stagger: 0.06 },
          subAt + 0.08
        )
        .fromTo(
          '[data-intro="flash"]',
          { opacity: 0 },
          { opacity: 0.12, duration: 0.08, ease: 'steps(1)' },
          subAt + 0.08
        )
        .to('[data-intro="flash"]', { opacity: 0, duration: 0.22, ease: 'steps(2)' }, subAt + 0.16)
        .call(() => audio.chord(), null, subAt + 0.08);

      // 4. Block-crumble exit, then wipe the overlay away to reveal the hero
      tl.to(
        '[data-intro="pixel"], [data-intro="dot"]',
        {
          opacity: 0,
          x: (i) => ((i % 3) - 1) * 16,
          y: (i) => -20 - (i % 5) * 18,
          scale: 0,
          duration: 0.32,
          stagger: { each: 0.0025, from: 'random' },
          ease: 'power2.in',
        },
        exitAt
      )
        .to(
          ['[data-intro="sub"]', '[data-intro="sub-line"]', '[data-intro="hint"]', '[data-intro="sound"]'],
          { opacity: 0, duration: 0.2 },
          exitAt + 0.05
        )
        .to(rootRef.current, { yPercent: -100, duration: 0.68, ease: 'power4.inOut' }, exitAt + 0.42);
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  const toggleSound = () => {
    const next = !muted;
    setMuted(next);
    audioRef.current?.setMuted(next);
    if (!next) audioRef.current?.clack(2);
  };

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[70] bg-canvas flex items-center justify-center overflow-hidden"
      role="status"
      aria-label="Opening animation — Portfolio Razya"
    >
      {/* Coarse pixel grid + scattered blocks */}
      <div
        className="absolute inset-0 text-charcoal opacity-[0.06] pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage:
            'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      {BG_PIXELS.map((p, i) => (
        <span
          key={i}
          data-intro="bg-pixel"
          className={`absolute pointer-events-none ${p.accent ? 'bg-accent/60' : 'bg-charcoal/20'}`}
          style={{ top: p.top, left: p.left, width: p.size, height: p.size }}
          aria-hidden="true"
        />
      ))}
      <div
        data-intro="flash"
        className="absolute inset-0 border-[10px] border-accent opacity-0 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[1100px] px-5 flex flex-col items-center justify-center text-center">
        <div
          className="flex items-end justify-center gap-[clamp(0.12rem,0.65vw,0.45rem)]"
          style={{ '--px': 'clamp(3px, 0.92vw, 11px)' }}
          aria-label={WORDMARK}
        >
          {WORDMARK.split('').map((ch, li) => (
            <div key={li} data-intro="letter" className="relative inline-block will-change-transform" aria-hidden="true">
              <div className="grid gap-[2px]" style={{ gridTemplateColumns: 'repeat(8, var(--px))' }}>
                {GLYPHS[ch].flatMap((row, r) =>
                  Array.from(row).map((bit, c) => (
                    <span
                      key={`${r}-${c}`}
                      data-intro={bit === '1' ? 'pixel' : undefined}
                      className={`block w-[var(--px)] h-[var(--px)] ${bit === '1' ? 'bg-charcoal' : ''}`}
                    />
                  ))
                )}
              </div>
              <div className="absolute -bottom-2 left-0 right-0 h-6 pointer-events-none" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((d) => (
                  <span
                    key={d}
                    data-intro="dust-piece"
                    className="absolute bottom-0 w-[6px] h-[6px] bg-accent opacity-0"
                    style={{ left: `${d * 22}%` }}
                  />
                ))}
              </div>
            </div>
          ))}
          <span
            data-intro="dot"
            className="block mb-[2px] w-[calc(var(--px)*2)] h-[calc(var(--px)*2)] bg-accent origin-bottom"
            aria-hidden="true"
          />
        </div>

        <div data-intro="sub" className="mt-7 sm:mt-9 flex items-center justify-center gap-4 sm:gap-6">
          <span data-intro="sub-line" className="h-[2px] w-8 sm:w-14 bg-accent origin-center" aria-hidden="true" />
          <p
            className="text-[11px] sm:text-[14px] font-bold tracking-[0.42em] uppercase text-slate"
            style={{ fontFamily: 'var(--font-pixel)' }}
          >
            {SUBTITLE}
          </p>
          <span data-intro="sub-line" className="h-[2px] w-8 sm:w-14 bg-accent origin-center" aria-hidden="true" />
        </div>
      </div>

      <p
        data-intro="hint"
        className="absolute bottom-6 left-6 text-[10px] font-bold tracking-[0.22em] uppercase text-slate/70 select-none pointer-events-none"
      >
        Click anywhere to skip
      </p>

      <button
        type="button"
        data-intro="sound"
        onPointerDown={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.stopPropagation()}
        onClick={toggleSound}
        aria-label={muted ? 'Enable intro sound' : 'Mute intro sound'}
        className="absolute bottom-5 right-5 inline-flex items-center gap-2 px-3 py-2 border border-charcoal/20 text-[10px] font-bold tracking-[0.18em] uppercase text-slate hover:text-charcoal hover:border-accent transition-colors"
      >
        {muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
        {muted ? 'Off' : '8-bit On'}
      </button>
    </div>
  );
}
