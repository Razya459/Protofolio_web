import React from 'react';
import { portfolioData } from '../data/portfolioData';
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
      className="relative overflow-x-clip min-h-[calc(100svh-5rem)] flex flex-col justify-center py-10 md:py-14 lg:py-16"
      aria-labelledby="hero-heading"
    >
      {/* Faint thin geometric circle outline */}
      <div
        className="hidden md:block absolute top-[-5rem] left-[36%] w-[34rem] h-[34rem] rounded-full border border-[#1E2022]/8 pointer-events-none z-0"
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
          <div className="lg:col-span-7 relative pt-10 lg:pt-6">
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
                className="font-black text-[#1E2022] tracking-[-0.04em] leading-[0.86] text-[clamp(4.4rem,17vw,7rem)] sm:text-[7.4rem] md:text-[8.8rem] lg:text-[7.9rem] xl:text-[10.8rem] 2xl:text-[11.9rem] select-none"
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
                        className="inline-flex items-center px-[1.25em] py-[0.52em] rounded-full bg-[#3D5E6B] text-[#F6F5F1] text-[0.115em] font-extrabold tracking-normal leading-none whitespace-nowrap -rotate-[11deg]"
                        style={{ fontFamily: 'var(--font-body)' }}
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

          {/* Right Column: Grayscale cutout portrait overlapping muted slate organic shape */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            <span data-anim="hero-doodle" className="hidden sm:inline-flex absolute -top-4 right-8 z-20 opacity-85 scale-110">
              <DoodleMonitor />
            </span>

            <div className="relative w-full max-w-[27rem] lg:max-w-[30rem] xl:max-w-[32rem] aspect-[1/1.08] flex items-center justify-center">
              {/* Large muted cinema-slate organic shape */}
              <div
                data-anim="hero-blob"
                className="absolute inset-x-0 top-[6%] bottom-[6%] bg-[#3D5E6B] rounded-[46%_54%_52%_48%/48%_44%_56%_52%] z-0"
                aria-hidden="true"
              />

              {/* Portrait placeholder frame */}
              <div
                data-anim="hero-portrait"
                className="relative z-10 w-[68%] aspect-[3/4] rounded-[28px] overflow-hidden border-2 border-[#ECEAE4] bg-[#36393C]"
              >
                <PortraitPlaceholder
                  src={portfolioData.portraitImage}
                  alt={`Portrait of ${portfolioData.fullName}`}
                  caption="B&W cutout portrait"
                  subcaption="(headwear + jacket)"
                />
                {/* Signature thin slate notch at bottom-left */}
                <span
                  className="absolute left-6 bottom-0 w-1.5 h-6 bg-[#3D5E6B] rounded-t-sm"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row: (>) [Name] left | italic note with thin slate bar right */}
        <div
          data-anim="hero-footer"
          className="mt-14 md:mt-20 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <a
            href="#about"
            className="inline-flex items-center gap-3.5 group w-fit"
          >
            <span className="w-11 h-11 rounded-full border-[1.8px] border-[#1E2022] flex items-center justify-center text-[#1E2022] font-bold text-base transition-colors group-hover:bg-[#3D5E6B] group-hover:border-[#3D5E6B] group-hover:text-[#F6F5F1]">
              &gt;
            </span>
            <span className="text-lg font-bold text-[#1E2022]">{portfolioData.name}</span>
          </a>

          <div className="flex items-center gap-3.5 sm:justify-end">
            <span className="w-12 h-[3px] rounded-full bg-[#3D5E6B] shrink-0" aria-hidden="true" />
            <p className="text-base font-medium italic text-[#5A5D60]">
              {portfolioData.heroNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
