import React from 'react';
import { Camera, Film, Monitor, SlidersHorizontal } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import {
  AmberDot,
  DoodleFilm,
  HollowWatermark,
  SectionDivider,
} from './Decorations';

const SERVICE_ICONS = {
  'graphic-design': Monitor,
  photographer: Camera,
  videographer: Film,
  'video-photo-editor': SlidersHorizontal,
};

export default function Services({ onSelectCategory }) {
  const handleCardClick = (targetFilter) => {
    if (onSelectCategory) {
      onSelectCategory(targetFilter);
    }
    const el = document.querySelector('#projects');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="services"
      className="relative overflow-x-clip py-20 md:py-28"
      aria-labelledby="services-heading"
    >
      {/* Faint hollow outlined watermark 03 */}
      <HollowWatermark
        number="03"
        className="bottom-[-0.18em] left-2 md:left-10 text-[10rem] sm:text-[15rem] md:text-[19rem] xl:text-[22rem]"
      />

      <div className="relative z-10 w-full max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-16">
        <SectionDivider label="Table Of Content" nextHref="#projects" />

        <div className="hidden sm:flex justify-end pr-8 mb-2">
          <DoodleFilm className="opacity-75 scale-110" />
        </div>

        {/* Centered bold heading overlaid directly across giant pale-gray hollow outlined duplicate */}
        <div className="relative flex items-center justify-center text-center py-8 md:py-10 mb-12 md:mb-16">
          <span
            data-anim="toc-hollow"
            className="text-hollow-toc absolute font-black uppercase whitespace-nowrap text-[3rem] sm:text-[5.5rem] md:text-[7.5rem] lg:text-[9rem] xl:text-[10.8rem] leading-none"
            style={{ fontFamily: 'var(--font-display)' }}
            aria-hidden="true"
          >
            TABLE OF CONTENT.
          </span>

          <h2
            id="services-heading"
            data-anim="toc-title"
            className="relative z-10 font-black uppercase text-[#1E2022] tracking-[-0.02em] leading-none text-[2rem] sm:text-[3.4rem] md:text-[4.3rem] xl:text-[5rem]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            TABLE{' '}
            <span className="text-[#3D5E6B] px-1">&ldquo;OF&rdquo;</span>{' '}
            CONTENT
            <AmberDot />
          </h2>
        </div>

        {/* 4-column row of calm matte stone squircle cards */}
        <div data-anim="service-grid" className="grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-7">
          {portfolioData.services.map((service) => {
            const Icon = SERVICE_ICONS[service.id] || Monitor;
            return (
              <button
                key={service.id}
                type="button"
                data-anim="service-card"
                onClick={() => handleCardClick(service.targetFilter)}
                className="group flex flex-col items-center gap-4 text-center focus-visible:outline-2 focus-visible:outline-[#3D5E6B] focus-visible:outline-offset-4 rounded-3xl"
              >
                <div className="w-full aspect-square rounded-[28px] sm:rounded-[34px] bg-[#E1DFD8] border border-[#CBC7BE] flex items-center justify-center transition-all duration-200 group-hover:-translate-y-1.5 group-hover:bg-[#3D5E6B] group-hover:border-[#3D5E6B]">
                  <Icon
                    className="w-[44%] h-[44%] text-[#1E2022] transition-colors duration-200 group-hover:text-[#F6F5F1]"
                    strokeWidth={1.9}
                  />
                </div>
                <span className="w-full max-w-[14.5rem] inline-flex items-center justify-center px-4 sm:px-5 py-2.5 rounded-full bg-[#1E2022] text-[#F6F5F1] text-xs sm:text-[15px] font-bold transition-colors group-hover:bg-[#3D5E6B]">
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
