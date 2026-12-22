import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const EASE_OUT = 'power3.out';
const EASE_DISPLAY = 'power4.out';

/**
 * Custom React hook managing all GSAP + ScrollTrigger animations.
 * - Uses gsap.matchMedia() to respect prefers-reduced-motion: reduce.
 * - Animates GPU-friendly properties only (transform, opacity).
 * - Cleans up cleanly on unmount.
 */
export function usePortfolioAnimations({ activeCategory, manageMode, projectsCount }) {
  const hasMountedRef = useRef(false);

  useEffect(() => {
    const mm = gsap.matchMedia();

    // Reduced motion branch: keep everything instantly visible with no motion
    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set('[data-anim]', { clearProps: 'transform,opacity,scale' });
      const progress = document.querySelector('[data-anim="scroll-progress"]');
      if (progress) gsap.set(progress, { scaleX: 0, opacity: 0 });
    });

    // Motion branch
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // 1. Top Amber Scroll Progress Bar (GPU scaleX scrub)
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
              scrub: true,
            },
          }
        );
      }

      // 2. Hero Intro Timeline (fast, crisp, editorial)
      const heroTl = gsap.timeline({ defaults: { ease: EASE_OUT } });

      heroTl
        .fromTo(
          '[data-anim="hero-quote"]',
          { opacity: 0, scale: 0.65, y: 12 },
          { opacity: 1, scale: 1, y: 0, duration: 0.4, ease: 'back.out(1.7)', clearProps: 'transform,opacity' },
          0
        )
        .fromTo(
          '[data-anim="hero-line"]',
          { opacity: 0, y: 36 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: EASE_DISPLAY, clearProps: 'transform,opacity' },
          0.06
        )
        .fromTo(
          '[data-anim="hero-badge"]',
          { opacity: 0, scale: 0.6 },
          { opacity: 1, scale: 1, duration: 0.42, ease: 'back.out(1.9)', clearProps: 'opacity,scale' },
          0.32
        )
        .fromTo(
          '[data-anim="hero-blob"]',
          { opacity: 0, scale: 0.8 },
          { opacity: 1, scale: 1, duration: 0.65, ease: EASE_DISPLAY, clearProps: 'opacity,scale' },
          0.1
        )
        .fromTo(
          '[data-anim="hero-portrait"]',
          { opacity: 0, y: 34 },
          { opacity: 1, y: 0, duration: 0.65, ease: EASE_DISPLAY, clearProps: 'transform,opacity' },
          0.18
        )
        .fromTo(
          '[data-anim="hero-doodle"]',
          { opacity: 0, scale: 0.72 },
          { opacity: 0.85, scale: 1, duration: 0.45, stagger: 0.07, clearProps: 'scale' },
          0.36
        )
        .fromTo(
          '[data-anim="hero-footer"]',
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.45, clearProps: 'transform,opacity' },
          0.42
        );

      // Gentle ambient float on hero doodle icons
      gsap.to('[data-anim="hero-doodle"]', {
        y: -7,
        duration: 2.6,
        stagger: { each: 0.35, repeat: -1, yoyo: true },
        ease: 'sine.inOut',
        delay: 0.85,
      });

      // Subtle scroll parallax on amber blob
      const heroBlob = document.querySelector('[data-anim="hero-blob"]');
      if (heroBlob) {
        gsap.to(heroBlob, {
          yPercent: -10,
          ease: 'none',
          scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // 3. Watermark numbers gentle vertical parallax scrub
      gsap.utils.toArray('[data-anim="watermark"]').forEach((el) => {
        const parentSection = el.closest('section') || el.parentElement;
        gsap.to(el, {
          yPercent: -14,
          ease: 'none',
          scrollTrigger: {
            trigger: parentSection,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      });

      // 4. Table Of Content hollow background text subtle horizontal drift
      const tocHollow = document.querySelector('[data-anim="toc-hollow"]');
      if (tocHollow) {
        gsap.fromTo(
          tocHollow,
          { xPercent: -4 },
          {
            xPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: '#services',
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      // 5. Section Scroll Reveals (once: true so nothing ever hides on re-scroll)
      const revealGroup = (selector, triggerSelector, opts = {}) => {
        const targets = gsap.utils.toArray(selector);
        const trigger = document.querySelector(triggerSelector);
        if (!targets.length || !trigger) return;

        gsap.fromTo(
          targets,
          { opacity: 0, y: opts.y ?? 24, scale: opts.scale ?? 1 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: opts.duration ?? 0.56,
            stagger: opts.stagger ?? 0,
            ease: opts.ease ?? EASE_OUT,
            clearProps: 'transform,opacity,scale',
            scrollTrigger: {
              trigger,
              start: opts.start ?? 'top 85%',
              once: true,
            },
          }
        );
      };

      // Section dividers
      gsap.utils.toArray('[data-anim="divider"]').forEach((divider) => {
        gsap.fromTo(
          divider,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            ease: EASE_OUT,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: divider,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });

      // About section
      revealGroup('[data-anim="about-portrait"]', '#about', { y: 28, duration: 0.6 });
      revealGroup('[data-anim="about-contact"]', '[data-anim="about-contact"]', { y: 22 });
      revealGroup('[data-anim="about-reveal"]', '#about', { y: 22, stagger: 0.08 });
      revealGroup('[data-anim="skill-tile"]', '[data-anim="skill-grid"]', {
        y: 16,
        scale: 0.85,
        duration: 0.4,
        stagger: 0.04,
        ease: 'back.out(1.6)',
      });

      // Services / Table Of Content section
      revealGroup('[data-anim="toc-title"]', '#services', { y: 24, duration: 0.55 });
      revealGroup('[data-anim="service-card"]', '[data-anim="service-grid"]', {
        y: 30,
        scale: 0.94,
        duration: 0.55,
        stagger: 0.08,
        ease: 'back.out(1.3)',
      });

      // Projects section header + initial cards
      revealGroup('[data-anim="projects-header"]', '#projects', { y: 20, stagger: 0.07 });
      revealGroup('[data-anim="project-card"]', '[data-anim="projects-grid"]', {
        y: 26,
        scale: 0.97,
        duration: 0.5,
        stagger: 0.07,
      });

      // Footer section
      revealGroup('[data-anim="footer-reveal"]', '#contact', { y: 22, stagger: 0.08 });

      // Refresh ScrollTrigger once Google Fonts finish loading
      if (document.fonts?.ready) {
        document.fonts.ready.then(() => ScrollTrigger.refresh());
      }
    });

    return () => {
      mm.revert();
    };
  }, []);

  // Re-animate project cards smoothly whenever filter, Manage Mode, or project list changes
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
        { opacity: 0, y: 18, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.36,
          stagger: 0.05,
          ease: EASE_OUT,
          clearProps: 'transform,opacity,scale',
        }
      );
    }

    ScrollTrigger.refresh();
  }, [activeCategory, manageMode, projectsCount]);
}
