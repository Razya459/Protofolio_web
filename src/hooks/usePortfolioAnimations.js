import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const EASE_OUT = 'power3.out';
const EASE_DISPLAY = 'expo.out';
const EASE_SOFT = 'power2.out';
const DOODLE_ROTATIONS = [-6, 0, 12, 0];

/**
 * Editorial GSAP + ScrollTrigger motion system.
 * - Smooth scrubbed parallax (numeric scrub adds gentle inertia to scrolling)
 * - Staggered, scroll-ordered reveals via ScrollTrigger.batch
 * - GPU-friendly properties only (transform, opacity, clip-path)
 * - Respects prefers-reduced-motion through gsap.matchMedia()
 */
export function usePortfolioAnimations({ activeCategory, manageMode, projectsCount }) {
  const hasMountedRef = useRef(false);

  useEffect(() => {
    const mm = gsap.matchMedia();

    // Reduced motion: everything instantly visible, no motion
    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set('[data-anim]', { clearProps: 'transform,opacity,scale,clipPath' });
      const progress = document.querySelector('[data-anim="scroll-progress"]');
      if (progress) gsap.set(progress, { scaleX: 0, opacity: 0 });
    });

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // 1. Top amber scroll progress bar
      const progress = document.querySelector('[data-anim="scroll-progress"]');
      if (progress) {
        gsap.fromTo(
          progress,
          { scaleX: 0, opacity: 1 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: document.documentElement,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.5,
            },
          }
        );
      }

      // 2. Hero intro choreography — crisp editorial reveal with soft settle
      const heroTl = gsap.timeline({ defaults: { ease: EASE_DISPLAY } });

      heroTl
        .fromTo(
          '[data-anim="hero-circle"]',
          { opacity: 0, scale: 0.88 },
          { opacity: 1, scale: 1, duration: 1.15, ease: EASE_SOFT, clearProps: 'opacity,transform' },
          0
        )
        .fromTo(
          '[data-anim="hero-quote"]',
          { opacity: 0, scale: 0.5, rotation: -12, y: 16 },
          {
            opacity: 1,
            scale: 1,
            rotation: 0,
            y: 0,
            duration: 0.55,
            ease: 'back.out(1.7)',
            clearProps: 'transform,opacity',
          },
          0.02
        )
        .fromTo(
          '[data-anim="hero-line"]',
          { opacity: 0, yPercent: 26, clipPath: 'inset(0 0 100% 0)' },
          {
            opacity: 1,
            yPercent: 0,
            clipPath: 'inset(0 0 0% 0)',
            duration: 0.9,
            stagger: 0.11,
            clearProps: 'transform,opacity,clipPath',
          },
          0.08
        )
        .fromTo(
          '[data-anim="hero-badge"]',
          { opacity: 0, scale: 0.55, rotation: -24 },
          {
            opacity: 1,
            scale: 1,
            rotation: -11,
            duration: 0.62,
            ease: 'back.out(2)',
            clearProps: 'opacity,scale',
          },
          0.44
        )
        .fromTo(
          '[data-anim="hero-blob"]',
          { opacity: 0, scale: 0.78 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.95,
            clearProps: 'opacity,scale',
          },
          0.16
        )
        .fromTo(
          '[data-anim="hero-portrait"]',
          { opacity: 0, y: 46, scale: 0.94, rotation: -2 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotation: 0,
            duration: 0.92,
            clearProps: 'transform,opacity',
          },
          0.26
        )
        .fromTo(
          '[data-anim="hero-doodle"]',
          { opacity: 0, scale: 0.6, rotation: (i) => (DOODLE_ROTATIONS[i] ?? 0) - 16 },
          {
            opacity: 0.85,
            scale: 1.1,
            rotation: (i) => DOODLE_ROTATIONS[i] ?? 0,
            duration: 0.62,
            stagger: 0.09,
            ease: 'back.out(1.6)',
            clearProps: 'opacity',
          },
          0.52
        )
        .fromTo(
          '[data-anim="hero-footer"]',
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.62, ease: EASE_OUT, clearProps: 'transform,opacity' },
          0.62
        );

      // Ambient life: each doodle floats on its own rhythm (no uniform yoyo)
      gsap.utils.toArray('[data-anim="hero-doodle"]').forEach((el, i) => {
        const base = DOODLE_ROTATIONS[i] ?? 0;
        gsap.to(el, {
          y: i % 2 === 0 ? -8 : 7,
          rotation: base + (i % 2 === 0 ? -3 : 3),
          duration: 2.5 + i * 0.35,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: 1.15 + i * 0.18,
        });
      });

      const heroBadge = document.querySelector('[data-anim="hero-badge"]');
      if (heroBadge) {
        gsap.to(heroBadge, {
          rotation: -7,
          duration: 2.9,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: 1.2,
        });
      }

      // 3. Scroll-linked parallax with eased scrub for fluid scrolling
      const scrubTo = (selector, vars, trigger, start = 'top bottom', end = 'bottom top', scrub = 0.8) => {
        const el = document.querySelector(selector);
        if (!el) return;
        gsap.to(el, {
          ease: 'none',
          ...vars,
          scrollTrigger: {
            trigger,
            start,
            end,
            scrub,
            invalidateOnRefresh: true,
          },
        });
      };

      scrubTo('[data-anim="hero-blob"]', { yPercent: -20, rotation: 10 }, '#hero', 'top top', 'bottom top');
      scrubTo('[data-anim="hero-portrait"]', { yPercent: 11 }, '#hero', 'top top', 'bottom top');
      scrubTo('[data-anim="hero-circle"]', { yPercent: 22 }, '#hero', 'top top', 'bottom top');

      // Watermarks glide at varied speeds & directions instead of moving in lockstep
      gsap.utils.toArray('[data-anim="watermark"]').forEach((el, i) => {
        const section = el.closest('section') || el.parentElement;
        gsap.fromTo(
          el,
          { yPercent: 12 + i * 3, xPercent: i % 2 === 0 ? 5 : -6, rotation: i % 2 === 0 ? -3 : 3 },
          {
            yPercent: -28 - i * 5,
            xPercent: i % 2 === 0 ? -6 : 5,
            rotation: i % 2 === 0 ? 3 : -3,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          }
        );
      });

      // Faint decorative outlines pick up counter-motion on scroll
      gsap.utils.toArray('[data-anim="decor-shape"]').forEach((el, i) => {
        gsap.fromTo(
          el,
          { yPercent: i % 2 === 0 ? -16 : 18, rotation: i % 2 === 0 ? 8 : -10 },
          {
            yPercent: i % 2 === 0 ? 18 : -16,
            rotation: i % 2 === 0 ? -8 : 10,
            ease: 'none',
            scrollTrigger: {
              trigger: el.closest('section'),
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          }
        );
      });

      // Table Of Content hollow echo drifts horizontally
      const tocHollow = document.querySelector('[data-anim="toc-hollow"]');
      if (tocHollow) {
        gsap.fromTo(
          tocHollow,
          { xPercent: -9, scale: 0.97 },
          {
            xPercent: 9,
            scale: 1.03,
            ease: 'none',
            scrollTrigger: {
              trigger: '#services',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.75,
            },
          }
        );
      }

      // Amber quotation marks & period dots drift continuously with the scroll
      gsap.utils.toArray('[data-anim="quote-mark"]').forEach((el) => {
        const section = el.closest('section, footer') || el.parentElement;
        gsap.fromTo(
          el,
          { yPercent: 20, rotation: -8 },
          {
            yPercent: -20,
            rotation: 8,
            ease: 'none',
            scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
          }
        );
      });

      gsap.utils.toArray('[data-anim="amber-dot"]').forEach((el) => {
        const section = el.closest('section, footer') || el.parentElement;
        gsap.fromTo(
          el,
          { yPercent: 28, scale: 0.85 },
          {
            yPercent: -28,
            scale: 1.18,
            ease: 'none',
            scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
          }
        );
      });

      // Display headings visibly glide as their section travels through the viewport
      gsap.utils.toArray('[data-scroll-heading]').forEach((el) => {
        const section = el.closest('section, footer') || el.parentElement;
        gsap.fromTo(
          el,
          { yPercent: 20 },
          {
            yPercent: -20,
            ease: 'none',
            scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 0.7 },
          }
        );
      });

      // Content columns move in gentle counterpoint while scrolling
      gsap.utils.toArray('[data-scroll-col]').forEach((el, i) => {
        const section = el.closest('section') || el.parentElement;
        const dir = i % 2 === 0 ? 1 : -1;
        gsap.fromTo(
          el,
          { yPercent: 8 * dir },
          {
            yPercent: -8 * dir,
            ease: 'none',
            scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
          }
        );
      });

      // Card media & skill letterforms parallax visibly against their card frames
      gsap.utils.toArray('[data-scroll-lift]').forEach((el, i) => {
        const trigger =
          el.closest('[data-anim="project-card"], [data-anim="service-card"], [data-anim="skill-tile"]') ||
          el.closest('section');
        const isSkill = !!el.closest('[data-anim="skill-tile"]');
        const distance = isSkill ? 28 : 13;
        const dir = i % 2 === 0 ? 1 : -1;
        gsap.fromTo(
          el,
          { yPercent: distance * dir, rotation: isSkill ? 7 * dir : 1.5 * dir },
          {
            yPercent: -distance * dir,
            rotation: isSkill ? -7 * dir : -1.5 * dir,
            ease: 'none',
            scrollTrigger: { trigger, start: 'top bottom', end: 'bottom top', scrub: 0.7 },
          }
        );
      });

      // Idle ambient life: play orbs, footer CTA, and monoline doodles keep breathing
      gsap.to('[data-scroll-play]', {
        scale: 1.08,
        duration: 1.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.25,
      });

      const cta = document.querySelector('[data-scroll-cta]');
      if (cta) {
        gsap.to(cta, {
          scale: 1.045,
          duration: 2.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: 0.4,
        });
      }

      gsap.utils.toArray('[data-anim="idle-doodle"]').forEach((el, i) => {
        gsap.to(el, {
          rotation: i % 2 === 0 ? 10 : -10,
          y: i % 2 === 0 ? -7 : 6,
          duration: 2.1 + i * 0.3,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: i * 0.25,
        });
      });

      // 3b. Editorial background ornaments — always alive with scroll & idle motion
      const grid = document.querySelector('[data-bg-grid]');
      if (grid) {
        gsap.fromTo(
          grid,
          { yPercent: -5, scale: 1.02 },
          {
            yPercent: 5,
            scale: 1.06,
            ease: 'none',
            scrollTrigger: {
              trigger: document.documentElement,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 1,
            },
          }
        );
      }

      gsap.utils.toArray('[data-bg-drift]').forEach((el, i) => {
        const section = el.closest('section, footer') || el.parentElement;
        const dir = i % 2 === 0 ? 1 : -1;
        gsap.fromTo(
          el,
          { yPercent: 20 * dir, xPercent: 6 * dir, rotation: -8 * dir },
          {
            yPercent: -20 * dir,
            xPercent: -6 * dir,
            rotation: 8 * dir,
            ease: 'none',
            scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 0.75 },
          }
        );
      });

      gsap.utils.toArray('[data-bg-spin]').forEach((el, i) => {
        const section = el.closest('section, footer') || el.parentElement;
        const dir = i % 2 === 0 ? 1 : -1;
        gsap.fromTo(
          el,
          { rotation: -55 * dir, scale: 0.9 },
          {
            rotation: 85 * dir,
            scale: 1.1,
            ease: 'none',
            scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 0.9 },
          }
        );
      });

      gsap.utils.toArray('[data-bg-float]').forEach((el, i) => {
        gsap.to(el, {
          y: i % 2 === 0 ? -10 : 9,
          x: i % 2 === 0 ? 5 : -5,
          rotation: i % 2 === 0 ? 14 : -14,
          duration: 2.2 + (i % 4) * 0.45,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: i * 0.16,
        });
      });

      // 4. Scroll-ordered reveals (batch reveals items naturally as they enter)
      const reveal = (targets, trigger, opts = {}) => {
        const items = gsap.utils.toArray(targets);
        const triggerEl = typeof trigger === 'string' ? document.querySelector(trigger) : trigger;
        if (!items.length || !triggerEl) return;

        gsap.fromTo(
          items,
          {
            opacity: 0,
            y: opts.y ?? 24,
            x: opts.x ?? 0,
            scale: opts.scale ?? 1,
            rotation: opts.rotation ?? 0,
          },
          {
            opacity: 1,
            y: 0,
            x: 0,
            scale: 1,
            rotation: 0,
            duration: opts.duration ?? 0.72,
            stagger: opts.stagger ?? 0,
            ease: opts.ease ?? EASE_OUT,
            ...(opts.repeat ? {} : { clearProps: 'transform,opacity' }),
            scrollTrigger: {
              trigger: triggerEl,
              start: opts.start ?? 'top 86%',
              ...(opts.repeat
                ? { once: false, toggleActions: 'play none none reverse' }
                : { once: true }),
            },
          }
        );
      };

      const revealBatch = (selector, opts = {}) => {
        ScrollTrigger.batch(selector, {
          start: opts.start ?? 'top 90%',
          once: !opts.repeat,
          onEnter: (batch) =>
            gsap.fromTo(
              batch,
              {
                opacity: opts.fade === false ? 1 : 0,
                y: opts.y ?? 22,
                x: opts.x ?? 0,
                scale: opts.scale ?? 1,
                rotation: opts.rotation ?? 0,
              },
              {
                opacity: 1,
                y: 0,
                x: 0,
                scale: 1,
                rotation: 0,
                duration: opts.duration ?? 0.65,
                stagger: opts.stagger ?? 0.07,
                ease: opts.ease ?? EASE_OUT,
                ...(opts.repeat ? {} : { clearProps: 'transform,opacity' }),
                overwrite: 'auto',
              }
            ),
          ...(opts.repeat
            ? {
                onLeaveBack: (batch) =>
                  gsap.to(batch, {
                    opacity: opts.fade === false ? 1 : 0,
                    y: opts.y ?? 22,
                    x: opts.x ?? 0,
                    scale: opts.scale ?? 1,
                    rotation: opts.rotation ?? 0,
                    duration: 0.35,
                    stagger: 0.03,
                    ease: 'power2.in',
                    overwrite: 'auto',
                  }),
              }
            : {}),
        });
      };

      // Section dividers: gentle rise + continuously scrubbed arrow & amber dot
      gsap.utils.toArray('[data-anim="divider"]').forEach((divider) => {
        gsap.fromTo(
          divider,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: EASE_SOFT,
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: divider, start: 'top 92%', once: true },
          }
        );

        const section = divider.closest('section') || divider.parentElement;
        const line = divider.querySelector('[data-anim="divider-line"]');
        if (line) {
          gsap.fromTo(
            line,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: 'none',
              scrollTrigger: { trigger: divider, start: 'top 90%', end: 'bottom 55%', scrub: 0.6 },
            }
          );
        }
        const arrow = divider.querySelector('[data-anim="divider-arrow"]');
        if (arrow) {
          gsap.fromTo(
            arrow,
            { rotation: -45, scale: 0.88 },
            {
              rotation: 45,
              scale: 1.08,
              ease: 'none',
              scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 0.7 },
            }
          );
        }
        const dot = divider.querySelector('[data-anim="divider-dot"]');
        if (dot) {
          gsap.fromTo(
            dot,
            { scale: 0.75 },
            {
              scale: 1.45,
              ease: 'none',
              scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 0.7 },
            }
          );
        }
      });

      // About blocks reveal in their own scroll position
      reveal('[data-anim="about-portrait"]', '#about', { y: 34, duration: 0.88 });
      reveal('[data-anim="about-contact"]', '#about', { y: 24, duration: 0.72 });
      gsap.utils.toArray('[data-anim="about-reveal"]').forEach((block) => {
        reveal(block, block, { y: 34, duration: 0.85, repeat: true });
      });
      revealBatch('[data-anim="bio-copy"] p', { y: 22, duration: 0.65, stagger: 0.1, fade: false });
      revealBatch('[data-anim="resume-row"]', { x: -22, y: 12, duration: 0.62, stagger: 0.06, fade: false, repeat: true });
      revealBatch('[data-anim="skill-tile"]', {
        y: 26,
        scale: 0.72,
        rotation: -10,
        duration: 0.55,
        stagger: 0.055,
        ease: 'back.out(2)',
        repeat: true,
      });

      // Services / Table Of Content
      reveal('[data-anim="toc-title"]', '#services', { y: 34, scale: 0.94, duration: 0.85, repeat: true });
      revealBatch('[data-anim="service-card"]', {
        y: 48,
        scale: 0.86,
        rotation: -6,
        duration: 0.75,
        stagger: 0.11,
        ease: 'back.out(1.5)',
        repeat: true,
      });

      // Projects header + initial cards
      revealBatch('[data-anim="projects-header"]', { y: 26, duration: 0.72, stagger: 0.09, repeat: true });
      revealBatch('[data-anim="project-card"]', {
        y: 44,
        scale: 0.92,
        rotation: -2,
        duration: 0.72,
        stagger: 0.1,
        repeat: true,
      });

      // Footer
      revealBatch('[data-anim="footer-reveal"]', { y: 28, duration: 0.72, stagger: 0.1, repeat: true });

      // Refresh after webfonts settle so trigger positions stay accurate
      if (document.fonts?.ready) {
        document.fonts.ready.then(() => ScrollTrigger.refresh());
      }
    });

    return () => {
      mm.revert();
    };
  }, []);

  // Smoothly re-stage cards whenever filter, Manage Mode, or project count changes
  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const cards = gsap.utils.toArray('[data-anim="project-card"]');

    if (prefersReduced) {
      gsap.set(cards, { clearProps: 'transform,opacity,scale' });
      return;
    }

    if (cards.length > 0) {
      gsap.killTweensOf(cards);
      gsap.fromTo(
        cards,
        { opacity: 0, y: 20, scale: 0.965 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.55,
          stagger: 0.06,
          ease: EASE_OUT,
          clearProps: 'transform,opacity,scale',
          overwrite: 'auto',
        }
      );
    }

    // Clean up triggers left behind by removed cards before recalculating positions
    ScrollTrigger.getAll().forEach((trigger) => {
      if (trigger.trigger && !trigger.trigger.isConnected) trigger.kill();
    });
    ScrollTrigger.refresh();
  }, [activeCategory, manageMode, projectsCount]);
}
