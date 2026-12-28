import React from 'react';
import { portfolioData } from '../data/portfolioData';
import BackgroundDecor from './BackgroundDecor';
import {
  AmberDot,
  DoodleCamera,
  DoodleMonitor,
  DoodlePen,
  DoodlePlay,
  HollowWatermark,
  PortraitPlaceholder,
  QuoteMark,
} from './Decorations';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-x-clip min-h-[calc(100svh-5rem)] flex flex-col justify-center py-12 md:py-16 lg:py-20"
      aria-labelledby="hero-heading"
    >
      <BackgroundDecor variant="hero" />

      {/* Faint thin geometric circle outline */}
      <div
        data-anim="hero-circle"
        className="hidden md:block absolute top-[-5rem] left-[36%] w-[34rem] h-[34rem] rounded-full border border-charcoal/10 pointer-events-none z-0"
        aria-hidden="true"
      />

      {/* Giant hollow outlined watermark 01 */}
      <HollowWatermark
        number="01"
        className="bottom-[-0.18em] left-2 md:left-10 text-[10rem] sm:text-[15rem] md:text-[19rem] xl:text-[23rem]"
      />

      <div className="relative z-10 w-full max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Massive stacked PORT / FOLIO. */}
          <div data-scroll-col className="lg:col-span-7 relative pt-10 lg:pt-6">
            {/* Floating monoline doodle icons positioned clear of display text */}
            <span data-anim="hero-doodle" className="hidden sm:inline-flex absolute -top-4 left-[38%] opacity-80 -rotate-6 scale-110">
              <DoodleCamera />
            </span>
            <span data-anim="hero-doodle" className="hidden lg:inline-flex absolute top-6 right-[4%] opacity-80 scale-110">
              <DoodlePlay />
            </span>
            <span data-anim="hero-doodle" className="hidden md:inline-flex absolute -bottom-7 left-2 opacity-75 rotate-12 scale-110">
              <DoodlePen />
            </span>

            <div className="relative inline-block max-w-full">
              <span data-anim="hero-quote" className="inline-block">
                <QuoteMark className="text-[3.4rem] sm:text-[4.8rem] md:text-[5.6rem] lg:text-[5rem] xl:text-[6.2rem] 2xl:text-[6.8rem] mb-1.5 block" />
              </span>

              <h1
                id="hero-heading"
                className="font-black text-charcoal tracking-[-0.04em] leading-[0.86] text-[clamp(4.4rem,17vw,7rem)] sm:text-[7.4rem] md:text-[8.8rem] lg:text-[7.9rem] xl:text-[10.8rem] 2xl:text-[11.9rem] select-none"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                <span data-anim="hero-line" className="block whitespace-nowrap relative">
                  POR
                  <span className="relative inline-block">
                    T
                    <span
                      className="absolute top-[50%] -left-[0.45em] -translate-y-1/2 pointer-events-none"
                      aria-hidden="false"
                    >
                      <span
                        data-anim="hero-badge"
                        className="inline-flex items-center px-[1.25em] py-[0.52em] bg-accent text-viewport text-[0.115em] font-extrabold tracking-normal leading-none whitespace-nowrap -rotate-[11deg] border-2 border-viewport"
                        style={{ fontFamily: 'var(--font-pixel)' }}
                      >
                        {portfolioData.heroBadge}
                      </span>
                    </span>
                  </span>
                </span>
                <span data-anim="hero-line" className="block whitespace-nowrap">
                  FOLIO
                  <AmberDot />
                </span>
              </h1>
            </div>
          </div>

          {/* Right Column: Editorial portrait with a soft bottom fade (no circle) */}
          <div data-scroll-col className="lg:col-span-5 relative flex justify-center lg:justify-end">
            <span data-anim="hero-doodle" className="hidden sm:inline-flex absolute top-4 right-8 z-20 opacity-60 scale-110">
              <DoodleMonitor />
            </span>

            <div
              data-anim="hero-portrait"
              className="relative w-full max-w-[30rem] sm:max-w-[34rem] lg:max-w-[39rem] xl:max-w-[44rem] aspect-[4/5] flex items-end justify-center lg:justify-end lg:-mr-6 xl:-mr-10"
            >
              {portfolioData.portraitImage ? (
                <div className="relative z-10 w-full h-full pixel-frame">
                  <img
                    src={portfolioData.portraitImage}
                    alt={`Portrait of ${portfolioData.fullName}`}
                    className="pixel-photo w-full h-full object-contain object-bottom select-none"
                    style={{
                      WebkitMaskImage:
                        'linear-gradient(to bottom, rgba(0,0,0,1) 55%, rgba(0,0,0,0.72) 74%, rgba(0,0,0,0) 100%)',
                      maskImage:
                        'linear-gradient(to bottom, rgba(0,0,0,1) 55%, rgba(0,0,0,0.72) 74%, rgba(0,0,0,0) 100%)',
                    }}
                    draggable={false}
                    width={1100}
                    height={1168}
                    fetchPriority="high"
                    decoding="async"
                  />
                </div>
              ) : (
                <div className="relative z-10 w-[86%] aspect-[3/4] pixel-frame overflow-hidden bg-surface-subtle border-2 border-rule">
                  <PortraitPlaceholder alt={`Portrait of ${portfolioData.fullName}`} />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Row: (>) [Name] left | italic note with thin amber bar right */}
        <div
          data-anim="hero-footer"
          className="mt-16 md:mt-20 pt-5 border-t border-rule/60 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
        >
          <a
            href="#about"
            className="inline-flex items-center gap-3.5 group w-fit"
          >
            <span
              className="w-11 h-11 border-2 border-charcoal/80 flex items-center justify-center text-charcoal font-bold text-base transition-colors group-hover:bg-accent group-hover:border-accent group-hover:text-viewport"
              style={{ fontFamily: 'var(--font-pixel)' }}
            >
              &gt;
            </span>
            <span className="text-lg font-bold tracking-tight text-charcoal">{portfolioData.name}</span>
          </a>

          <div className="flex items-center gap-3.5 sm:justify-end">
            <span className="w-10 h-[2px] rounded-full bg-accent/80 shrink-0" aria-hidden="true" />
            <p className="text-[0.95rem] font-medium italic text-slate tracking-wide">
              {portfolioData.heroNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
