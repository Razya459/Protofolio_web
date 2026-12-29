import React from 'react';
import { Camera, Film, Monitor, SlidersHorizontal } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import BackgroundDecor from './BackgroundDecor';
import {
  AmberDot,
  DoodleFilm,
  HollowWatermark,
  SectionDivider,
} from './Decorations';

const SERVICE_ICONS = {
  'motion-graphic': SlidersHorizontal,
  'video-editor': Film,
  'short-reels': Monitor,
};

export default function Services({ onSelectCategory }) {
  const handleCardClick = (targetFilter) => {
    onSelectCategory?.(targetFilter);

    // Scroll after the filter state updates so the target position is stable.
    requestAnimationFrame(() => {
      const el = document.querySelector('#projects');
      if (!el) return;
      const navOffset = 96; // sticky navbar height
      const top = el.getBoundingClientRect().top + window.scrollY - navOffset;
      window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
    });
  };

  return (
    <section
      id="services"
      className="relative overflow-x-clip py-14 sm:py-24 md:py-32"
      aria-labelledby="services-heading"
    >
      <BackgroundDecor variant="services" />

      {/* Faint hollow outlined watermark 03 */}
      <HollowWatermark
        number="03"
        className="bottom-[-0.18em] left-2 md:left-10 text-[6rem] sm:text-[15rem] md:text-[19rem] xl:text-[22rem]"
      />

      <div className="relative z-10 w-full max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-16">
        <SectionDivider label="Table Of Content" nextHref="#projects" />

        <div className="hidden sm:flex justify-end pr-8 mb-2">
          <span data-anim="idle-doodle" className="inline-flex">
            <DoodleFilm className="opacity-75 scale-110" />
          </span>
        </div>

        {/* Centered bold heading overlaid directly across giant pale hollow outlined duplicate */}
        <div className="relative flex items-center justify-center text-center py-5 sm:py-8 md:py-10 mb-8 sm:mb-12 md:mb-16">
          <span
            data-anim="toc-hollow"
            className="text-hollow-toc absolute font-black uppercase whitespace-nowrap text-[1.35rem] sm:text-[5.5rem] md:text-[7.5rem] lg:text-[9rem] xl:text-[10.8rem] leading-none"
            style={{ fontFamily: 'var(--font-display)' }}
            aria-hidden="true"
          >
            TABLE OF CONTENT.
          </span>

          <h2
            id="services-heading"
            data-anim="toc-title"
            className="relative z-10 font-black uppercase text-charcoal tracking-[-0.02em] leading-none text-[1.35rem] sm:text-[3.4rem] md:text-[4.3rem] xl:text-[5rem]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <span className="inline-block">
              TABLE{' '}
              <span className="relative inline-block px-1">
                <span className="relative z-10">&ldquo;OF&rdquo;</span>
                <span className="absolute inset-x-0 bottom-[0.06em] h-[0.16em] bg-accent rounded-full" aria-hidden="true" />
              </span>{' '}
              CONTENT
              <AmberDot />
            </span>
          </h2>
        </div>

        {/* Service cards */}
        <div data-anim="service-grid" className="grid grid-cols-3 sm:grid-cols-3 gap-3 sm:gap-7 max-w-5xl mx-auto">
          {portfolioData.services.map((service) => {
            const Icon = SERVICE_ICONS[service.id] || Monitor;
            return (
              <button
                key={service.id}
                type="button"
                data-anim="service-card"
                onClick={() => handleCardClick(service.targetFilter)}
                className="group flex flex-col items-center gap-2 sm:gap-4 text-center focus-visible:outline-2 focus-visible:outline-charcoal focus-visible:outline-offset-4 rounded-3xl"
              >
                <div className="service-icon-pop w-full aspect-square bg-accent-soft border-2 border-accent/45 flex items-center justify-center transition-[background-color,border-color,box-shadow,transform] duration-300 group-hover:-translate-y-1 group-hover:bg-accent group-hover:border-accent group-hover:shadow-[6px_6px_0_0_#F6B519]">
                  <Icon
                    className="w-[44%] h-[44%] text-accent transition-[color,transform] duration-300 group-hover:text-viewport group-hover:scale-[1.03] group-hover:-rotate-3"
                    strokeWidth={1.9}
                  />
                </div>
                <span className="w-full max-w-[14.5rem] inline-flex items-center justify-center px-1 sm:px-5 py-1.5 sm:py-2.5 min-h-[2.4rem] sm:min-h-0 leading-tight bg-surface border-2 border-rule text-charcoal text-[10px] sm:text-[14px] font-bold transition-colors group-hover:bg-accent group-hover:border-accent group-hover:text-viewport">
                  {service.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
